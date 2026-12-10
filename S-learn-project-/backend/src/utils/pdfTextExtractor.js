import zlib from "node:zlib";

const decodePdfLiteral = (raw) => {
  let out = "";
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch !== "\\") {
      out += ch;
      continue;
    }
    const next = raw[++i];
    if (next === undefined) break;
    if (next === "n") out += "\n";
    else if (next === "r") out += "\r";
    else if (next === "t") out += "\t";
    else if (next === "b") out += "\b";
    else if (next === "f") out += "\f";
    else if (next === "(" || next === ")" || next === "\\") out += next;
    else if (/[0-7]/.test(next)) {
      let oct = next;
      if (/[0-7]/.test(raw[i + 1] || "")) oct += raw[++i];
      if (/[0-7]/.test(raw[i + 1] || "")) oct += raw[++i];
      const code = parseInt(oct, 8);
      if (code >= 32 && code <= 126) out += String.fromCharCode(code);
      else if (code === 10 || code === 13) out += "\n";
      else out += " ";
    } else if (next === "\r" || next === "\n") {
      if (next === "\r" && raw[i + 1] === "\n") i++;
    } else {
      out += next;
    }
  }
  return out;
};

const decodePdfHex = (hex) => {
  const cleaned = hex.replace(/\s+/g, "");
  if (!cleaned) return "";
  const padded = cleaned.length % 2 === 1 ? `${cleaned}0` : cleaned;
  let out = "";
  // Try UTF-16BE if every other byte is 00
  const looksUtf16 =
    padded.length >= 4 &&
    padded.length % 4 === 0 &&
    padded.slice(0, 2) === "00";
  if (looksUtf16) {
    for (let i = 0; i < padded.length; i += 4) {
      const code = parseInt(padded.slice(i, i + 4), 16);
      if (code >= 32 && code <= 126) out += String.fromCharCode(code);
      else if (code === 10 || code === 13) out += "\n";
    }
    return out;
  }
  for (let i = 0; i < padded.length; i += 2) {
    const code = parseInt(padded.slice(i, i + 2), 16);
    if (code >= 32 && code <= 126) out += String.fromCharCode(code);
    else if (code === 10 || code === 13) out += "\n";
  }
  return out;
};

const extractStringsFromContentStream = (streamText) => {
  const chunks = [];
  // Extract BT ... ET text blocks first; fall back to full stream if none
  const blocks = streamText.match(/BT[\s\S]*?ET/g) || [streamText];

  for (const block of blocks) {
    let line = "";
    // Match TJ arrays `[ ... ] TJ` or single `( ... ) Tj` or `<...> Tj`
    const ops = block.match(/\[[^\]]*\]\s*TJ|\((?:\\.|[^\\()])*\)\s*(?:Tj|'|"|\s)|<[0-9A-Fa-f\s]+>\s*Tj|T\*|TD|Td/g) || [];
    for (const op of ops) {
      if (op === "T*" || op === "TD" || op === "Td") {
        if (line.trim()) {
          chunks.push(line.trim());
          line = "";
        }
        continue;
      }
      if (op.startsWith("[")) {
        const inner = op.slice(1, op.lastIndexOf("]"));
        const parts = inner.match(/\((?:\\.|[^\\()])*\)|<[0-9A-Fa-f\s]+>|-?\d+(?:\.\d+)?/g) || [];
        for (const p of parts) {
          if (p.startsWith("(")) {
            line += decodePdfLiteral(p.slice(1, -1));
          } else if (p.startsWith("<")) {
            line += decodePdfHex(p.slice(1, -1));
          } else {
            const kern = Number(p);
            if (Number.isFinite(kern) && kern < -120 && !line.endsWith(" ")) {
              line += " ";
            }
          }
        }
      } else if (op.startsWith("(")) {
        const end = op.lastIndexOf(")");
        line += decodePdfLiteral(op.slice(1, end));
      } else if (op.startsWith("<")) {
        const end = op.lastIndexOf(">");
        line += decodePdfHex(op.slice(1, end));
      }
    }
    if (line.trim()) chunks.push(line.trim());
  }
  return chunks.join("\n");
};

const isReadableLine = (text) => {
  const s = String(text || "").trim();
  if (s.length < 4) return false;
  const words = s.match(/[A-Za-zÀ-ÿ]{2,}/g) || [];
  if (words.length === 0) return false;
  const cleanChars = (s.match(/[A-Za-z0-9À-ÿ\s.,;:?!()[\]\-+*/=%'"&°²³]/g) || []).length;
  const ratio = cleanChars / s.length;
  if (ratio < 0.82) return false;
  // Reject random binary noise where single-letter tokens dominate
  const tokens = s.split(/\s+/).filter(Boolean);
  const singleCharTokens = tokens.filter((t) => t.length === 1 && !/^[aAI0-9().,;:?!\-+]$/.test(t)).length;
  if (tokens.length >= 4 && singleCharTokens / tokens.length > 0.35) return false;
  return true;
};

/**
 * Extracts readable text from both uncompressed and FlateDecode-compressed PDFs
 * using Node.js built-in zlib (zero native binary dependencies).
 */
export const extractTextFromPdfBuffer = async (buffer) => {
  if (!buffer || !buffer.length) return "";

  // 1. Primary path: Mozilla pdf.js via unpdf (handles CID fonts, ToUnicode CMaps, FlateDecode accurately)
  try {
    const { extractText } = await import("unpdf");
    const uint8 = new Uint8Array(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const { text } = await extractText(uint8, { mergePages: true });
    const cleanedPdfJs = String(text || "")
      .replace(/\r\n?/g, "\n")
      .replace(/[ \t]{2,}/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
    if (cleanedPdfJs.length >= 40) {
      return cleanedPdfJs.slice(0, 18000);
    }
  } catch {
    // Fall back to built-in zlib PDF stream extractor below
  }

  const latin = buffer.toString("latin1");
  const collected = [];

  // 1. Decompress and parse FlateDecode page content streams (skip Image/Font/Metadata streams)
  let pos = 0;
  while (pos < latin.length) {
    const streamIdx = latin.indexOf("stream", pos);
    if (streamIdx === -1) break;
    const endIdx = latin.indexOf("endstream", streamIdx + 6);
    if (endIdx === -1) break;

    let dataStart = streamIdx + 6;
    if (latin[dataStart] === "\r" && latin[dataStart + 1] === "\n") dataStart += 2;
    else if (latin[dataStart] === "\n" || latin[dataStart] === "\r") dataStart += 1;

    const rawSlice = buffer.subarray(dataStart, endIdx);
    const dictWindow = latin.slice(Math.max(0, streamIdx - 420), streamIdx);
    const isBinaryAsset =
      /\/Subtype\s*\/(?:Image|Type1C|CIDFontType0C|OpenType|XML)|\/Filter\s*(?:\[[^\]]*)?\/(?:DCTDecode|JPXDecode|CCITTFaxDecode|JBIG2Decode)|\/Length1\b/i.test(
        dictWindow,
      );

    if (!isBinaryAsset) {
      let decoded = "";
      if (/\/FlateDecode/i.test(dictWindow)) {
        try {
          decoded = zlib.inflateSync(rawSlice).toString("latin1");
        } catch {
          try {
            decoded = zlib.inflateRawSync(rawSlice).toString("latin1");
          } catch {
            decoded = "";
          }
        }
      } else {
        decoded = rawSlice.toString("latin1");
      }

      if (decoded && (decoded.includes("BT") && (decoded.includes("Tj") || decoded.includes("TJ")))) {
        const text = extractStringsFromContentStream(decoded);
        const goodLines = text.split("\n").filter(isReadableLine);
        if (goodLines.length > 0) {
          collected.push(goodLines.join("\n"));
        }
      }
    }

    pos = endIdx + 9;
    if (collected.join("\n").length > 24000) break;
  }

  let combined = collected
    .join("\n")
    .replace(/[^\x09\x0A\x0D\x20-\x7EÀ-ÿ²³°±×÷≤≥√ΔλπΣΩμ—–]/g, " ")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  // 2. Fallback for plain uncompressed PDFs without BT/ET markers
  if (combined.length < 40) {
    const matches = latin.match(/\(([^()\\]{4,200})\)/g) || [];
    combined = matches
      .map((m) => decodePdfLiteral(m.slice(1, -1)).replace(/[^\x20-\x7E]/g, " ").trim())
      .filter(isReadableLine)
      .slice(0, 200)
      .join("\n");
  }

  return combined.slice(0, 18000);
};

const BOILERPLATE_LINE =
  /^(cameroon general certificate|general certificate of education|turn over|stop!|go back|instructions to candidates|time allowed|candidate name|centre number|subject code|paper \d|section [a-z]|do not open|non-programmable|answer all questions|page \d|\d+\s*\/\s*\d+|june\s+\d{4}|may\/june)/i;

/**
 * Stages individual exam questions from pasted text or extracted PDF text.
 * Detects numbered questions & sub-parts (e.g. `1.`, `1(a)`, `Q2.`, `Question 3`, `(a)`),
 * extracts `[X marks]` allocations, and strips exam cover boilerplate.
 */
export const parseQuestionsFromPaperText = (rawText, { maxQuestions = 18 } = {}) => {
  const cleaned = String(rawText || "")
    .replace(/\r\n?/g, "\n")
    .replace(/\t+/g, " ")
    .trim();

  if (!cleaned) return [];

  // Normalize inline numbered questions onto new lines (e.g. "...? 2. Define..." or "...[4 marks] 1(b)")
  const normalized = cleaned.replace(
    /(?<=[.?!\]])\s+(?=(?:Question\s+\d+|Q\.?\s*\d+|\d{1,2}\s*(?:\([a-zivx]{1,4}\)|[.)]))\s+[A-Z])/g,
    "\n",
  );

  const lines = normalized
    .split("\n")
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter((l) => l.length > 2 && !BOILERPLATE_LINE.test(l));

  const questionStartRe =
    /^(?:(?:Question|Q)\.?\s*(\d{1,2}(?:\s*\([a-zivx]{1,4}\))?)\s*[.:)\-]?\s*|(\d{1,2}\s*\([a-zivx]{1,4}\))\s*[.:)\-]?\s*|(\d{1,2})\s*[.)]\s+|(\([a-zivx]{1,4}\))\s+)(.+)$/i;

  const staged = [];
  let current = null;
  let lastMainNum = "";

  const pushCurrent = () => {
    if (!current) return;
    const text = current.text.replace(/\s+/g, " ").trim();
    if (text.length >= 12 && /[a-zA-Z]{3,}/.test(text)) {
      const marksMatch = text.match(/\[\s*(\d{1,2})\s*(?:marks?|mks?|m)?\s*\]|\(\s*(\d{1,2})\s*marks?\s*\)/i);
      const marks = marksMatch ? Number(marksMatch[1] || marksMatch[2]) : 5;
      staged.push({
        questionNumber: current.questionNumber || String(staged.length + 1),
        question: text,
        marks: Math.min(25, Math.max(1, marks || 5)),
      });
    }
    current = null;
  };

  for (const line of lines) {
    const match = line.match(questionStartRe);
    if (match) {
      const numRaw = (match[1] || match[2] || match[3] || match[4] || "").replace(/\s+/g, "");
      const body = (match[5] || "").trim();

      // Avoid splitting MCQ options A. B. C. D. into separate questions; keep them attached!
      if (/^[A-D][.)]\s+/i.test(line) && current) {
        current.text += `\n${line}`;
        continue;
      }

      pushCurrent();
      let qNum = numRaw;
      if (/^\d+$/.test(numRaw)) {
        lastMainNum = numRaw;
      } else if (/^\([a-zivx]+\)$/i.test(numRaw) && lastMainNum) {
        qNum = `${lastMainNum}${numRaw}`;
      } else if (/^\d+\([a-zivx]+\)$/i.test(numRaw)) {
        lastMainNum = numRaw.match(/^\d+/)[0];
      }
      current = { questionNumber: qNum || String(staged.length + 1), text: body };
    } else if (current) {
      // Attach continuation line (including MCQ options A/B/C/D)
      if (current.text.length < 900) {
        current.text += (/^[A-D][.)]\s+/i.test(line) ? "\n" : " ") + line;
      }
    } else if (line.length >= 18 && /[?]|define|explain|state|calculate|distinguish|compare|outline|describe|discuss|solve|find|show|prove|write/i.test(line)) {
      current = { questionNumber: String(staged.length + 1), text: line };
    }
  }
  pushCurrent();

  // If no numbered patterns matched, split by blank lines or question marks
  if (!staged.length) {
    const chunks = cleaned
      .split(/\n{2,}|(?<=\?)\s+/)
      .map((c) => c.replace(/\s+/g, " ").trim())
      .filter((c) => c.length >= 14 && !BOILERPLATE_LINE.test(c));
    for (const chunk of chunks.slice(0, maxQuestions)) {
      const marksMatch = chunk.match(/\[\s*(\d{1,2})\s*(?:marks?|mks?)?\s*\]/i);
      staged.push({
        questionNumber: String(staged.length + 1),
        question: chunk,
        marks: marksMatch ? Number(marksMatch[1]) : 5,
      });
    }
  }

  return staged.slice(0, maxQuestions);
};
