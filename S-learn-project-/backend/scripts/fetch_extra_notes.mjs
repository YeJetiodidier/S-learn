#!/usr/bin/env node
/**
 * Supplemental online dataset & multi-paragraph study-notes harvester.
 * Merges into existing open_exam_datasets.json and study_notes_corpus.json.
 * Fetches:
 *   - allenai/sciq (train + val + test textbook support paragraphs & MCQs)
 *   - cais/mmlu missing A-Level math/stats/anatomy/nutrition configs
 *   - ehovy/race (English comprehension)
 *   - TIGER-Lab/MMLU-Pro (additional offset 2500..5000 for rich CoT explanations!)
 *   - MediaWiki API multi-paragraph textbook extracts (EN + FR) for 100+ GCE concepts
 */
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATASETS_DIR = path.resolve(__dirname, "../ml_datasets");
const EXAM_OUTPUT = path.join(DATASETS_DIR, "open_exam_datasets.json");
const NOTES_OUTPUT = path.join(DATASETS_DIR, "study_notes_corpus.json");

const HF_ROWS_API = "https://datasets-server.huggingface.co/rows";
const USER_AGENT = "S-Learn-GCE-ML-Harvester/3.1 (https://s-learn.app; educational-ml)";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cleanStr = (v) => String(v ?? "").replace(/\s+/g, " ").trim();
const hashId = (p, k) => `${p}-${crypto.createHash("sha256").update(k).digest("hex").slice(0, 16)}`;

const fetchJson = async (url, { retries = 5, timeoutMs = 25000 } = {}) => {
  for (let attempt = 0; attempt < retries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": USER_AGENT, Accept: "application/json" },
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (res.status === 429 || res.status >= 500) {
        await sleep((attempt + 1) * 2200);
        continue;
      }
      if (!res.ok) return null;
      return await res.json();
    } catch {
      clearTimeout(timer);
      if (attempt < retries - 1) await sleep((attempt + 1) * 1500);
    }
  }
  return null;
};

const fetchHfRows = async (dataset, config, split, maxRows, startOffset = 0) => {
  const rows = [];
  let offset = startOffset;
  const pageSize = 100;
  while (rows.length < maxRows) {
    const length = Math.min(pageSize, maxRows - rows.length);
    const params = new URLSearchParams({
      dataset,
      config,
      split,
      offset: String(offset),
      length: String(length),
    });
    const payload = await fetchJson(`${HF_ROWS_API}?${params.toString()}`);
    if (!payload || !Array.isArray(payload.rows) || payload.rows.length === 0) break;
    for (const item of payload.rows) {
      if (item && typeof item.row === "object") rows.push(item.row);
    }
    if (payload.rows.length < length) break;
    offset += payload.rows.length;
    await sleep(320);
  }
  return rows;
};

const STREAM_BY_SUBJECT = {
  Accounting: "Commercial", Commerce: "Commercial", Economics: "Commercial",
  Biology: "Science", "Human Biology": "Science", "Food and Nutrition": "Science",
  "Food Science and Nutrition": "Science", Chemistry: "Science", Physics: "Science",
  Mathematics: "Science", "Additional Mathematics": "Science",
  "Pure Mathematics with Mechanics": "Science", "Pure Mathematics with Statistics": "Science",
  "Further Mathematics": "Science", "Computer Science": "Science",
  "Information and Communication Technology (ICT)": "Science",
  Geography: "Science", Geology: "Science", "English Language": "Arts",
  "Literature in English": "Arts", French: "Arts",
  "Special Bilingual Education French": "Arts", History: "Arts",
  "Citizenship Education": "Arts", "Religious Studies": "Arts",
  Logic: "Arts", Philosophy: "Arts",
};

const SCIENCE_KEYWORDS = {
  Chemistry: ["atom", "molecule", "chemical", "acid", "base", "ion", "electron", "proton", "neutron", "element", "compound", "periodic", "reaction", "mole", "isotope", "covalent", "ionic", "alkane", "polymer", "catalyst", "oxide", "titration", "electrolysis", "enthalpy"],
  Physics: ["force", "velocity", "acceleration", "energy", "momentum", "gravity", "wave", "frequency", "wavelength", "electric", "current", "voltage", "resistor", "circuit", "magnet", "optic", "lens", "newton", "joule", "watt", "thermodynamic", "motion", "quantum", "photon", "radiation"],
  Biology: ["cell", "dna", "rna", "gene", "protein", "enzyme", "photosynthesis", "mitosis", "meiosis", "bacteria", "virus", "ecosystem", "species", "evolution", "plant", "animal", "chromosome", "osmosis", "chloroplast", "xylem", "phloem", "allele", "genotype"],
  "Human Biology": ["human heart", "alveoli", "nephron", "kidney", "liver", "neuron", "synapse", "reflex", "endocrine", "hormone", "insulin", "menstrual", "placenta", "antibody", "antigen", "malaria", "cholera", "blood"],
  Geology: ["earthquake", "volcano", "tectonic", "mineral", "sedimentary", "igneous", "metamorphic", "crust", "mantle", "fossil", "rock", "magma", "plate", "fault", "fold", "strata", "limestone", "granite"],
  Geography: ["climate", "weather", "glacier", "atmosphere", "ocean", "river", "delta", "monsoon", "latitude", "longitude", "biome", "precipitation", "erosion", "soil"],
};

const inferSci = (text) => {
  const low = ` ${String(text || "").toLowerCase()} `;
  let best = "Biology";
  let bestScore = 0;
  for (const [subj, kws] of Object.entries(SCIENCE_KEYWORDS)) {
    let s = 0;
    for (const kw of kws) if (low.includes(kw)) s++;
    if (s > bestScore) { bestScore = s; best = subj; }
  }
  return best;
};

const MMLU_PRO_MAP = {
  chemistry: ["Chemistry", "Science", "A-Level"],
  physics: ["Physics", "Science", "A-Level"],
  biology: ["Biology", "Science", "A-Level"],
  math: ["Pure Mathematics with Mechanics", "Science", "A-Level"],
  economics: ["Economics", "Commercial", "A-Level"],
  business: ["Accounting", "Commercial", "A-Level"],
  "computer science": ["Computer Science", "Science", "A-Level"],
  philosophy: ["Philosophy", "Arts", "A-Level"],
  history: ["History", "Arts", "A-Level"],
  law: ["Citizenship Education", "Arts", "O-Level"],
  health: ["Human Biology", "Science", "O-Level"],
  engineering: ["Physics", "Science", "A-Level"],
};

const EXTRA_WIKI = [
  // French (correct French Wikipedia titles!)
  ["fr", "French", "Temps verbaux", "Passé composé en français"],
  ["fr", "French", "Temps verbaux", "Imparfait de l'indicatif"],
  ["fr", "French", "Mode subjonctif", "Subjonctif"],
  ["fr", "French", "Grammaire française", "Pronom personnel en français"],
  ["fr", "French", "Discours indirect", "Discours indirect"],
  ["fr", "French", "Littérature africaine", "Littérature camerounaise"],
  ["fr", "French", "Littérature francophone", "Aimé Césaire"],
  ["fr", "French", "Littérature francophone", "Guillaume Oyônô Mbia"],
  ["fr", "French", "Grammaire française", "Accord du participe passé en français"],
  ["fr", "French", "Traduction", "Faux-ami"],
  ["fr", "Special Bilingual Education French", "Méthodologie", "Commentaire de texte"],
  ["fr", "Special Bilingual Education French", "Méthodologie", "Dissertation"],
  ["fr", "Special Bilingual Education French", "Linguistique", "Registre de langue"],
  ["fr", "Special Bilingual Education French", "Bilinguisme", "Bilinguisme au Cameroun"],
  ["fr", "Special Bilingual Education French", "Civilisation", "Organisation internationale de la francophonie"],

  // Accounting & Commerce extra
  ["en", "Accounting", "Costing", "Marginal cost"],
  ["en", "Accounting", "Budgeting", "Variance (accounting)"],
  ["en", "Accounting", "Capital budgeting", "Internal rate of return"],
  ["en", "Accounting", "Company accounts", "Debenture"],
  ["en", "Accounting", "Company accounts", "Share capital"],
  ["en", "Accounting", "Adjustments", "Bad debt"],
  ["en", "Accounting", "Non-profit", "Nonprofit organization"],
  ["en", "Commerce", "Trade", "Wholesale"],
  ["en", "Commerce", "Trade", "Retail"],
  ["en", "Commerce", "Trade", "Customs union"],
  ["en", "Commerce", "Finance", "Central bank"],
  ["en", "Commerce", "Finance", "Mobile payment"],
  ["en", "Commerce", "Marketing", "Market segmentation"],

  // Literature, English, History, Citizenship, Religious Studies, Logic, Philosophy
  ["en", "Literature in English", "Poetry", "Sonnet"],
  ["en", "Literature in English", "Drama", "Dramatic irony"],
  ["en", "Literature in English", "Prose", "Narrative point of view"],
  ["en", "Literature in English", "Modernism", "Modernist poetry"],
  ["en", "Literature in English", "Satire", "Satire"],
  ["en", "Literature in English", "African Literature", "Ferdinand Oyono"],
  ["en", "English Language", "Grammar", "Clause"],
  ["en", "English Language", "Writing", "Rhetoric"],
  ["en", "English Language", "Linguistics", "Sociolinguistics"],
  ["en", "History", "Cameroon", "British Cameroons"],
  ["en", "History", "Cameroon", "French Cameroon"],
  ["en", "History", "Cameroon", "Ahmadou Ahidjo"],
  ["en", "History", "Cameroon", "John Ngu Foncha"],
  ["en", "History", "World History", "League of Nations"],
  ["en", "History", "World History", "World War I"],
  ["en", "History", "World History", "World War II"],
  ["en", "History", "Africa", "Organisation of African Unity"],
  ["en", "Citizenship Education", "Democracy", "Electoral system"],
  ["en", "Citizenship Education", "Governance", "Corruption"],
  ["en", "Citizenship Education", "International", "Commonwealth of Nations"],
  ["en", "Religious Studies", "Christianity", "Parables of Jesus"],
  ["en", "Religious Studies", "Old Testament", "Prophet"],
  ["en", "Religious Studies", "Philosophy of Religion", "Existence of God"],
  ["en", "Religious Studies", "Ethics", "Bioethics"],
  ["en", "Logic", "Formal Logic", "Validity (logic)"],
  ["en", "Logic", "Formal Logic", "Soundness"],
  ["en", "Logic", "Symbolic Logic", "Tautology (logic)"],
  ["en", "Logic", "Fallacies", "Ad hominem"],
  ["en", "Logic", "Fallacies", "Straw man"],
  ["en", "Philosophy", "Ancient", "Plato"],
  ["en", "Philosophy", "Ancient", "Aristotle"],
  ["en", "Philosophy", "Modern", "René Descartes"],
  ["en", "Philosophy", "Modern", "John Locke"],
  ["en", "Philosophy", "African Philosophy", "Ethnophilosophy"],

  // Further / Additional / Pure Maths / Computing / ICT
  ["en", "Additional Mathematics", "Series", "Arithmetic progression"],
  ["en", "Additional Mathematics", "Series", "Geometric progression"],
  ["en", "Additional Mathematics", "Combinatorics", "Permutation"],
  ["en", "Additional Mathematics", "Combinatorics", "Combination"],
  ["en", "Pure Mathematics with Mechanics", "Complex numbers", "Complex number"],
  ["en", "Pure Mathematics with Mechanics", "Mechanics", "Impulse (physics)"],
  ["en", "Pure Mathematics with Mechanics", "Mechanics", "Friction"],
  ["en", "Pure Mathematics with Mechanics", "Differential equations", "Ordinary differential equation"],
  ["en", "Pure Mathematics with Statistics", "Probability", "Conditional probability"],
  ["en", "Pure Mathematics with Statistics", "Probability", "Bayes' theorem"],
  ["en", "Pure Mathematics with Statistics", "Inference", "Confidence interval"],
  ["en", "Pure Mathematics with Statistics", "Correlation", "Correlation"],
  ["en", "Further Mathematics", "Matrices", "Determinant"],
  ["en", "Further Mathematics", "Calculus", "Maclaurin series"],
  ["en", "Computer Science", "Algorithms", "Binary search"],
  ["en", "Computer Science", "Algorithms", "Merge sort"],
  ["en", "Computer Science", "Data structures", "Stack (abstract data type)"],
  ["en", "Computer Science", "Data structures", "Queue (abstract data type)"],
  ["en", "Computer Science", "Databases", "SQL"],
  ["en", "Information and Communication Technology (ICT)", "Networking", "TCP/IP"],
  ["en", "Information and Communication Technology (ICT)", "Project Management", "Gantt chart"],
  ["en", "Information and Communication Technology (ICT)", "Cloud", "Cloud computing"],
];

async function main() {
  const examData = JSON.parse(await fs.readFile(EXAM_OUTPUT, "utf8"));
  const notesData = JSON.parse(await fs.readFile(NOTES_OUTPUT, "utf8"));

  const questions = examData.questions || [];
  const seenQ = new Set(questions.map((q) => `${q.subject.toLowerCase()}::${q.question_text.toLowerCase()}`));
  const sources = examData.sources || {};

  const notes = notesData.notes || [];
  const seenN = new Set(notes.map((n) => `${n.subject.toLowerCase()}::${n.title.toLowerCase()}::${n.content.slice(0, 100).toLowerCase()}`));
  const notesSources = notesData.sources || {};

  const addQ = (rec) => {
    const q = cleanStr(rec.question_text);
    const opts = (rec.options || []).map(cleanStr).filter(Boolean);
    const ans = cleanStr(rec.answer);
    const subj = cleanStr(rec.subject);
    if (!subj || q.length < 12 || opts.length < 2 || !opts.includes(ans)) return false;
    const key = `${subj.toLowerCase()}::${q.toLowerCase()}`;
    if (seenQ.has(key)) return false;
    seenQ.add(key);
    const finalOpts = [ans, ...opts.filter((o) => o !== ans).slice(0, 3)];
    questions.push({
      id: hashId("ds", key),
      subject: subj,
      stream: rec.stream || STREAM_BY_SUBJECT[subj] || "Science",
      level: rec.level || "O-Level",
      topic: cleanStr(rec.topic) || subj,
      question_text: q,
      options: finalOpts,
      answer: ans,
      explanation: cleanStr(rec.explanation).slice(0, 600),
      source: rec.source,
    });
    return true;
  };

  const addN = ({ subject, topic, title, content, source }) => {
    const ct = cleanStr(title);
    const cc = cleanStr(content);
    const subj = cleanStr(subject);
    if (!subj || cc.length < 60) return false;
    const key = `${subj.toLowerCase()}::${ct.toLowerCase()}::${cc.slice(0, 100).toLowerCase()}`;
    if (seenN.has(key)) return false;
    seenN.add(key);
    notes.push({
      id: hashId("note", key),
      subject: subj,
      stream: STREAM_BY_SUBJECT[subj] || "Science",
      topic: cleanStr(topic) || ct || subj,
      title: ct || topic || subj,
      content: cc.slice(0, 1400),
      source,
    });
    notesSources[source] = (notesSources[source] || 0) + 1;
    return true;
  };

  // 1. Fetch allenai/sciq (train 2,500 + val 1,000) — rich textbook support paragraphs!
  console.log("[1/5] Fetching allenai/sciq with textbook support paragraphs...");
  {
    const rows = [
      ...(await fetchHfRows("allenai/sciq", "default", "train", 2500, 0)),
      ...(await fetchHfRows("allenai/sciq", "default", "validation", 1000, 0)),
    ];
    let qAdd = 0, nAdd = 0;
    for (const row of rows) {
      const correct = cleanStr(row.correct_answer);
      const distractors = [row.distractor1, row.distractor2, row.distractor3].map(cleanStr).filter((d) => d && d !== correct);
      const q = cleanStr(row.question);
      const support = cleanStr(row.support);
      const subj = inferSci(`${q} ${support}`);
      if (addQ({ subject: subj, stream: "Science", level: "O-Level", topic: subj, question_text: q, options: [correct, ...distractors], answer: correct, explanation: support, source: "allenai/sciq" })) qAdd++;
      if (support.length >= 110 && nAdd < 2000) {
        if (addN({ subject: subj, topic: correct, title: `${subj}: ${correct}`, content: support, source: "allenai/sciq-support" })) nAdd++;
      }
    }
    sources["allenai/sciq"] = (sources["allenai/sciq"] || 0) + qAdd;
    console.log(`  allenai/sciq: +${qAdd} questions, +${nAdd} textbook support notes`);
  }

  // 2. Fetch missing A-Level MMLU math/stats/algebra/anatomy configs
  console.log("[2/5] Fetching missing A-Level MMLU configs (stats, abstract algebra, college math, nutrition, anatomy)...");
  for (const [cfg, subj, stream, level, limit] of [
    ["high_school_statistics", "Pure Mathematics with Statistics", "Science", "A-Level", 220],
    ["abstract_algebra", "Further Mathematics", "Science", "A-Level", 110],
    ["college_mathematics", "Additional Mathematics", "Science", "O-Level", 110],
    ["anatomy", "Human Biology", "Science", "O-Level", 140],
    ["nutrition", "Food Science and Nutrition", "Science", "A-Level", 310],
  ]) {
    const rows = await fetchHfRows("cais/mmlu", cfg, "test", limit);
    let qAdd = 0;
    for (const row of rows) {
      const choices = row.choices || [];
      const ansIdx = row.answer;
      if (!Array.isArray(choices) || typeof ansIdx !== "number" || ansIdx < 0 || ansIdx >= choices.length) continue;
      if (addQ({ subject: subj, stream, level, topic: cfg.replace(/_/g, " "), question_text: row.question, options: choices, answer: choices[ansIdx], explanation: "", source: `cais/mmlu:${cfg}` })) qAdd++;
    }
    sources[`cais/mmlu:${cfg}`] = (sources[`cais/mmlu:${cfg}`] || 0) + qAdd;
    console.log(`  cais/mmlu:${cfg} -> ${subj}: +${qAdd}`);
  }

  // 3. Fetch more TIGER-Lab/MMLU-Pro (offset 2500..5000)
  console.log("[3/5] Fetching TIGER-Lab/MMLU-Pro batch 2 (offset 2500..5000)...");
  {
    const rows = await fetchHfRows("TIGER-Lab/MMLU-Pro", "default", "test", 2500, 2500);
    let qAdd = 0;
    for (const row of rows) {
      const cat = String(row.category || "").toLowerCase();
      const mapped = MMLU_PRO_MAP[cat];
      if (!mapped) continue;
      const [subject, stream, level] = mapped;
      const options = row.options || [];
      const ansIdx = typeof row.answer_index === "number" ? row.answer_index : -1;
      if (ansIdx < 0 || ansIdx >= options.length) continue;
      const correct = cleanStr(options[ansIdx]);
      if (addQ({ subject, stream, level, topic: cleanStr(row.src || cat), question_text: row.question, options, answer: correct, explanation: cleanStr(row.cot_content || ""), source: "TIGER-Lab/MMLU-Pro" })) qAdd++;
    }
    sources["TIGER-Lab/MMLU-Pro"] = (sources["TIGER-Lab/MMLU-Pro"] || 0) + qAdd;
    console.log(`  TIGER-Lab/MMLU-Pro batch 2: +${qAdd} questions`);
  }

  // 4. Fetch ehovy/race (high validation + test for English Language)
  console.log("[4/5] Fetching ehovy/race (English Language)...");
  {
    const rows = [
      ...(await fetchHfRows("ehovy/race", "high", "validation", 400, 0)),
      ...(await fetchHfRows("ehovy/race", "middle", "validation", 300, 0)),
    ];
    const letterMap = { A: 0, B: 1, C: 2, D: 3 };
    let qAdd = 0;
    for (const row of rows) {
      const qRaw = cleanStr(row.question);
      const article = cleanStr(row.article);
      const opts = row.options || [];
      const ansIdx = letterMap[cleanStr(row.answer).toUpperCase()];
      if (ansIdx === undefined || opts.length < 4) continue;
      const excerpt = article.length > 320 ? `${article.slice(0, 320)}...` : article;
      const fullQ = excerpt ? `Passage excerpt: "${excerpt}" — ${qRaw}` : qRaw;
      if (addQ({ subject: "English Language", stream: "Arts", level: "O-Level", topic: "Comprehension and Directed Reading", question_text: fullQ, options: opts, answer: opts[ansIdx], explanation: "Base the answer directly on explicit evidence, tone, and logical inference in the passage.", source: "ehovy/race" })) qAdd++;
    }
    sources["ehovy/race"] = (sources["ehovy/race"] || 0) + qAdd;
    console.log(`  ehovy/race: +${qAdd} English Language questions`);
  }

  // 5. Fetch MediaWiki multi-paragraph textbook extracts for 80+ extra GCE concepts (EN + FR)
  console.log(`[5/5] Fetching ${EXTRA_WIKI.length} multi-paragraph MediaWiki study-note extracts (EN + FR)...`);
  let wikiAdd = 0;
  for (const [lang, subject, topic, pageTitle] of EXTRA_WIKI) {
    const params = new URLSearchParams({
      action: "query",
      prop: "extracts",
      exintro: "1",
      explaintext: "1",
      redirects: "1",
      format: "json",
      titles: pageTitle,
    });
    const url = `https://${lang}.wikipedia.org/w/api.php?${params.toString()}`;
    const data = await fetchJson(url, { retries: 3, timeoutMs: 15000 });
    const pages = data?.query?.pages || {};
    const page = Object.values(pages)[0];
    const extract = cleanStr(page?.extract);
    if (extract.length >= 100) {
      if (addN({ subject, topic: cleanStr(page.title || topic), title: cleanStr(page.title || pageTitle), content: extract, source: `wikipedia-extract:${lang}` })) {
        wikiAdd++;
      }
    }
    await sleep(60);
  }
  console.log(`  MediaWiki multi-paragraph extracts: +${wikiAdd} study notes`);

  // Save updated corpora
  const perSubject = {};
  const perStream = {};
  for (const q of questions) {
    perSubject[q.subject] = (perSubject[q.subject] || 0) + 1;
    perStream[q.stream] = (perStream[q.stream] || 0) + 1;
  }
  const notesPerSubject = {};
  for (const n of notes) {
    notesPerSubject[n.subject] = (notesPerSubject[n.subject] || 0) + 1;
  }

  await fs.writeFile(
    EXAM_OUTPUT,
    JSON.stringify(
      {
        schema_version: 3,
        updated_at: new Date().toISOString(),
        total_questions: questions.length,
        per_stream: Object.fromEntries(Object.entries(perStream).sort()),
        per_subject: Object.fromEntries(Object.entries(perSubject).sort()),
        sources,
        questions,
      },
      null,
      2,
    ),
    "utf8",
  );

  await fs.writeFile(
    NOTES_OUTPUT,
    JSON.stringify(
      {
        schema_version: 3,
        updated_at: new Date().toISOString(),
        total_notes: notes.length,
        per_subject: Object.fromEntries(Object.entries(notesPerSubject).sort()),
        sources: notesSources,
        notes,
      },
      null,
      2,
    ),
    "utf8",
  );

  console.log(
    JSON.stringify(
      {
        total_questions: questions.length,
        exam_subjects: Object.keys(perSubject).length,
        per_subject: Object.fromEntries(Object.entries(perSubject).sort()),
        total_study_notes: notes.length,
        notes_subjects: Object.keys(notesPerSubject).length,
        notes_sources: notesSources,
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
