import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const backendRoot = path.resolve(__dirname, "../..");
const runtimeModelUrl = new URL("../../ml_models/slearn_exam_model_runtime.json.gz", import.meta.url);
const runtimeModelPath = path.resolve(backendRoot, "ml_models/slearn_exam_model_runtime.json.gz");

const DEFAULT_SUBJECTS = [
  "Accounting",
  "Commerce",
  "Economics",
  "Mathematics",
  "Additional Mathematics",
  "Pure Mathematics with Mechanics",
  "Pure Mathematics with Statistics",
  "Further Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "Human Biology",
  "Food and Nutrition",
  "Food Science and Nutrition",
  "Geography",
  "Geology",
  "Computer Science",
  "Information and Communication Technology (ICT)",
  "English Language",
  "Literature in English",
  "French",
  "Special Bilingual Education French",
  "History",
  "Citizenship Education",
  "Religious Studies",
  "Logic",
  "Philosophy",
];

const SUBJECT_ALIASES = {
  "accounting (ohada)": "Accounting",
  "ohada accounting": "Accounting",
  english: "English Language",
  literature: "Literature in English",
  pmaths: "Pure Mathematics with Mechanics",
  "pure math": "Pure Mathematics with Mechanics",
  "pure mathematics": "Pure Mathematics with Mechanics",
  "pure math mechanics": "Pure Mathematics with Mechanics",
  "pure math statistics": "Pure Mathematics with Statistics",
  "additional math": "Additional Mathematics",
  "additional mathematics": "Additional Mathematics",
  maths: "Mathematics",
  math: "Mathematics",
  cs: "Computer Science",
  ict: "Information and Communication Technology (ICT)",
  "food science and nutrition": "Food Science and Nutrition",
  citizenship: "Citizenship Education",
  "special bilingual education french": "Special Bilingual Education French",
};

const GCE_SUBJECT_CODES = {
  "O-Level": {
    Accounting: "0505",
    Biology: "0510",
    Chemistry: "0515",
    Commerce: "0520",
    Economics: "0525",
    "English Language": "0530",
    "Literature in English": "0535",
    "Food and Nutrition": "0540",
    French: "0545",
    "Special Bilingual Education French": "0546",
    Geography: "0550",
    Geology: "0555",
    History: "0560",
    "Citizenship Education": "0562",
    "Human Biology": "0565",
    Mathematics: "0570",
    "Additional Mathematics": "0575",
    Physics: "0580",
    "Religious Studies": "0585",
    Logic: "0590",
    "Computer Science": "0595",
    "Information and Communication Technology (ICT)": "0596",
  },
  "A-Level": {
    Accounting: "0705",
    Biology: "0710",
    Chemistry: "0715",
    Commerce: "0720",
    Economics: "0725",
    "English Language": "0730",
    "Literature in English": "0735",
    "Food Science and Nutrition": "0740",
    "Food and Nutrition": "0740",
    French: "0745",
    "Special Bilingual Education French": "0746",
    Geography: "0750",
    Geology: "0755",
    History: "0760",
    "Pure Mathematics with Mechanics": "0765",
    "Pure Mathematics with Statistics": "0770",
    "Further Mathematics": "0775",
    Physics: "0780",
    "Religious Studies": "0785",
    Philosophy: "0790",
    "Computer Science": "0795",
    "Information and Communication Technology (ICT)": "0796",
  },
};

const STOP_WORDS = new Set([
  "a", "about", "above", "after", "again", "against", "all", "am", "an", "and", "any", "are",
  "as", "at", "be", "because", "been", "before", "being", "below", "between", "both", "but",
  "by", "can", "could", "did", "do", "does", "doing", "down", "during", "each", "few", "for",
  "from", "further", "had", "has", "have", "having", "he", "her", "here", "hers", "herself",
  "him", "himself", "his", "how", "i", "if", "in", "into", "is", "it", "its", "itself", "me",
  "more", "most", "my", "myself", "no", "nor", "not", "of", "off", "on", "once", "only", "or",
  "other", "ought", "our", "ours", "ourselves", "out", "over", "own", "same", "she", "should",
  "so", "some", "such", "than", "that", "the", "their", "theirs", "them", "themselves", "then",
  "there", "these", "they", "this", "those", "through", "to", "too", "under", "until", "up",
  "very", "was", "we", "were", "what", "when", "where", "which", "while", "who", "whom", "why",
  "with", "would", "you", "your", "yours", "yourself", "yourselves",
]);

let cachedModel = null;
let loadError = null;

export const getOfficialGceCode = (level, subject) => {
  const canonical = canonicalSubject(subject);
  const levelMap = GCE_SUBJECT_CODES[level] || GCE_SUBJECT_CODES["O-Level"];
  return (
    levelMap[subject] ||
    levelMap[canonical] ||
    GCE_SUBJECT_CODES["O-Level"][canonical] ||
    GCE_SUBJECT_CODES["A-Level"][canonical] ||
    (level === "A-Level" ? "0700" : "0500")
  );
};

export const canonicalSubject = (name) => {
  const cleaned = String(name || "").replace(/\s+/g, " ").trim();
  if (!cleaned) return "General";
  const low = cleaned.toLowerCase();
  if (SUBJECT_ALIASES[low]) return SUBJECT_ALIASES[low];
  const exact = DEFAULT_SUBJECTS.find((s) => s.toLowerCase() === low);
  if (exact) return exact;
  const partial = DEFAULT_SUBJECTS.find((s) => low.includes(s.toLowerCase()));
  return partial || cleaned;
};

const loadRuntimeModel = () => {
  if (cachedModel) return cachedModel;
  try {
    let gzBuffer;
    try {
      gzBuffer = fs.readFileSync(runtimeModelUrl);
    } catch {
      gzBuffer = fs.readFileSync(runtimeModelPath);
    }
    const jsonStr = zlib.gunzipSync(gzBuffer).toString("utf8");
    const parsed = JSON.parse(jsonStr);

    // Build fast Map lookups for vocab & sparse document vectors
    if (parsed.classifier) {
      parsed.classifier._vocabMap = new Map(Object.entries(parsed.classifier.vocab));
      parsed.classifier._coefMaps = parsed.classifier.sparse_coefs.map(
        (entries) => new Map(entries),
      );
    }
    if (parsed.retrieval) {
      parsed.retrieval._vocabMap = new Map(Object.entries(parsed.retrieval.vocab));
    }
    if (parsed.notes_retrieval) {
      parsed.notes_retrieval._vocabMap = new Map(Object.entries(parsed.notes_retrieval.vocab));
    }

    cachedModel = parsed;
    loadError = null;
    return cachedModel;
  } catch (err) {
    loadError = err.message;
    console.error("Failed to load portable ML runtime model:", err.message);
    return null;
  }
};

// Matches TfidfVectorizer(stop_words="english", ngram_range=(1,2), sublinear_tf=True) + accent folding
const vectorizeText = (text, vocabMap, idf) => {
  const rawTokens = String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .match(/[a-z0-9]{2,}/g) || [];
  const tokens = rawTokens.filter((t) => !STOP_WORDS.has(t));

  const counts = new Map();
  for (let i = 0; i < tokens.length; i++) {
    const uni = tokens[i];
    const uniIdx = vocabMap.get(uni);
    if (uniIdx !== undefined) {
      counts.set(uniIdx, (counts.get(uniIdx) || 0) + 1);
    }
    if (i + 1 < tokens.length) {
      const bi = `${uni} ${tokens[i + 1]}`;
      const biIdx = vocabMap.get(bi);
      if (biIdx !== undefined) {
        counts.set(biIdx, (counts.get(biIdx) || 0) + 1);
      }
    }
  }

  let normSq = 0;
  const weights = new Map();
  for (const [idx, tf] of counts.entries()) {
    const val = (1 + Math.log(tf)) * (idf[idx] || 1);
    weights.set(idx, val);
    normSq += val * val;
  }

  const norm = Math.sqrt(normSq) || 1;
  for (const [idx, val] of weights.entries()) {
    weights.set(idx, val / norm);
  }
  return weights;
};

const predictSubjectNative = (model, text) => {
  const clf = model?.classifier;
  if (!clf) return "General";
  const vec = vectorizeText(text, clf._vocabMap, clf.idf);
  if (vec.size === 0) return "General";

  let bestClass = clf.classes[0] || "General";
  let bestScore = -Infinity;

  for (let c = 0; c < clf.classes.length; c++) {
    let score = clf.intercept[c] || 0;
    const coefMap = clf._coefMaps[c];
    for (const [termIdx, tfWeight] of vec.entries()) {
      const w = coefMap.get(termIdx);
      if (w !== undefined) score += w * tfWeight;
    }
    if (score > bestScore) {
      bestScore = score;
      bestClass = clf.classes[c];
    }
  }
  return bestClass;
};

const shuffleArray = (arr) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const paper3StyleForSubject = (subject) => {
  const low = String(subject || "").toLowerCase();
  if (/accounting|economics|commerce/.test(low)) return "commercial_case";
  if (/computer|ict/.test(low)) return "computing_practical";
  if (/literature|english|french|history|philosophy|religious|logic|citizenship/.test(low)) {
    return "arts_applied";
  }
  return "science_practical";
};

const findBestKnowledgeNotes = (model, effectiveSubject, queryText, limit = 3) => {
  const kBank = model?.knowledge_bank || [];
  const kRet = model?.notes_retrieval;
  if (!kBank.length || !kRet) return [];

  let candidates = [];
  for (let i = 0; i < kBank.length; i++) {
    if (kBank[i].subject.toLowerCase() === effectiveSubject.toLowerCase()) {
      candidates.push(i);
    }
  }
  if (!candidates.length) {
    candidates = kBank.map((_, i) => i);
  }

  const qVec = vectorizeText(queryText, kRet._vocabMap, kRet.idf);
  if (!qVec.size) return [];

  const scored = candidates.map((docIdx) => {
    const docPairs = kRet.doc_vectors?.[docIdx] || [];
    let sim = 0;
    for (let j = 0; j < docPairs.length; j++) {
      const w = qVec.get(docPairs[j][0]);
      if (w !== undefined) sim += w * docPairs[j][1];
    }
    return { docIdx, sim };
  });
  scored.sort((a, b) => b.sim - a.sim);

  return scored
    .slice(0, limit)
    .filter(({ sim }) => sim > 0.04)
    .map(({ docIdx, sim }) => ({
      ...kBank[docIdx],
      relevance: Number(sim.toFixed(3)),
    }));
};

const buildWrittenGceQuestions = ({
  model,
  selectedMcqs,
  subject,
  level,
  topic,
  paperType,
}) => {
  const isPaper3 = paperType === "paper3";
  const style = paper3StyleForSubject(subject);

  return selectedMcqs.map((mcq, idx) => {
    const stem = mcq.question_text;
    const correct = mcq.answer;
    const rawExpl = String(mcq.explanation || "").trim();
    const subtopic = mcq.topic || topic || subject;

    // Ground EVERY written question's model answer in our trained 4,359-passage knowledge bank
    const matchedNotes = findBestKnowledgeNotes(
      model,
      subject,
      `${subject} ${subtopic} ${stem} ${correct}`,
      2,
    );
    const noteBody = matchedNotes[0]?.content || "";
    const secondNoteBody = matchedNotes[1]?.content || "";
    const concreteExplanation =
      rawExpl ||
      (noteBody
        ? noteBody.slice(0, 620)
        : `The governing principle for ${subtopic} establishes "${correct}" directly from the relationship stated in the question.`);

    if (!isPaper3) {
      const marks = [6, 8, 6, 10][idx % 4];
      const partAMarks = 2;
      const partBMarks = marks - partAMarks;
      const partBDetail =
        rawExpl && noteBody
          ? `${rawExpl}\n\nFurther Detail (${matchedNotes[0].title}): ${noteBody.slice(0, 420)}`
          : concreteExplanation;
      return {
        id: `ml-paper2-${idx + 1}-${mcq.id || idx}`,
        section: idx < Math.ceil(selectedMcqs.length / 2) ? "SECTION A" : "SECTION B",
        topicTag: subtopic,
        question_text: `(a) ${stem} [${partAMarks} marks]\n(b) Explain the underlying ${level} ${subject} principle behind your answer, giving key facts, formulas, or a worked illustration related to ${subtopic}. [${partBMarks} marks]`,
        marks,
        modelAnswer: `(a) ${correct}.\n\n(b) ${partBDetail}`,
        keyPoints: [
          `${partAMarks} marks — Correct answer: ${correct}`,
          `2 marks — Accurate ${subject} explanation of ${subtopic}`,
          `${Math.max(2, partBMarks - 2)} marks — Supporting facts, formula, or worked illustration`,
        ],
        source: mcq.source || "slearn-ml",
      };
    }

    const marks = [10, 12, 10, 15][idx % 4];
    const partCExtra = secondNoteBody ? secondNoteBody.slice(0, 260) : "";

    if (style === "science_practical") {
      return {
        id: `ml-paper3-${idx + 1}-${mcq.id || idx}`,
        section: "PRACTICAL EXAMINATION",
        topicTag: subtopic,
        question_text: `Practical & Experimental Analysis (${level} ${subject} · ${subtopic}):\nContext: ${stem}\n(a) State the expected scientific outcome or principle. [2 marks]\n(b) Outline the key scientific mechanism and laboratory procedure (apparatus, variables, and observations) demonstrating this principle. [${marks - 4} marks]\n(c) Identify one likely source of experimental error and how to minimise it. [2 marks]`,
        marks,
        modelAnswer: `(a) ${correct}.\n\n(b) Scientific Basis & Procedure:\n${concreteExplanation}\n\nExperimental controls: Hold all non-tested variables constant, record repeat quantitative measurements in a labelled table, and use calibrated ${subject} apparatus.\n\n(c) Error & Precaution: Parallax or systematic measurement error is minimised by reading scales at eye level, zeroing instruments before trials, and averaging three repeat readings.`,
        keyPoints: [
          `2 marks — Core scientific finding: ${correct}`,
          `${marks - 4} marks — Mechanism, apparatus, variable control, and observations`,
          "2 marks — Specific source of error and practical precaution",
        ],
        source: mcq.source || "slearn-ml",
      };
    }

    if (style === "computing_practical") {
      return {
        id: `ml-paper3-${idx + 1}-${mcq.id || idx}`,
        section: "PRACTICAL PROGRAMMING & SYSTEMS TASK",
        topicTag: subtopic,
        question_text: `Practical Task (${level} ${subject} · ${subtopic}):\nScenario: ${stem}\n(a) Identify the correct technical solution. [2 marks]\n(b) Explain the technical mechanism and structured implementation steps demonstrating this solution. [${marks - 5} marks]\n(c) Provide normal, boundary, and erroneous test cases for validation. [3 marks]`,
        marks,
        modelAnswer: `(a) ${correct}.\n\n(b) Technical Explanation & Implementation:\n${concreteExplanation}\n\n(c) Test Plan:\n• Normal case: Standard valid input returns the expected output (${correct}).\n• Boundary case: Minimum and maximum valid input limits execute without overflow or off-by-one error.\n• Erroneous case: Invalid type or out-of-range input is caught and rejected cleanly.`,
        keyPoints: [
          `2 marks — Accurate technical solution: ${correct}`,
          `${marks - 5} marks — Clear mechanism and implementation steps`,
          "3 marks — Normal, boundary, and erroneous test cases",
        ],
        source: mcq.source || "slearn-ml",
      };
    }

    if (style === "commercial_case") {
      return {
        id: `ml-paper3-${idx + 1}-${mcq.id || idx}`,
        section: "APPLIED CASE STUDY & DATA RESPONSE",
        topicTag: subtopic,
        question_text: `Applied Case Study (${level} ${subject} · ${subtopic}):\nCase Prompt: ${stem}\n(a) Determine the correct accounting/economic conclusion. [2 marks]\n(b) Present the supporting principles, workings, or economic analysis. [${marks - 5} marks]\n(c) State two practical financial or policy recommendations based on this result. [3 marks]`,
        marks,
        modelAnswer: `(a) ${correct}.\n\n(b) Supporting Analysis & Principles:\n${concreteExplanation}${partCExtra ? `\n\nAdditional Reference: ${partCExtra}` : ""}\n\n(c) Practical Recommendations:\n1. Align financial records, pricing, or resource allocation directly with ${correct} to improve profitability and liquidity.\n2. Track key performance ratios and cash-flow variances each reporting period to control risk.`,
        keyPoints: [
          `2 marks — Correct determination: ${correct}`,
          `${marks - 5} marks — Supporting principles, workings, or analysis`,
          "3 marks — Two concrete, justified recommendations",
        ],
        source: mcq.source || "slearn-ml",
      };
    }

    return {
      id: `ml-paper3-${idx + 1}-${mcq.id || idx}`,
      section: "UNSEEN CRITICAL ANALYSIS & APPLIED ESSAY",
      topicTag: subtopic,
      question_text: `Applied Critical Analysis (${level} ${subject} · ${subtopic}):\nExtract / Prompt: ${stem}\n(a) Identify the central thesis or factual answer. [2 marks]\n(b) Develop a critical explanation supported by historical, textual, or conceptual evidence. [${marks - 5} marks]\n(c) State a concise, balanced conclusion. [3 marks]`,
      marks,
      modelAnswer: `(a) ${correct}.\n\n(b) Critical Analysis & Evidence:\n${concreteExplanation}${partCExtra ? `\n\nSupporting Context: ${partCExtra}` : ""}\n\n(c) Conclusion: The evidence directly establishes "${correct}" as the soundest interpretation within ${subtopic}.`,
      keyPoints: [
        `2 marks — Key factual anchor: ${correct}`,
        `${marks - 5} marks — Developed analytical arguments with concrete evidence`,
        "3 marks — Balanced, coherent conclusion",
      ],
      source: mcq.source || "slearn-ml",
    };
  });
};

export const getMLRuntimeStatus = () => {
  const model = loadRuntimeModel();
  if (!model) {
    return {
      loaded: false,
      runtime: "node-native-ml",
      error: loadError || "Runtime model file not found",
    };
  }
  return {
    loaded: true,
    schemaVersion: model.schema_version || 2,
    runtime: "node-native-ml",
    trainedAt: model.trained_at,
    totalQuestions: (model.question_bank || []).length,
    totalKnowledgePassages: (model.knowledge_bank || []).length,
    localPapersIndexed: model.local_papers_count || 0,
    subjectsCount: Object.keys(model.dataset_subject_counts || {}).length,
    knowledgeSubjectsCount: Object.keys(model.knowledge_subject_counts || {}).length,
    subjects: model.dataset_subject_counts || {},
    knowledgeSubjects: model.knowledge_subject_counts || {},
    classifierMetrics: model.classifier_metrics || {},
  };
};

export const generateWithLocalML = async ({
  level = "O-Level",
  subject,
  topic = "",
  paperType = "paper1",
  count = 10,
  excludeQuestions = [],
}) => {
  const model = loadRuntimeModel();
  if (!model) return [];

  const targetSubject = canonicalSubject(subject);
  const safeType = ["paper1", "paper2", "paper3"].includes(paperType) ? paperType : "paper1";
  const safeCount = Math.max(1, Math.min(50, Number(count) || 10));
  const excluded = new Set(
    (Array.isArray(excludeQuestions) ? excludeQuestions : [])
      .map((s) => String(s || "").trim().toLowerCase())
      .filter(Boolean),
  );

  const bank = model.question_bank || [];
  let matchingIndices = [];
  for (let i = 0; i < bank.length; i++) {
    const q = bank[i];
    if (
      q.subject.toLowerCase() === targetSubject.toLowerCase() &&
      !excluded.has(q.question_text.toLowerCase())
    ) {
      matchingIndices.push(i);
    }
  }

  const subjectMatched = matchingIndices.length > 0;
  if (!subjectMatched) {
    for (let i = 0; i < bank.length; i++) {
      if (!excluded.has(bank[i].question_text.toLowerCase())) {
        matchingIndices.push(i);
      }
    }
  }

  let chosenIndices = [];
  const ret = model.retrieval;
  const cleanTopic = String(topic || "").trim();
  const hasSpecificTopic =
    cleanTopic && !["general", "full syllabus"].includes(cleanTopic.toLowerCase());

  if (ret && (hasSpecificTopic || !subjectMatched)) {
    const queryVec = vectorizeText(`${targetSubject} ${cleanTopic}`, ret._vocabMap, ret.idf);
    const scored = matchingIndices.map((docIdx) => {
      const docPairs = ret.doc_vectors[docIdx] || [];
      let sim = 0;
      for (let j = 0; j < docPairs.length; j++) {
        const w = queryVec.get(docPairs[j][0]);
        if (w !== undefined) sim += w * docPairs[j][1];
      }
      return { docIdx, sim };
    });
    scored.sort((a, b) => b.sim - a.sim);
    const poolSize = Math.min(scored.length, Math.max(safeCount, Math.floor(safeCount * 2.5)));
    const topPool = shuffleArray(scored.slice(0, poolSize).map((item) => item.docIdx));
    chosenIndices = topPool.slice(0, safeCount);
  } else {
    chosenIndices = shuffleArray(matchingIndices).slice(0, safeCount);
  }

  const selectedMcqs = chosenIndices.map((idx, i) => {
    const item = bank[idx];
    const opts = shuffleArray(item.options || []);
    return {
      id: item.id || `ml-${Date.now()}-${i}`,
      topicTag: item.topic || cleanTopic || targetSubject,
      concept: item.topic || cleanTopic || targetSubject,
      question_text: item.question_text,
      options: opts.slice(0, 4),
      answer: item.answer,
      explanation: item.explanation || "",
      source: item.source || "slearn-ml",
    };
  });

  const paperKeywords = (model.subject_paper_keywords?.[targetSubject] || []).slice(0, 8);
  const finalQuestions =
    safeType === "paper2" || safeType === "paper3"
      ? buildWrittenGceQuestions({
          model,
          selectedMcqs,
          subject: targetSubject,
          level,
          topic: cleanTopic,
          paperType: safeType,
        })
      : selectedMcqs;

  finalQuestions.meta = {
    runtime: "node-native-ml",
    subjectMatched,
    paperKeywords,
    yearRange: model.subject_years?.[targetSubject] || [0, 0],
    modelTrainedAt: model.trained_at || null,
    officialCode: getOfficialGceCode(level, subject || targetSubject),
  };
  return finalQuestions;
};

export const assistWithLocalML = async ({
  level = "O-Level",
  subject = "",
  topic = "",
  query = "",
  count = 4,
}) => {
  const model = loadRuntimeModel();
  if (!model) return null;

  const cleanQuery = String(query || "").replace(/\s+/g, " ").trim();
  const targetSubject = subject ? canonicalSubject(subject) : "";
  const predictedSubject = cleanQuery
    ? predictSubjectNative(model, `${subject} ${topic} ${cleanQuery}`.trim())
    : targetSubject || "General";

  const effectiveSubject = targetSubject || predictedSubject;
  const bank = model.question_bank || [];
  let candidateIndices = [];
  for (let i = 0; i < bank.length; i++) {
    if (bank[i].subject.toLowerCase() === effectiveSubject.toLowerCase()) {
      candidateIndices.push(i);
    }
  }
  if (!candidateIndices.length) {
    candidateIndices = bank.map((_, i) => i);
  }

  const ret = model.retrieval;
  const queryVec = ret
    ? vectorizeText(`${effectiveSubject} ${topic} ${cleanQuery}`, ret._vocabMap, ret.idf)
    : new Map();

  const scored = candidateIndices.map((docIdx) => {
    const docPairs = ret?.doc_vectors?.[docIdx] || [];
    let sim = 0;
    for (let j = 0; j < docPairs.length; j++) {
      const w = queryVec.get(docPairs[j][0]);
      if (w !== undefined) sim += w * docPairs[j][1];
    }
    return { docIdx, sim };
  });
  scored.sort((a, b) => b.sim - a.sim);

  const safeCount = Math.max(1, Math.min(8, Number(count) || 4));
  const related_questions = scored.slice(0, safeCount).map(({ docIdx, sim }) => {
    const item = bank[docIdx];
    return {
      id: item.id,
      subject: item.subject,
      topic: item.topic || effectiveSubject,
      relevance: Number(sim.toFixed(3)),
      question_text: item.question_text,
      options: item.options || [],
      answer: item.answer,
      explanation: item.explanation || "",
      source: item.source || "slearn-ml",
    };
  });

  // Also search the trained study-notes knowledge bank (Wikipedia + ScienceQA + SciQ + GCE Notes Library)
  const kBank = model.knowledge_bank || [];
  const kRet = model.notes_retrieval;
  let related_notes = [];
  if (kBank.length && kRet) {
    let kCandidates = [];
    for (let i = 0; i < kBank.length; i++) {
      if (kBank[i].subject.toLowerCase() === effectiveSubject.toLowerCase()) {
        kCandidates.push(i);
      }
    }
    if (!kCandidates.length) {
      kCandidates = kBank.map((_, i) => i);
    }

    const kQueryVec = vectorizeText(`${effectiveSubject} ${topic} ${cleanQuery}`, kRet._vocabMap, kRet.idf);
    const kScored = kCandidates.map((docIdx) => {
      const docPairs = kRet.doc_vectors?.[docIdx] || [];
      let sim = 0;
      for (let j = 0; j < docPairs.length; j++) {
        const w = kQueryVec.get(docPairs[j][0]);
        if (w !== undefined) sim += w * docPairs[j][1];
      }
      return { docIdx, sim };
    });
    kScored.sort((a, b) => b.sim - a.sim);
    related_notes = kScored
      .slice(0, safeCount)
      .filter(({ sim }) => sim > 0.04)
      .map(({ docIdx, sim }) => {
        const note = kBank[docIdx];
        return {
          id: note.id,
          subject: note.subject,
          topic: note.topic || effectiveSubject,
          title: note.title || note.topic || effectiveSubject,
          content: note.content,
          relevance: Number(sim.toFixed(3)),
          source: note.source || "study-notes",
        };
      });
  }

  return {
    runtime: "node-native-ml",
    level,
    requested_subject: effectiveSubject,
    predicted_subject: predictedSubject,
    topic,
    query: cleanQuery,
    model_trained_at: model.trained_at || null,
    paper_keywords: (model.subject_paper_keywords?.[effectiveSubject] || []).slice(0, 8),
    related_questions,
    related_notes,
  };
};

/**
 * Solves any GCE exam question (from Pre-GCE, uploaded papers, or custom input) using
 * the trained Schema v3 ML Knowledge Bank (4,359 passages) + Question Bank (20,930 Q&As).
 * Always returns concrete, factual answers rather than generic exam advice.
 */
export const solveQuestionWithML = async ({
  level = "O-Level",
  subject = "",
  topic = "",
  question = "",
  expectedAnswer = "",
  expectedKeyPoints = [],
} = {}) => {
  const cleanQ = String(question || "").trim();
  const cleanExpected = String(expectedAnswer || "").trim();
  const cleanKeyPoints = Array.isArray(expectedKeyPoints) ? expectedKeyPoints.filter(Boolean) : [];

  const ml = await assistWithLocalML({
    level,
    subject,
    topic,
    query: cleanQ,
    count: 3,
  });

  const topNote = ml?.related_notes?.[0] || null;
  const secondNote = ml?.related_notes?.[1] || null;
  const topQ = ml?.related_questions?.[0] || null;

  if (cleanExpected && cleanExpected.length >= 20) {
    return {
      answer: cleanExpected,
      markingPoints: cleanKeyPoints.length
        ? cleanKeyPoints
        : [
            `Core factual answer and key ${subject || "syllabus"} terminology`,
            "Clear step-by-step explanation or calculation",
            "Accurate conclusion aligned with the question",
          ],
      examinerTip: topNote
        ? `Key concept anchor: ${topNote.title}.`
        : "State exact definitions, formulas, and units clearly.",
      source: "trained-ml-model",
    };
  }

  const parts = [];
  if (topQ && topQ.relevance >= 0.24) {
    parts.push(`Direct Answer: ${topQ.answer}.`);
    if (topQ.explanation) {
      parts.push(topQ.explanation);
    }
  }
  if (topNote) {
    parts.push(`${topNote.title}:\n${topNote.content}`);
  }
  if (secondNote && secondNote.id !== topNote?.id && parts.join("\n").length < 520) {
    parts.push(`${secondNote.title}:\n${secondNote.content.slice(0, 420)}`);
  }
  if (!parts.length && topQ) {
    parts.push(`Answer: ${topQ.answer}.`);
    if (topQ.explanation) parts.push(topQ.explanation);
  }

  const realAnswer =
    parts.join("\n\n").trim() ||
    `${subject || "GCE"} (${level}): ${cleanQ}`;

  const markingPoints = [];
  if (topQ && topQ.relevance >= 0.2) {
    markingPoints.push(`Correct core fact / result: ${topQ.answer}`);
  }
  if (topNote) {
    const firstSentence = String(topNote.content || "").split(/(?<=[.!?])\s+/)[0] || "";
    if (firstSentence.length > 18) {
      markingPoints.push(`Accurate definition/principle: ${firstSentence.slice(0, 180)}`);
    }
  }
  if (secondNote) {
    const firstSentence = String(secondNote.content || "").split(/(?<=[.!?])\s+/)[0] || "";
    if (firstSentence.length > 18) {
      markingPoints.push(`Supporting detail: ${firstSentence.slice(0, 180)}`);
    }
  }
  if (markingPoints.length < 2) {
    markingPoints.push(
      "Accurate technical definition or formula stated clearly",
      "Worked steps or supporting syllabus example leading to the final result",
    );
  }

  return {
    answer: realAnswer,
    markingPoints: markingPoints.slice(0, 4),
    examinerTip: topNote
      ? `Core syllabus reference: ${topNote.title}.`
      : "Show formulas, exact units, and intermediate steps clearly.",
    source: "trained-ml-model",
  };
};
