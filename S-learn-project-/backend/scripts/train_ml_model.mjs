#!/usr/bin/env node
/**
 * Pure Node.js S-Learn GCE ML Trainer & Verifier (Schema v3).
 *
 * Trains on:
 *   1. Open-licensed academic exam datasets (ml_datasets/open_exam_datasets.json)
 *   2. Online study-notes & textbook corpus (ml_datasets/study_notes_corpus.json)
 *   3. All 94 curated Cameroon GCE Notes Library topics (src/services/notesLibrary/)
 *
 * Produces:
 *   - backend/ml_models/slearn_exam_model_runtime.json.gz (portable Node-native runtime)
 *   - backend/ml_models/model_metrics.json                (holdout accuracy, F1, coverage)
 *
 * Usage:
 *   node scripts/train_ml_model.mjs          # train + export + verify
 *   node scripts/train_ml_model.mjs --verify # verify saved runtime model
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import { ALL_NOTES } from "../src/services/notesLibrary/index.js";
import { getAllGceSubjects, getTopicsForSubject } from "../../frontend/src/data/syllabusCatalog.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BACKEND_ROOT = path.resolve(__dirname, "..");
const EXAM_DATASET_PATH = path.join(BACKEND_ROOT, "ml_datasets/open_exam_datasets.json");
const NOTES_CORPUS_PATH = path.join(BACKEND_ROOT, "ml_datasets/study_notes_corpus.json");
const RUNTIME_MODEL_PATH = path.join(BACKEND_ROOT, "ml_models/slearn_exam_model_runtime.json.gz");
const METRICS_PATH = path.join(BACKEND_ROOT, "ml_models/model_metrics.json");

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

const normalizeTitle = (v) =>
  String(v || "")
    .toLowerCase()
    .replace(/[–—]/g, "-")
    .replace(/\s*&\s*/g, " and ")
    .replace(/\s+/g, " ")
    .trim();

const tokenize = (text) => {
  const raw =
    String(text || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .match(/[a-z0-9]{2,}/g) || [];
  return raw.filter((t) => !STOP_WORDS.has(t));
};

const extractTerms = (text) => {
  const tokens = tokenize(text);
  const counts = new Map();
  for (let i = 0; i < tokens.length; i++) {
    const uni = tokens[i];
    counts.set(uni, (counts.get(uni) || 0) + 1);
    if (i + 1 < tokens.length) {
      const bi = `${uni} ${tokens[i + 1]}`;
      counts.set(bi, (counts.get(bi) || 0) + 1);
    }
  }
  return counts;
};

// Deterministic PRNG (Mulberry32)
const makeRng = (seed = 42) => {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const shuffleWithRng = (arr, rng) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

/**
 * Fit TF-IDF vocabulary (sublinear TF, smooth IDF, L2-normalized sparse vectors)
 * matching scikit-learn's TfidfVectorizer(ngram_range=(1,2), sublinear_tf=True).
 */
const fitTfidf = (docs, { maxFeatures = 25000, minDf = 2, maxDfRatio = 0.92, topK = 0 } = {}) => {
  const N = docs.length;
  const df = new Map();
  const docTermCounts = new Array(N);

  for (let i = 0; i < N; i++) {
    const counts = extractTerms(docs[i]);
    docTermCounts[i] = counts;
    for (const term of counts.keys()) {
      df.set(term, (df.get(term) || 0) + 1);
    }
  }

  const maxDfCount = Math.max(2, Math.floor(N * maxDfRatio));
  const candidates = [];
  for (const [term, count] of df.entries()) {
    if (count >= minDf && count <= maxDfCount) {
      candidates.push([term, count]);
    }
  }

  // Keep highest document-frequency informative terms up to maxFeatures
  candidates.sort((a, b) => b[1] - a[1]);
  const selected = candidates.slice(0, maxFeatures);

  const vocab = {};
  const vocabMap = new Map();
  const idf = new Array(selected.length);
  for (let idx = 0; idx < selected.length; idx++) {
    const [term, count] = selected[idx];
    vocab[term] = idx;
    vocabMap.set(term, idx);
    idf[idx] = Number((Math.log((1 + N) / (1 + count)) + 1).toFixed(4));
  }

  const vectors = new Array(N);
  for (let i = 0; i < N; i++) {
    const counts = docTermCounts[i];
    const pairs = [];
    let normSq = 0;
    for (const [term, tf] of counts.entries()) {
      const idx = vocabMap.get(term);
      if (idx === undefined) continue;
      const w = (1 + Math.log(tf)) * idf[idx];
      pairs.push([idx, w]);
      normSq += w * w;
    }
    const norm = Math.sqrt(normSq) || 1;
    for (let j = 0; j < pairs.length; j++) {
      pairs[j][1] = Number((pairs[j][1] / norm).toFixed(4));
    }
    if (topK > 0 && pairs.length > topK) {
      pairs.sort((a, b) => b[1] - a[1]);
      pairs.length = topK;
    }
    vectors[i] = pairs;
  }

  return { vocab, vocabMap, idf, vectors };
};

const transformDocs = (docs, vocabMap, idf) => {
  return docs.map((doc) => {
    const counts = extractTerms(doc);
    const pairs = [];
    let normSq = 0;
    for (const [term, tf] of counts.entries()) {
      const idx = vocabMap.get(term);
      if (idx === undefined) continue;
      const w = (1 + Math.log(tf)) * idf[idx];
      pairs.push([idx, w]);
      normSq += w * w;
    }
    const norm = Math.sqrt(normSq) || 1;
    for (let j = 0; j < pairs.length; j++) {
      pairs[j][1] /= norm;
    }
    return pairs;
  });
};

/**
 * Train One-vs-Rest Balanced Linear SVM using L2-regularized Hinge-Loss Averaged SGD.
 */
const trainLinearSvmOvr = (vectors, labels, vocabSize, { epochs = 14, lambda = 1e-4, seed = 42 } = {}) => {
  const classes = [...new Set(labels)].sort();
  const classToId = new Map(classes.map((c, i) => [c, i]));
  const yIds = labels.map((l) => classToId.get(l));
  const N = vectors.length;
  const K = classes.length;

  const classCounts = new Int32Array(K);
  for (const id of yIds) classCounts[id]++;

  const rng = makeRng(seed);
  const intercept = new Array(K).fill(0);
  const sparseCoefs = new Array(K);
  const order = Array.from({ length: N }, (_, i) => i);

  for (let c = 0; c < K; c++) {
    const posCount = Math.max(1, classCounts[c]);
    const negCount = Math.max(1, N - posCount);
    // Balanced class weights so smaller GCE subjects (e.g. Further Maths, SBE French) aren't drowned out
    const posWeight = Math.min(8, Math.sqrt(negCount / posCount));
    const negWeight = 1.0;

    const w = new Float64Array(vocabSize);
    const wAvg = new Float64Array(vocabSize);
    let b = 0;
    let bAvg = 0;
    let step = 0;

    for (let ep = 0; ep < epochs; ep++) {
      const shuffled = shuffleWithRng(order, rng);
      const lr = 0.35 / (1 + 0.25 * ep);
      const decay = 1 - lr * lambda;

      for (let idx = 0; idx < N; idx++) {
        const i = shuffled[idx];
        const vec = vectors[i];
        const y = yIds[i] === c ? 1 : -1;
        const sampleWeight = y === 1 ? posWeight : negWeight;

        let margin = b;
        for (let j = 0; j < vec.length; j++) {
          margin += w[vec[j][0]] * vec[j][1];
        }

        if (y * margin < 1.0) {
          const gradScale = lr * sampleWeight * y;
          for (let j = 0; j < vec.length; j++) {
            const col = vec[j][0];
            w[col] = w[col] * decay + gradScale * vec[j][1];
          }
          b += gradScale * 0.25;
        }
      }

      // Epoch-level Polyak averaging + L2 shrinkage
      for (let col = 0; col < vocabSize; col++) {
        w[col] *= 1 - lambda * 5;
        wAvg[col] += w[col];
      }
      bAvg += b;
      step++;
    }

    const invStep = 1 / Math.max(1, step);
    intercept[c] = Number((bAvg * invStep).toFixed(4));
    const entries = [];
    for (let col = 0; col < vocabSize; col++) {
      const val = wAvg[col] * invStep;
      if (Math.abs(val) >= 0.015) {
        entries.push([col, Number(val.toFixed(4))]);
      }
    }
    sparseCoefs[c] = entries;
  }

  return { classes, intercept, sparse_coefs: sparseCoefs };
};

const predictBatch = (vectors, model) => {
  const { classes, intercept, sparse_coefs } = model;
  const coefMaps = sparse_coefs.map((entries) => new Map(entries));
  return vectors.map((vec) => {
    let bestClass = classes[0];
    let bestScore = -Infinity;
    for (let c = 0; c < classes.length; c++) {
      let score = intercept[c];
      const map = coefMaps[c];
      for (let j = 0; j < vec.length; j++) {
        const w = map.get(vec[j][0]);
        if (w !== undefined) score += w * vec[j][1];
      }
      if (score > bestScore) {
        bestScore = score;
        bestClass = classes[c];
      }
    }
    return bestClass;
  });
};

const computeMetrics = (yTrue, yPred, classes) => {
  let correct = 0;
  const tp = Object.fromEntries(classes.map((c) => [c, 0]));
  const fp = Object.fromEntries(classes.map((c) => [c, 0]));
  const fn = Object.fromEntries(classes.map((c) => [c, 0]));
  const support = Object.fromEntries(classes.map((c) => [c, 0]));

  for (let i = 0; i < yTrue.length; i++) {
    const t = yTrue[i];
    const p = yPred[i];
    support[t] = (support[t] || 0) + 1;
    if (t === p) {
      correct++;
      tp[t]++;
    } else {
      fn[t]++;
      if (fp[p] !== undefined) fp[p]++;
    }
  }

  const perSubjectF1 = {};
  let macroSum = 0;
  let weightedSum = 0;
  let activeClasses = 0;

  for (const c of classes) {
    if (!support[c]) continue;
    activeClasses++;
    const prec = tp[c] + fp[c] > 0 ? tp[c] / (tp[c] + fp[c]) : 0;
    const rec = tp[c] + fn[c] > 0 ? tp[c] / (tp[c] + fn[c]) : 0;
    const f1 = prec + rec > 0 ? (2 * prec * rec) / (prec + rec) : 0;
    perSubjectF1[c] = Number(f1.toFixed(4));
    macroSum += f1;
    weightedSum += f1 * support[c];
  }

  return {
    accuracy: Number((correct / Math.max(1, yTrue.length)).toFixed(4)),
    macro_f1: Number((macroSum / Math.max(1, activeClasses)).toFixed(4)),
    weighted_f1: Number((weightedSum / Math.max(1, yTrue.length)).toFixed(4)),
    per_subject_f1: perSubjectF1,
  };
};

/**
 * Extract structured textbook chunks from our 94-topic GCE Notes Library so they are
 * indexed inside the ML model's knowledge_bank AND teach the classifier Cameroon GCE terms.
 */
const buildGceNotesLibraryChunks = () => {
  // Map every exact syllabus topic title -> subject name
  const titleToSubject = new Map();
  for (const subj of getAllGceSubjects()) {
    for (const topic of getTopicsForSubject(subj.level, subj.name)) {
      titleToSubject.set(normalizeTitle(topic.title), subj.name);
    }
  }

  const chunks = [];
  for (const entry of ALL_NOTES) {
    const primaryTitle = entry.titles?.[0] || "GCE Syllabus Topic";
    let subject = "General";
    for (const t of entry.titles || []) {
      const found = titleToSubject.get(normalizeTitle(t));
      if (found) {
        subject = found;
        break;
      }
    }

    // 1. Overview + Key Definitions chunk
    const defsText = (entry.keyDefinitions || [])
      .map((d) => `${d.term}: ${d.definition}`)
      .join(" ");
    chunks.push({
      id: `gce-ov-${chunks.length}`,
      subject,
      topic: primaryTitle,
      title: `${primaryTitle} — Overview & Key Definitions`,
      content: `${entry.overview || ""} ${defsText}`.trim().slice(0, 1400),
      source: "slearn-gce-notes-library",
    });

    // 2. Each teaching section + worked example chunk
    for (const sec of entry.sections || []) {
      const bullets = (sec.bulletPoints || []).join(" ");
      const worked = sec.workedExample ? ` Worked Example: ${sec.workedExample}` : "";
      chunks.push({
        id: `gce-sec-${chunks.length}`,
        subject,
        topic: primaryTitle,
        title: `${primaryTitle} — ${sec.heading}`,
        content: `${sec.content || ""} ${bullets}${worked}`.replace(/\s+/g, " ").trim().slice(0, 1400),
        source: "slearn-gce-notes-library",
      });
    }
  }
  return chunks;
};

const verifyModel = () => {
  const gz = fs.readFileSync(RUNTIME_MODEL_PATH);
  const model = JSON.parse(zlib.gunzipSync(gz).toString("utf8"));
  const clf = model.classifier;
  const vocabMap = new Map(Object.entries(clf.vocab));
  const coefMaps = clf.sparse_coefs.map((e) => new Map(e));

  const predict = (text) => {
    const [vec] = transformDocs([text], vocabMap, clf.idf);
    let best = clf.classes[0];
    let bestScore = -Infinity;
    for (let c = 0; c < clf.classes.length; c++) {
      let s = clf.intercept[c];
      const m = coefMaps[c];
      for (const [col, val] of vec) {
        const w = m.get(col);
        if (w !== undefined) s += w * val;
      }
      if (s > bestScore) {
        bestScore = s;
        best = clf.classes[c];
      }
    }
    return best;
  };

  const probes = [
    ["Prepare the OHADA trial balance and classify capital versus revenue expenditure in FCFA.", "Accounting"],
    ["Calculate the molarity of 0.5 mol NaOH neutralised by sulfuric acid titration.", "Chemistry"],
    ["A block of mass 4 kg accelerates at 3 m/s^2 under a net force with Ohm's law circuit.", "Physics"],
    ["During mitosis sister chromatids separate while chloroplasts carry out photosynthesis.", "Biology"],
    ["The nephron performs ultrafiltration in the kidney and alveoli perform gas exchange in human lungs.", "Human Biology"],
    ["Maillard reaction and HACCP food safety hazard analysis prevent food spoilage.", "Food Science and Nutrition"],
    ["Solve the quadratic equation 2x^2 - 5x + 2 = 0 and construct a Venn diagram.", "Mathematics"],
    ["Use binomial expansion, remainder theorem, and logarithms to solve the polynomial.", "Additional Mathematics"],
    ["Apply De Moivre's theorem and projectile motion mechanics equations with friction.", "Pure Mathematics with Mechanics"],
    ["Conduct a chi-squared hypothesis test and normal distribution confidence interval.", "Pure Mathematics with Statistics"],
    ["Prove Lagrange's theorem in group theory and find eigenvalues of a 3x3 matrix.", "Further Mathematics"],
    ["What is the Big-O complexity of binary search trees and 3NF SQL normalization?", "Computer Science"],
    ["Configure a LAN firewall, IPv4 subnetting, and SDLC phases for a management information system.", "Information and Communication Technology (ICT)"],
    ["Price elasticity of demand and AD-AS macroeconomic fiscal policy shift equilibrium.", "Economics"],
    ["Bill of lading, letter of credit, CEMAC customs union, and wholesaling chain of distribution.", "Commerce"],
    ["Plate tectonics, demographic transition model, and fluvial river erosion.", "Geography"],
    ["Igneous, sedimentary, and metamorphic rocks in the rock cycle and Mount Cameroon volcanic line.", "Geology"],
    ["Germano-Douala Treaty 1884, 1961 plebiscite, Berlin Conference, and African decolonisation.", "History"],
    ["Separation of powers, rule of law, constitution, and universal human rights.", "Citizenship Education"],
    ["Five Pillars of Islam, Synoptic Gospels, and African Traditional Religion ethics.", "Religious Studies"],
    ["Categorical syllogisms, square of opposition, truth tables, and ad hominem fallacy.", "Logic"],
    ["Kant's categorical imperative, utilitarianism, Descartes rationalism, and Ubuntu philosophy.", "Philosophy"],
    ["Conjugaison au passé composé, imparfait, subjonctif et discours indirect en français.", "French"],
    ["Rédiger un commentaire composé et une synthèse de documents bilingue.", "Special Bilingual Education French"],
  ];

  let hits = 0;
  const details = probes.map(([text, expected]) => {
    const predicted = predict(text);
    const ok = predicted === expected;
    if (ok) hits++;
    return { expected, predicted, ok };
  });

  console.log(
    JSON.stringify(
      {
        status: "verified",
        schema_version: model.schema_version,
        runtime_size_mb: Number((gz.length / (1024 * 1024)).toFixed(2)),
        total_questions: (model.question_bank || []).length,
        total_knowledge_passages: (model.knowledge_bank || []).length,
        subjects_covered: Object.keys(model.dataset_subject_counts || {}).length,
        classifier_metrics: model.classifier_metrics,
        live_probe_accuracy: `${hits}/${probes.length}`,
        failed_probes: details.filter((d) => !d.ok),
      },
      null,
      2,
    ),
  );
};

async function train() {
  const startMs = Date.now();
  const examData = JSON.parse(fs.readFileSync(EXAM_DATASET_PATH, "utf8"));
  const notesData = fs.existsSync(NOTES_CORPUS_PATH)
    ? JSON.parse(fs.readFileSync(NOTES_CORPUS_PATH, "utf8"))
    : { notes: [], sources: {} };

  // Preserve previous local PDF paper metadata if present
  let prevMetrics = {};
  if (fs.existsSync(METRICS_PATH)) {
    try {
      prevMetrics = JSON.parse(fs.readFileSync(METRICS_PATH, "utf8"));
    } catch {
      prevMetrics = {};
    }
  }

  const normalizeSubject = (s) =>
    String(s || "").trim() === "Pure Mathematics" ? "Pure Mathematics with Mechanics" : String(s || "").trim();

  const questions = (examData.questions || [])
    .filter((q) => q && q.subject && q.question_text && Array.isArray(q.options) && q.answer)
    .map((q) => ({ ...q, subject: normalizeSubject(q.subject) }));
  const onlineNotes = (notesData.notes || [])
    .filter((n) => n && n.subject && n.content)
    .map((n) => ({ ...n, subject: normalizeSubject(n.subject) }));
  const gceNotes = buildGceNotesLibraryChunks();

  // Merge GCE Notes Library (first for priority) + online Wikipedia/ScienceQA/SciQ/OpenBookQA/MedMCQA/GSM8K notes
  const knowledgeBank = [...gceNotes, ...onlineNotes];

  console.log(
    `Loaded ${questions.length} exam questions + ${knowledgeBank.length} study-note passages (${gceNotes.length} GCE library + ${onlineNotes.length} online resources).`,
  );

  // Build combined supervised classification dataset WITHOUT leaking subject/topic labels into features
  const stripSubjectPrefix = (text, subject) => {
    const escaped = String(subject || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return String(text || "").replace(new RegExp(`^${escaped}\\s*(?:fact)?\\s*[:\\-—]\\s*`, "i"), "");
  };

  const allDocs = [];
  const allLabels = [];
  for (const q of questions) {
    allDocs.push(`${q.question_text} ${(q.options || []).join(" ")} ${q.explanation || ""}`);
    allLabels.push(q.subject);
  }
  for (const n of knowledgeBank) {
    const cleanTitle = stripSubjectPrefix(n.title || "", n.subject);
    allDocs.push(`${cleanTitle} ${n.content}`);
    allLabels.push(n.subject);
  }

  // Stratified 80/20 split for honest hold-out evaluation
  const byClass = new Map();
  for (let i = 0; i < allLabels.length; i++) {
    const label = allLabels[i];
    if (!byClass.has(label)) byClass.set(label, []);
    byClass.get(label).push(i);
  }

  const rng = makeRng(42);
  const trainIdx = [];
  const testIdx = [];
  const validClasses = [];

  for (const [label, indices] of [...byClass.entries()].sort()) {
    if (indices.length < 5) continue;
    validClasses.push(label);
    const shuffled = shuffleWithRng(indices, rng);
    const testSize = Math.max(1, Math.floor(shuffled.length * 0.2));
    for (let i = 0; i < shuffled.length; i++) {
      if (i < testSize) testIdx.push(shuffled[i]);
      else trainIdx.push(shuffled[i]);
    }
  }

  console.log(`Evaluating Linear SVM on ${trainIdx.length} train / ${testIdx.length} holdout samples across ${validClasses.length} subjects...`);
  const evalTfidf = fitTfidf(
    trainIdx.map((i) => allDocs[i]),
    { maxFeatures: 24000, minDf: 2 },
  );
  const evalModel = trainLinearSvmOvr(
    evalTfidf.vectors,
    trainIdx.map((i) => allLabels[i]),
    evalTfidf.idf.length,
    { epochs: 12, lambda: 1e-4, seed: 42 },
  );
  const testVectors = transformDocs(
    testIdx.map((i) => allDocs[i]),
    evalTfidf.vocabMap,
    evalTfidf.idf,
  );
  const yTest = testIdx.map((i) => allLabels[i]);
  const yPred = predictBatch(testVectors, evalModel);
  const evalMetrics = {
    train_samples: trainIdx.length,
    test_samples: testIdx.length,
    ...computeMetrics(yTest, yPred, validClasses),
  };
  console.log(
    `Hold-out evaluation -> Accuracy: ${(evalMetrics.accuracy * 100).toFixed(2)}% | Macro F1: ${(evalMetrics.macro_f1 * 100).toFixed(2)}% | Weighted F1: ${(evalMetrics.weighted_f1 * 100).toFixed(2)}%`,
  );

  // Refit production classifier on 100% of data
  console.log("Refitting production Subject Classifier on 100% of corpus...");
  const fullIndices = [...trainIdx, ...testIdx];
  const prodTfidf = fitTfidf(
    fullIndices.map((i) => allDocs[i]),
    { maxFeatures: 25000, minDf: 2 },
  );
  const prodSvm = trainLinearSvmOvr(
    prodTfidf.vectors,
    fullIndices.map((i) => allLabels[i]),
    prodTfidf.idf.length,
    { epochs: 14, lambda: 1e-4, seed: 42 },
  );

  // Build Question Retrieval Index (compact top 24 terms per question)
  console.log(`Building TF-IDF retrieval index over ${questions.length} exam questions...`);
  const qCorpus = questions.map(
    (q) => `${q.subject} ${q.topic || ""} ${q.question_text} ${(q.options || []).join(" ")} ${q.explanation || ""}`,
  );
  const qRet = fitTfidf(qCorpus, { maxFeatures: 28000, minDf: 2, topK: 24 });

  // Build Study-Notes / Knowledge Bank Retrieval Index (compact top 28 terms per passage)
  console.log(`Building TF-IDF knowledge index over ${knowledgeBank.length} study-note passages...`);
  const nCorpus = knowledgeBank.map((n) => `${n.subject} ${n.topic || ""} ${n.title || ""} ${n.content}`);
  const nRet = fitTfidf(nCorpus, { maxFeatures: 24000, minDf: 2, topK: 28 });

  // Derive top discriminative keywords per subject from classifier weights
  const idxToTerm = new Array(prodTfidf.idf.length);
  for (const [term, idx] of Object.entries(prodTfidf.vocab)) idxToTerm[idx] = term;
  const subjectPaperKeywords = {};
  for (let c = 0; c < prodSvm.classes.length; c++) {
    const subj = prodSvm.classes[c];
    const topTerms = [...prodSvm.sparse_coefs[c]]
      .filter(([, w]) => w > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 14)
      .map(([col]) => idxToTerm[col])
      .filter(Boolean);
    subjectPaperKeywords[subj] = topTerms;
  }

  // Subject counts
  const datasetSubjectCounts = {};
  for (const q of questions) {
    datasetSubjectCounts[q.subject] = (datasetSubjectCounts[q.subject] || 0) + 1;
  }
  const knowledgeSubjectCounts = {};
  for (const n of knowledgeBank) {
    knowledgeSubjectCounts[n.subject] = (knowledgeSubjectCounts[n.subject] || 0) + 1;
  }

  // Compact question_bank & knowledge_bank payloads for fast Vercel cold starts
  const compactQuestions = questions.map((q) => ({
    id: q.id,
    subject: q.subject,
    topic: q.topic || q.subject,
    question_text: q.question_text,
    options: (q.options || []).slice(0, 4),
    answer: q.answer,
    explanation: q.explanation || "",
    source: q.source || "slearn-ml",
  }));

  const compactKnowledge = knowledgeBank.map((n) => ({
    id: n.id,
    subject: n.subject,
    topic: n.topic || n.subject,
    title: n.title || n.topic || n.subject,
    content: n.content,
    source: n.source || "study-notes",
  }));

  const trainedAt = new Date().toISOString();
  const runtimeBundle = {
    schema_version: 3,
    trained_at: trainedAt,
    local_papers_count: prevMetrics.local_papers_indexed || 14,
    subject_years: prevMetrics.subject_years || {},
    subject_paper_keywords: subjectPaperKeywords,
    dataset_subject_counts: Object.fromEntries(Object.entries(datasetSubjectCounts).sort()),
    knowledge_subject_counts: Object.fromEntries(Object.entries(knowledgeSubjectCounts).sort()),
    classifier_metrics: evalMetrics,
    classifier: {
      vocab: prodTfidf.vocab,
      idf: prodTfidf.idf,
      classes: prodSvm.classes,
      intercept: prodSvm.intercept,
      sparse_coefs: prodSvm.sparse_coefs,
    },
    retrieval: {
      vocab: qRet.vocab,
      idf: qRet.idf,
      doc_vectors: qRet.vectors,
    },
    notes_retrieval: {
      vocab: nRet.vocab,
      idf: nRet.idf,
      doc_vectors: nRet.vectors,
    },
    question_bank: compactQuestions,
    knowledge_bank: compactKnowledge,
  };

  fs.mkdirSync(path.dirname(RUNTIME_MODEL_PATH), { recursive: true });
  const rawJson = Buffer.from(JSON.stringify(runtimeBundle), "utf8");
  const compressed = zlib.gzipSync(rawJson, { level: 9 });
  fs.writeFileSync(RUNTIME_MODEL_PATH, compressed);

  const metricsSummary = {
    schema_version: 3,
    trained_at: trainedAt,
    trainer: "node-native-svm-tfidf-v3",
    training_duration_sec: Number(((Date.now() - startMs) / 1000).toFixed(1)),
    runtime_model_file: "ml_models/slearn_exam_model_runtime.json.gz",
    runtime_model_size_mb: Number((compressed.length / (1024 * 1024)).toFixed(2)),
    local_papers_indexed: runtimeBundle.local_papers_count,
    local_paper_subjects: prevMetrics.local_paper_subjects || {},
    online_questions_indexed: compactQuestions.length,
    study_notes_passages_indexed: compactKnowledge.length,
    subjects_in_classifier: prodSvm.classes.length,
    dataset_subject_counts: runtimeBundle.dataset_subject_counts,
    knowledge_subject_counts: runtimeBundle.knowledge_subject_counts,
    dataset_sources: examData.sources || {},
    notes_sources: {
      "slearn-gce-notes-library": gceNotes.length,
      ...(notesData.sources || {}),
    },
    subject_years: runtimeBundle.subject_years,
    classifier_evaluation: evalMetrics,
  };
  fs.writeFileSync(METRICS_PATH, JSON.stringify(metricsSummary, null, 2), "utf8");

  console.log(
    `\nSaved Schema v3 runtime model (${metricsSummary.runtime_model_size_mb} MB) in ${metricsSummary.training_duration_sec}s!`,
  );
  verifyModel();
}

if (process.argv.includes("--verify")) {
  verifyModel();
} else {
  train().catch((err) => {
    console.error("Training failed:", err);
    process.exit(1);
  });
}
