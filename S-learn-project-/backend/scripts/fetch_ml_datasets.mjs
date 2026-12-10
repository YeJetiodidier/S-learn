#!/usr/bin/env node
/**
 * Massive multi-source academic dataset & study-notes harvester for S-Learn GCE ML Engine.
 * Fetches open-licensed exam datasets from Hugging Face Datasets Server AND
 * authoritative encyclopedic study-note summaries from Wikipedia (EN + FR) across
 * ALL 27 Cameroon GCE Board subjects (O-Level & A-Level: Science, Arts, Commercial).
 *
 * Outputs:
 *   - backend/ml_datasets/open_exam_datasets.json   (normalized MCQ + explanation corpus)
 *   - backend/ml_datasets/study_notes_corpus.json   (textbook/encyclopedia study-notes corpus)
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
const USER_AGENT = "S-Learn-GCE-ML-Harvester/3.0 (https://s-learn.app; educational-ml)";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const cleanStr = (val) =>
  String(val ?? "")
    .replace(/\s+/g, " ")
    .trim();

const hashId = (prefix, key) =>
  `${prefix}-${crypto.createHash("sha256").update(key).digest("hex").slice(0, 16)}`;

const fetchJson = async (url, { retries = 4, timeoutMs = 25000 } = {}) => {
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
        const wait = (attempt + 1) * 1500;
        await sleep(wait);
        continue;
      }
      if (!res.ok) return null;
      return await res.json();
    } catch {
      clearTimeout(timer);
      if (attempt < retries - 1) await sleep((attempt + 1) * 1000);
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
    await sleep(180);
  }
  return rows;
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 1. MMLU Configs across ALL 27 Cameroon GCE Subjects
 * ─────────────────────────────────────────────────────────────────────────── */
const MMLU_CONFIGS = [
  // COMMERCIAL
  ["professional_accounting", "Accounting", "Commercial", "A-Level", 400],
  ["high_school_macroeconomics", "Economics", "Commercial", "A-Level", 390],
  ["high_school_microeconomics", "Economics", "Commercial", "O-Level", 250],
  ["econometrics", "Economics", "Commercial", "A-Level", 120],
  ["marketing", "Commerce", "Commercial", "O-Level", 240],
  ["management", "Commerce", "Commercial", "A-Level", 110],
  ["business_ethics", "Commerce", "Commercial", "O-Level", 110],
  ["public_relations", "Commerce", "Commercial", "A-Level", 110],

  // SCIENCE
  ["high_school_chemistry", "Chemistry", "Science", "O-Level", 250],
  ["college_chemistry", "Chemistry", "Science", "A-Level", 120],
  ["high_school_physics", "Physics", "Science", "O-Level", 200],
  ["conceptual_physics", "Physics", "Science", "O-Level", 240],
  ["college_physics", "Physics", "Science", "A-Level", 120],
  ["high_school_biology", "Biology", "Science", "O-Level", 320],
  ["college_biology", "Biology", "Science", "A-Level", 150],
  ["anatomy", "Human Biology", "Science", "O-Level", 150],
  ["clinical_knowledge", "Human Biology", "Science", "A-Level", 260],
  ["human_aging", "Human Biology", "Science", "O-Level", 220],
  ["nutrition", "Food and Nutrition", "Science", "O-Level", 310],
  ["medical_genetics", "Biology", "Science", "A-Level", 100],
  ["high_school_mathematics", "Mathematics", "Science", "O-Level", 300],
  ["elementary_mathematics", "Mathematics", "Science", "O-Level", 350],
  ["college_mathematics", "Additional Mathematics", "Science", "O-Level", 120],
  ["high_school_statistics", "Pure Mathematics with Statistics", "Science", "A-Level", 220],
  ["abstract_algebra", "Further Mathematics", "Science", "A-Level", 120],
  ["high_school_computer_science", "Computer Science", "Science", "O-Level", 120],
  ["college_computer_science", "Computer Science", "Science", "A-Level", 120],
  ["machine_learning", "Computer Science", "Science", "A-Level", 120],
  ["computer_security", "Information and Communication Technology (ICT)", "Science", "A-Level", 120],
  ["electrical_engineering", "Physics", "Science", "A-Level", 150],
  ["high_school_geography", "Geography", "Science", "O-Level", 220],
  ["astronomy", "Geology", "Science", "O-Level", 160],

  // ARTS & HUMANITIES
  ["high_school_world_history", "History", "Arts", "O-Level", 250],
  ["high_school_european_history", "History", "Arts", "A-Level", 180],
  ["prehistory", "History", "Arts", "O-Level", 250],
  ["philosophy", "Philosophy", "Arts", "A-Level", 320],
  ["moral_disputes", "Philosophy", "Arts", "A-Level", 250],
  ["formal_logic", "Logic", "Arts", "O-Level", 150],
  ["logical_fallacies", "Logic", "Arts", "O-Level", 170],
  ["world_religions", "Religious Studies", "Arts", "O-Level", 180],
  ["high_school_government_and_politics", "Citizenship Education", "Arts", "O-Level", 200],
  ["international_law", "Citizenship Education", "Arts", "O-Level", 130],
  ["jurisprudence", "Citizenship Education", "Arts", "O-Level", 120],
  ["sociology", "Literature in English", "Arts", "A-Level", 200],
  ["global_facts", "Geography", "Science", "O-Level", 100],
];

const SCIENCE_KEYWORDS = {
  Chemistry: [
    "atom", "molecule", "chemical", "acid", "base", "ph ", "ion", "electron", "proton",
    "neutron", "element", "compound", "periodic", "reaction", "mole", "isotope",
    "covalent", "ionic", "alkane", "alkene", "polymer", "catalyst", "oxide", "titration",
    "electrolysis", "enthalpy", "stoichiometry", "solubility", "solution", "precipitate",
  ],
  Physics: [
    "force", "velocity", "acceleration", "energy", "momentum", "gravity", "wave",
    "frequency", "wavelength", "electric", "current", "voltage", "resistor", "circuit",
    "magnet", "optic", "lens", "newton", "joule", "watt", "thermodynamic", "motion",
    "friction", "pressure", "quantum", "photon", "radiation", "half-life", "capacitor",
  ],
  "Pure Mathematics with Mechanics": [
    "projectile", "kinematics", "resultant force", "equilibrium of a rigid", "torque",
    "moment of a force", "inclined plane", "pulley", "coefficient of friction",
    "impulse", "angular velocity", "simple harmonic", "centripetal", "vector velocity",
  ],
  Biology: [
    "cell", "dna", "rna", "gene", "protein", "enzyme", "photosynthesis", "mitosis",
    "meiosis", "bacteria", "virus", "ecosystem", "species", "evolution", "plant",
    "animal", "chromosome", "osmosis", "chloroplast", "xylem", "phloem", "allele",
    "genotype", "phenotype", "food web", "ecology", "transpiration",
  ],
  "Human Biology": [
    "human heart", "alveoli", "nephron", "kidney", "liver", "neuron", "synapse",
    "reflex arc", "endocrine", "hormone", "insulin", "menstrual", "placenta",
    "antibody", "antigen", "malaria", "cholera", "skeleton", "red blood cell", "hemoglobin",
  ],
  "Food Science and Nutrition": [
    "vitamin", "mineral", "carbohydrate", "protein deficiency", "kwashiorkor", "scurvy",
    "rickets", "pasteurisation", "fermentation", "maillard", "haccp", "food spoilage",
    "dietary", "calorie", "nutrient", "malnutrition", "emulsifier", "digestion",
  ],
  Geology: [
    "earthquake", "volcano", "tectonic", "mineral", "sedimentary", "igneous",
    "metamorphic", "crust", "mantle", "fossil", "rock", "magma", "plate", "fault",
    "fold", "strata", "limestone", "granite", "basalt", "erosion of rock", "mohs",
  ],
  Geography: [
    "climate", "weather", "glacier", "atmosphere", "ocean", "river", "delta",
    "monsoon", "latitude", "longitude", "biome", "precipitation", "population",
    "urbanisation", "watershed", "meander", "equator", "troposphere", "soil",
  ],
  Mathematics: [
    "equation", "triangle", "polygon", "fraction", "quadratic", "logarithm",
    "derivative", "integral", "matrix", "vector", "probability", "polynomial", "angle",
  ],
};

const inferScienceSubject = (text) => {
  const low = ` ${String(text || "").toLowerCase()} `;
  let best = "Biology";
  let bestScore = 0;
  for (const [subj, kws] of Object.entries(SCIENCE_KEYWORDS)) {
    let score = 0;
    for (const kw of kws) {
      if (low.includes(kw)) score++;
    }
    if (score > bestScore) {
      bestScore = score;
      best = subj;
    }
  }
  return best;
};

const MMLU_PRO_CATEGORY_MAP = {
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
  psychology: ["Philosophy", "Arts", "A-Level"],
  engineering: ["Physics", "Science", "A-Level"],
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 2. Wikipedia Academic Study-Notes Encyclopedia List (220+ GCE Concepts, EN + FR)
 * ─────────────────────────────────────────────────────────────────────────── */
const WIKIPEDIA_TOPICS = [
  // Accounting & OHADA
  ["en", "Accounting", "Accounting", "Double-entry bookkeeping"],
  ["en", "Accounting", "Accounting", "OHADA"],
  ["en", "Accounting", "Accounting", "Financial accounting"],
  ["en", "Accounting", "Accounting", "Balance sheet"],
  ["en", "Accounting", "Accounting", "Income statement"],
  ["en", "Accounting", "Accounting", "Trial balance"],
  ["en", "Accounting", "Accounting", "Bank reconciliation"],
  ["en", "Accounting", "Accounting", "Petty cash"],
  ["en", "Accounting", "Accounting", "Depreciation"],
  ["en", "Accounting", "Accounting", "Suspense account"],
  ["en", "Accounting", "Accounting", "Control account"],
  ["en", "Accounting", "Accounting", "Cost accounting"],
  ["en", "Accounting", "Accounting", "Break-even (economics)"],
  ["en", "Accounting", "Accounting", "Financial ratio"],
  ["en", "Accounting", "Accounting", "Net present value"],
  ["en", "Accounting", "Accounting", "Accrual"],
  ["en", "Accounting", "Accounting", "Partnership"],

  // Commerce
  ["en", "Commerce", "Commerce", "Commerce"],
  ["en", "Commerce", "Commerce", "Division of labour"],
  ["en", "Commerce", "Commerce", "International trade"],
  ["en", "Commerce", "Commerce", "Bill of lading"],
  ["en", "Commerce", "Commerce", "Letter of credit"],
  ["en", "Commerce", "Commerce", "Economic and Monetary Community of Central Africa"],
  ["en", "Commerce", "Commerce", "Bank of Central African States"],
  ["en", "Commerce", "Commerce", "Insurance"],
  ["en", "Commerce", "Commerce", "Marketing mix"],
  ["en", "Commerce", "Commerce", "Consumer protection"],
  ["en", "Commerce", "Commerce", "Corporate governance"],
  ["en", "Commerce", "Commerce", "Hire purchase"],

  // Economics
  ["en", "Economics", "Economics", "Scarcity"],
  ["en", "Economics", "Economics", "Opportunity cost"],
  ["en", "Economics", "Economics", "Production–possibility frontier"],
  ["en", "Economics", "Economics", "Supply and demand"],
  ["en", "Economics", "Economics", "Price elasticity of demand"],
  ["en", "Economics", "Economics", "Diminishing returns"],
  ["en", "Economics", "Economics", "Economies of scale"],
  ["en", "Economics", "Economics", "Inflation"],
  ["en", "Economics", "Economics", "Unemployment"],
  ["en", "Economics", "Economics", "Monetary policy"],
  ["en", "Economics", "Economics", "Fiscal policy"],
  ["en", "Economics", "Economics", "Gross domestic product"],
  ["en", "Economics", "Economics", "Comparative advantage"],
  ["en", "Economics", "Economics", "Balance of payments"],
  ["en", "Economics", "Economics", "Perfect competition"],
  ["en", "Economics", "Economics", "Monopoly"],
  ["en", "Economics", "Economics", "Oligopoly"],
  ["en", "Economics", "Economics", "AD–AS model"],
  ["en", "Economics", "Economics", "Phillips curve"],
  ["en", "Economics", "Economics", "Indifference curve"],

  // Biology
  ["en", "Biology", "Biology", "Cell (biology)"],
  ["en", "Biology", "Biology", "Osmosis"],
  ["en", "Biology", "Biology", "Diffusion"],
  ["en", "Biology", "Biology", "Active transport"],
  ["en", "Biology", "Biology", "Photosynthesis"],
  ["en", "Biology", "Biology", "Cellular respiration"],
  ["en", "Biology", "Biology", "Mitosis"],
  ["en", "Biology", "Biology", "Meiosis"],
  ["en", "Biology", "Biology", "Mendelian inheritance"],
  ["en", "Biology", "Biology", "DNA replication"],
  ["en", "Biology", "Biology", "Transcription (biology)"],
  ["en", "Biology", "Biology", "Translation (biology)"],
  ["en", "Biology", "Biology", "Michaelis–Menten kinetics"],
  ["en", "Biology", "Biology", "Calvin cycle"],
  ["en", "Biology", "Biology", "Citric acid cycle"],
  ["en", "Biology", "Biology", "Glycolysis"],
  ["en", "Biology", "Biology", "Polymerase chain reaction"],
  ["en", "Biology", "Biology", "Carbon cycle"],
  ["en", "Biology", "Biology", "Nitrogen cycle"],
  ["en", "Biology", "Biology", "Transpiration"],

  // Human Biology
  ["en", "Human Biology", "Human Biology", "Circulatory system"],
  ["en", "Human Biology", "Human Biology", "Respiratory system"],
  ["en", "Human Biology", "Human Biology", "Nephron"],
  ["en", "Human Biology", "Human Biology", "Reflex arc"],
  ["en", "Human Biology", "Human Biology", "Action potential"],
  ["en", "Human Biology", "Human Biology", "Homeostasis"],
  ["en", "Human Biology", "Human Biology", "Menstrual cycle"],
  ["en", "Human Biology", "Human Biology", "Immune system"],
  ["en", "Human Biology", "Human Biology", "Vaccination"],
  ["en", "Human Biology", "Human Biology", "Malaria"],
  ["en", "Human Biology", "Human Biology", "Cholera"],

  // Food & Nutrition / Food Science
  ["en", "Food and Nutrition", "Food and Nutrition", "Macronutrient"],
  ["en", "Food and Nutrition", "Food and Nutrition", "Vitamin"],
  ["en", "Food and Nutrition", "Food and Nutrition", "Kwashiorkor"],
  ["en", "Food and Nutrition", "Food and Nutrition", "Food preservation"],
  ["en", "Food and Nutrition", "Food and Nutrition", "Pasteurization"],
  ["en", "Food Science and Nutrition", "Food Science and Nutrition", "Maillard reaction"],
  ["en", "Food Science and Nutrition", "Food Science and Nutrition", "Hazard analysis and critical control points"],
  ["en", "Food Science and Nutrition", "Food Science and Nutrition", "Food microbiology"],
  ["en", "Food Science and Nutrition", "Food Science and Nutrition", "Emulsion"],

  // Chemistry
  ["en", "Chemistry", "Chemistry", "Atom"],
  ["en", "Chemistry", "Chemistry", "Isotope"],
  ["en", "Chemistry", "Chemistry", "Ionic bonding"],
  ["en", "Chemistry", "Chemistry", "Covalent bond"],
  ["en", "Chemistry", "Chemistry", "Mole (unit)"],
  ["en", "Chemistry", "Chemistry", "Stoichiometry"],
  ["en", "Chemistry", "Chemistry", "Titration"],
  ["en", "Chemistry", "Chemistry", "Electrolysis"],
  ["en", "Chemistry", "Chemistry", "Faraday's laws of electrolysis"],
  ["en", "Chemistry", "Chemistry", "Collision theory"],
  ["en", "Chemistry", "Chemistry", "Haber process"],
  ["en", "Chemistry", "Chemistry", "Contact process"],
  ["en", "Chemistry", "Chemistry", "Hall–Héroult process"],
  ["en", "Chemistry", "Chemistry", "Blast furnace"],
  ["en", "Chemistry", "Chemistry", "Alkane"],
  ["en", "Chemistry", "Chemistry", "Alkene"],
  ["en", "Chemistry", "Chemistry", "Esterification"],
  ["en", "Chemistry", "Chemistry", "Hess's law"],
  ["en", "Chemistry", "Chemistry", "Born–Haber cycle"],
  ["en", "Chemistry", "Chemistry", "Arrhenius equation"],
  ["en", "Chemistry", "Chemistry", "Buffer solution"],
  ["en", "Chemistry", "Chemistry", "Transition metal"],
  ["en", "Chemistry", "Chemistry", "SN1 reaction"],
  ["en", "Chemistry", "Chemistry", "SN2 reaction"],
  ["en", "Chemistry", "Chemistry", "Infrared spectroscopy"],

  // Physics
  ["en", "Physics", "Physics", "Newton's laws of motion"],
  ["en", "Physics", "Physics", "Momentum"],
  ["en", "Physics", "Physics", "Archimedes' principle"],
  ["en", "Physics", "Physics", "Specific heat capacity"],
  ["en", "Physics", "Physics", "Latent heat"],
  ["en", "Physics", "Physics", "Ideal gas law"],
  ["en", "Physics", "Physics", "Snell's law"],
  ["en", "Physics", "Physics", "Ohm's law"],
  ["en", "Physics", "Physics", "Series and parallel circuits"],
  ["en", "Physics", "Physics", "Transformer"],
  ["en", "Physics", "Physics", "Half-life"],
  ["en", "Physics", "Physics", "Simple harmonic motion"],
  ["en", "Physics", "Physics", "Diffraction"],
  ["en", "Physics", "Physics", "Coulomb's law"],
  ["en", "Physics", "Physics", "Electromagnetic induction"],
  ["en", "Physics", "Physics", "Photoelectric effect"],
  ["en", "Physics", "Physics", "Matter wave"],
  ["en", "Physics", "Physics", "Nuclear binding energy"],

  // Mathematics & Pure / Additional / Further Maths
  ["en", "Mathematics", "Mathematics", "Venn diagram"],
  ["en", "Mathematics", "Mathematics", "Quadratic equation"],
  ["en", "Mathematics", "Mathematics", "Trigonometry"],
  ["en", "Mathematics", "Mathematics", "Law of sines"],
  ["en", "Mathematics", "Mathematics", "Law of cosines"],
  ["en", "Mathematics", "Mathematics", "Matrix (mathematics)"],
  ["en", "Additional Mathematics", "Additional Mathematics", "Polynomial remainder theorem"],
  ["en", "Additional Mathematics", "Additional Mathematics", "Binomial theorem"],
  ["en", "Additional Mathematics", "Additional Mathematics", "Logarithm"],
  ["en", "Additional Mathematics", "Additional Mathematics", "Derivative"],
  ["en", "Additional Mathematics", "Additional Mathematics", "Integral"],
  ["en", "Pure Mathematics with Mechanics", "Pure Mathematics with Mechanics", "Integration by parts"],
  ["en", "Pure Mathematics with Mechanics", "Pure Mathematics with Mechanics", "Partial fraction decomposition"],
  ["en", "Pure Mathematics with Mechanics", "Pure Mathematics with Mechanics", "De Moivre's formula"],
  ["en", "Pure Mathematics with Mechanics", "Pure Mathematics with Mechanics", "Projectile motion"],
  ["en", "Pure Mathematics with Mechanics", "Pure Mathematics with Mechanics", "Taylor series"],
  ["en", "Pure Mathematics with Statistics", "Pure Mathematics with Statistics", "Binomial distribution"],
  ["en", "Pure Mathematics with Statistics", "Pure Mathematics with Statistics", "Poisson distribution"],
  ["en", "Pure Mathematics with Statistics", "Pure Mathematics with Statistics", "Normal distribution"],
  ["en", "Pure Mathematics with Statistics", "Pure Mathematics with Statistics", "Statistical hypothesis testing"],
  ["en", "Pure Mathematics with Statistics", "Pure Mathematics with Statistics", "Pearson's chi-squared test"],
  ["en", "Pure Mathematics with Statistics", "Pure Mathematics with Statistics", "Linear regression"],
  ["en", "Further Mathematics", "Further Mathematics", "Group theory"],
  ["en", "Further Mathematics", "Further Mathematics", "Lagrange's theorem (group theory)"],
  ["en", "Further Mathematics", "Further Mathematics", "Eigenvalues and eigenvectors"],
  ["en", "Further Mathematics", "Further Mathematics", "Hyperbolic functions"],
  ["en", "Further Mathematics", "Further Mathematics", "Polar coordinate system"],

  // Geography & Geology
  ["en", "Geography", "Geography", "Plate tectonics"],
  ["en", "Geography", "Geography", "Weathering"],
  ["en", "Geography", "Geography", "Demographic transition"],
  ["en", "Geography", "Geography", "Water cycle"],
  ["en", "Geography", "Geography", "Central place theory"],
  ["en", "Geography", "Geography", "Geography of Cameroon"],
  ["en", "Geography", "Geography", "Soil horizon"],
  ["en", "Geology", "Geology", "Rock cycle"],
  ["en", "Geology", "Geology", "Mohs scale"],
  ["en", "Geology", "Geology", "Cameroon line"],
  ["en", "Geology", "Geology", "Mount Cameroon"],
  ["en", "Geology", "Geology", "Bowen's reaction series"],
  ["en", "Geology", "Geology", "Unconformity"],
  ["en", "Geology", "Geology", "Index fossil"],
  ["en", "Geology", "Geology", "Metamorphic facies"],

  // Computer Science & ICT
  ["en", "Computer Science", "Computer Science", "Two's complement"],
  ["en", "Computer Science", "Computer Science", "Logic gate"],
  ["en", "Computer Science", "Computer Science", "Instruction cycle"],
  ["en", "Computer Science", "Computer Science", "Binary search tree"],
  ["en", "Computer Science", "Computer Science", "Big O notation"],
  ["en", "Computer Science", "Computer Science", "Database normalization"],
  ["en", "Computer Science", "Computer Science", "Deadlock (computer science)"],
  ["en", "Computer Science", "Computer Science", "OSI model"],
  ["en", "Information and Communication Technology (ICT)", "Information and Communication Technology (ICT)", "Computer network"],
  ["en", "Information and Communication Technology (ICT)", "Information and Communication Technology (ICT)", "Firewall (computing)"],
  ["en", "Information and Communication Technology (ICT)", "Information and Communication Technology (ICT)", "Systems development life cycle"],
  ["en", "Information and Communication Technology (ICT)", "Information and Communication Technology (ICT)", "Management information system"],
  ["en", "Information and Communication Technology (ICT)", "Information and Communication Technology (ICT)", "Cryptography"],
  ["en", "Information and Communication Technology (ICT)", "Information and Communication Technology (ICT)", "Subnetwork"],

  // English Language & Literature in English
  ["en", "English Language", "English Language", "Syntax"],
  ["en", "English Language", "English Language", "Semantics"],
  ["en", "English Language", "English Language", "Pragmatics"],
  ["en", "English Language", "English Language", "Register (sociolinguistics)"],
  ["en", "English Language", "English Language", "Indirect speech"],
  ["en", "Literature in English", "Literature in English", "Metaphor"],
  ["en", "Literature in English", "Literature in English", "Irony"],
  ["en", "Literature in English", "Literature in English", "Tragic hero"],
  ["en", "Literature in English", "Literature in English", "Postcolonial literature"],
  ["en", "Literature in English", "Literature in English", "Chinua Achebe"],
  ["en", "Literature in English", "Literature in English", "Wole Soyinka"],
  ["en", "Literature in English", "Literature in English", "Mongo Beti"],

  // French & Special Bilingual Education French (FR Wikipedia!)
  ["fr", "French", "French", "Passé composé"],
  ["fr", "French", "French", "Imparfait de l'indicatif en français"],
  ["fr", "French", "French", "Subjonctif en français"],
  ["fr", "French", "French", "Discours rapporté"],
  ["fr", "French", "French", "Négritude"],
  ["fr", "French", "French", "Francophonie"],
  ["fr", "French", "French", "Dissertation"],
  ["fr", "French", "French", "Ferdinand Oyono"],
  ["fr", "French", "French", "Mongo Beti"],
  ["fr", "French", "French", "Léopold Sédar Senghor"],
  ["fr", "Special Bilingual Education French", "Special Bilingual Education French", "Commentaire composé"],
  ["fr", "Special Bilingual Education French", "Special Bilingual Education French", "Synthèse de documents"],
  ["fr", "Special Bilingual Education French", "Special Bilingual Education French", "Résumé de texte"],
  ["fr", "Special Bilingual Education French", "Special Bilingual Education French", "Registre de langue en français"],
  ["fr", "Special Bilingual Education French", "Special Bilingual Education French", "Traduction"],

  // History
  ["en", "History", "History", "History of Cameroon"],
  ["en", "History", "History", "Kamerun"],
  ["en", "History", "History", "Union of the Peoples of Cameroon"],
  ["en", "History", "History", "1961 British Cameroons referendum"],
  ["en", "History", "History", "Berlin Conference"],
  ["en", "History", "History", "Decolonisation of Africa"],
  ["en", "History", "History", "Congress of Vienna"],
  ["en", "History", "History", "Treaty of Versailles"],
  ["en", "History", "History", "Cold War"],
  ["en", "History", "History", "African Union"],

  // Citizenship Education
  ["en", "Citizenship Education", "Citizenship Education", "Separation of powers"],
  ["en", "Citizenship Education", "Citizenship Education", "Rule of law"],
  ["en", "Citizenship Education", "Citizenship Education", "Universal Declaration of Human Rights"],
  ["en", "Citizenship Education", "Citizenship Education", "Constitution of Cameroon"],
  ["en", "Citizenship Education", "Citizenship Education", "United Nations"],

  // Religious Studies
  ["en", "Religious Studies", "Religious Studies", "Five Pillars of Islam"],
  ["en", "Religious Studies", "Religious Studies", "Synoptic Gospels"],
  ["en", "Religious Studies", "Religious Studies", "Traditional African religions"],
  ["en", "Religious Studies", "Religious Studies", "Problem of evil"],
  ["en", "Religious Studies", "Religious Studies", "Hermeneutics"],

  // Logic
  ["en", "Logic", "Logic", "Syllogism"],
  ["en", "Logic", "Logic", "Square of opposition"],
  ["en", "Logic", "Logic", "Truth table"],
  ["en", "Logic", "Logic", "Informal fallacy"],
  ["en", "Logic", "Logic", "Propositional calculus"],

  // Philosophy
  ["en", "Philosophy", "Philosophy", "Rationalism"],
  ["en", "Philosophy", "Philosophy", "Empiricism"],
  ["en", "Philosophy", "Philosophy", "Categorical imperative"],
  ["en", "Philosophy", "Philosophy", "Utilitarianism"],
  ["en", "Philosophy", "Philosophy", "Social contract"],
  ["en", "Philosophy", "Philosophy", "African philosophy"],
  ["en", "Philosophy", "Philosophy", "Ubuntu philosophy"],
  ["en", "Philosophy", "Philosophy", "Kwasi Wiredu"],
  ["en", "Philosophy", "Philosophy", "Paulin J. Hountondji"],
];

const STREAM_BY_SUBJECT = {
  Accounting: "Commercial",
  Commerce: "Commercial",
  Economics: "Commercial",
  Biology: "Science",
  "Human Biology": "Science",
  "Food and Nutrition": "Science",
  "Food Science and Nutrition": "Science",
  Chemistry: "Science",
  Physics: "Science",
  Mathematics: "Science",
  "Additional Mathematics": "Science",
  "Pure Mathematics with Mechanics": "Science",
  "Pure Mathematics with Statistics": "Science",
  "Further Mathematics": "Science",
  "Computer Science": "Science",
  "Information and Communication Technology (ICT)": "Science",
  Geography: "Science",
  Geology: "Science",
  "English Language": "Arts",
  "Literature in English": "Arts",
  French: "Arts",
  "Special Bilingual Education French": "Arts",
  History: "Arts",
  "Citizenship Education": "Arts",
  "Religious Studies": "Arts",
  Logic: "Arts",
  Philosophy: "Arts",
};

async function runWithConcurrency(items, limit, worker) {
  const results = [];
  let idx = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (idx < items.length) {
      const current = idx++;
      results[current] = await worker(items[current], current);
    }
  });
  await Promise.all(runners);
  return results;
}

async function main() {
  await fs.mkdir(DATASETS_DIR, { recursive: true });

  const questions = [];
  const seenQuestions = new Set();
  const sources = {};

  const notes = [];
  const seenNotes = new Set();
  const notesSources = {};

  // Load any previously downloaded exam records so we strictly grow the corpus
  try {
    const existing = JSON.parse(await fs.readFile(EXAM_OUTPUT, "utf8"));
    for (const item of existing.questions || []) {
      const q = cleanStr(item.question_text);
      const subj = cleanStr(item.subject);
      if (!q || !subj) continue;
      const key = `${subj.toLowerCase()}::${q.toLowerCase()}`;
      if (seenQuestions.has(key)) continue;
      seenQuestions.add(key);
      questions.push(item);
    }
    Object.assign(sources, existing.sources || {});
    console.log(`Loaded ${questions.length} existing exam records.`);
  } catch {
    console.log("Starting fresh exam dataset corpus.");
  }

  const addQuestion = (rec) => {
    const q = cleanStr(rec.question_text);
    const opts = (rec.options || []).map(cleanStr).filter(Boolean);
    const ans = cleanStr(rec.answer);
    const subj = cleanStr(rec.subject);
    if (!subj || q.length < 12 || opts.length < 2 || !opts.includes(ans)) return false;

    const key = `${subj.toLowerCase()}::${q.toLowerCase()}`;
    if (seenQuestions.has(key)) return false;
    seenQuestions.add(key);

    // Ensure at most 4 options always containing the exact answer
    const distractors = opts.filter((o) => o !== ans).slice(0, 3);
    const finalOpts = [ans, ...distractors];
    if (finalOpts.length < 2) return false;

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
      source: rec.source || "open-dataset",
    });
    return true;
  };

  const addNotePassage = ({ subject, topic, title, content, source }) => {
    const cleanTitle = cleanStr(title);
    const cleanContent = cleanStr(content);
    const subj = cleanStr(subject);
    if (!subj || cleanContent.length < 60) return false;

    const key = `${subj.toLowerCase()}::${cleanTitle.toLowerCase()}::${cleanContent.slice(0, 100).toLowerCase()}`;
    if (seenNotes.has(key)) return false;
    seenNotes.add(key);

    notes.push({
      id: hashId("note", key),
      subject: subj,
      stream: STREAM_BY_SUBJECT[subj] || "Science",
      topic: cleanStr(topic) || cleanTitle || subj,
      title: cleanTitle || topic || subj,
      content: cleanContent.slice(0, 1200),
      source: source || "study-notes",
    });
    notesSources[source] = (notesSources[source] || 0) + 1;
    return true;
  };

  /* ── A. Expanded MMLU (45 academic configs) ── */
  console.log("\n[1/9] Fetching expanded cais/mmlu configs...");
  await runWithConcurrency(MMLU_CONFIGS, 3, async ([config, subject, stream, level, limit]) => {
    const sourceKey = `cais/mmlu:${config}`;
    if ((sources[sourceKey] || 0) >= Math.min(limit, 80)) {
      return;
    }
    const rows = await fetchHfRows("cais/mmlu", config, "test", limit);
    let added = 0;
    const topicLabel = config
      .replace(/^high_school_|^college_|^professional_/, "")
      .replace(/_/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());

    for (const row of rows) {
      const choices = row.choices || [];
      const ansIdx = row.answer;
      if (!Array.isArray(choices) || typeof ansIdx !== "number" || ansIdx < 0 || ansIdx >= choices.length) {
        continue;
      }
      if (
        addQuestion({
          subject,
          stream,
          level,
          topic: topicLabel,
          question_text: row.question,
          options: choices,
          answer: choices[ansIdx],
          explanation: "",
          source: sourceKey,
        })
      ) {
        added++;
      }
    }
    sources[sourceKey] = (sources[sourceKey] || 0) + added;
    console.log(`  ${sourceKey} -> ${subject}: +${added} (fetched ${rows.length})`);
  });

  /* ── B. TIGER-Lab/MMLU-Pro (advanced reasoning, 2,500 rows) ── */
  console.log("\n[2/9] Fetching TIGER-Lab/MMLU-Pro...");
  {
    const rows = await fetchHfRows("TIGER-Lab/MMLU-Pro", "default", "test", 2500);
    let added = 0;
    for (const row of rows) {
      const cat = String(row.category || "").toLowerCase();
      const mapped = MMLU_PRO_CATEGORY_MAP[cat];
      if (!mapped) continue;
      const [subject, stream, level] = mapped;
      const options = row.options || [];
      const ansIdx = typeof row.answer_index === "number" ? row.answer_index : -1;
      if (ansIdx < 0 || ansIdx >= options.length) continue;
      const correct = cleanStr(options[ansIdx]);
      const expl = cleanStr(row.cot_content || "");
      if (
        addQuestion({
          subject,
          stream,
          level,
          topic: cleanStr(row.src || cat).replace(/_/g, " "),
          question_text: row.question,
          options,
          answer: correct,
          explanation: expl.replace(/^A:\s*Let's think step by step\.\s*/i, ""),
          source: "TIGER-Lab/MMLU-Pro",
        })
      ) {
        added++;
      }
    }
    sources["TIGER-Lab/MMLU-Pro"] = (sources["TIGER-Lab/MMLU-Pro"] || 0) + added;
    console.log(`  TIGER-Lab/MMLU-Pro: +${added} questions`);
  }

  /* ── C. Full allenai/sciq (train + validation + test) WITH textbook support paragraphs ── */
  console.log("\n[3/9] Fetching allenai/sciq (train + validation + test) with explanations...");
  {
    const sciqTrain = await fetchHfRows("allenai/sciq", "default", "train", 3500);
    const sciqVal = await fetchHfRows("allenai/sciq", "default", "validation", 1000);
    const sciqTest = await fetchHfRows("allenai/sciq", "default", "test", 1000);
    const allSciq = [...sciqTrain, ...sciqVal, ...sciqTest];
    let added = 0;
    let notesAdded = 0;
    for (const row of allSciq) {
      const correct = cleanStr(row.correct_answer);
      const distractors = [row.distractor1, row.distractor2, row.distractor3].map(cleanStr).filter((d) => d && d !== correct);
      const q = cleanStr(row.question);
      const support = cleanStr(row.support);
      const subject = inferScienceSubject(`${q} ${support}`);
      if (
        addQuestion({
          subject,
          stream: "Science",
          level: "O-Level",
          topic: subject,
          question_text: q,
          options: [correct, ...distractors],
          answer: correct,
          explanation: support,
          source: "allenai/sciq",
        })
      ) {
        added++;
      }
      if (support.length >= 110 && notesAdded < 1800) {
        if (
          addNotePassage({
            subject,
            topic: correct,
            title: `${subject}: ${correct}`,
            content: support,
            source: "allenai/sciq-support",
          })
        ) {
          notesAdded++;
        }
      }
    }
    sources["allenai/sciq"] = (sources["allenai/sciq"] || 0) + added;
    console.log(`  allenai/sciq: +${added} questions, +${notesAdded} textbook support notes`);
  }

  /* ── D. allenai/ai2_arc (ARC-Challenge + ARC-Easy) ── */
  console.log("\n[4/9] Fetching allenai/ai2_arc (Challenge + Easy)...");
  {
    const arcChallenge = await fetchHfRows("allenai/ai2_arc", "ARC-Challenge", "train", 1100);
    const arcEasy = await fetchHfRows("allenai/ai2_arc", "ARC-Easy", "train", 1200);
    let added = 0;
    for (const row of [...arcChallenge, ...arcEasy]) {
      const q = cleanStr(row.question);
      const labels = row.choices?.label || [];
      const texts = row.choices?.text || [];
      const ansKey = cleanStr(row.answerKey);
      const ansIdx = labels.indexOf(ansKey);
      if (ansIdx < 0 || ansIdx >= texts.length) continue;
      const subject = inferScienceSubject(`${q} ${texts[ansIdx]}`);
      if (
        addQuestion({
          subject,
          stream: "Science",
          level: "O-Level",
          topic: subject,
          question_text: q,
          options: texts,
          answer: texts[ansIdx],
          explanation: "",
          source: "allenai/ai2_arc",
        })
      ) {
        added++;
      }
    }
    sources["allenai/ai2_arc"] = (sources["allenai/ai2_arc"] || 0) + added;
    console.log(`  allenai/ai2_arc: +${added} questions`);
  }

  /* ── E. allenai/openbookqa (additional config with fact1 scientific facts!) ── */
  console.log("\n[5/9] Fetching allenai/openbookqa (with scientific facts)...");
  {
    const obTrain = await fetchHfRows("allenai/openbookqa", "additional", "train", 1200);
    const obTest = await fetchHfRows("allenai/openbookqa", "additional", "test", 500);
    let added = 0;
    let factsAdded = 0;
    for (const row of [...obTrain, ...obTest]) {
      const q = cleanStr(row.question_stem);
      const labels = row.choices?.label || [];
      const texts = row.choices?.text || [];
      const ansKey = cleanStr(row.answerKey);
      const ansIdx = labels.indexOf(ansKey);
      const fact = cleanStr(row.fact1);
      if (ansIdx < 0 || ansIdx >= texts.length) continue;
      const subject = inferScienceSubject(`${q} ${fact} ${texts[ansIdx]}`);
      if (
        addQuestion({
          subject,
          stream: "Science",
          level: "O-Level",
          topic: subject,
          question_text: q,
          options: texts,
          answer: texts[ansIdx],
          explanation: fact,
          source: "allenai/openbookqa",
        })
      ) {
        added++;
      }
      if (fact.length >= 60 && factsAdded < 600) {
        if (
          addNotePassage({
            subject,
            topic: subject,
            title: `${subject} Fact: ${texts[ansIdx]}`,
            content: `${fact}. Applied context: ${q} — ${texts[ansIdx]}.`,
            source: "allenai/openbookqa-fact",
          })
        ) {
          factsAdded++;
        }
      }
    }
    sources["allenai/openbookqa"] = (sources["allenai/openbookqa"] || 0) + added;
    console.log(`  allenai/openbookqa: +${added} questions, +${factsAdded} science fact notes`);
  }

  /* ── F. derek-thomas/ScienceQA (with full lectures & solutions!) ── */
  console.log("\n[6/9] Fetching derek-thomas/ScienceQA (lectures + solutions)...");
  {
    const sqaRows = await fetchHfRows("derek-thomas/ScienceQA", "default", "train", 2500);
    let added = 0;
    let lecturesAdded = 0;
    const subjMap = {
      "natural science": null,
      "social science": "Geography",
      "language science": "English Language",
    };
    for (const row of sqaRows) {
      if (row.image) continue; // text-only questions
      const q = cleanStr(row.question);
      const choices = row.choices || [];
      const ansIdx = row.answer;
      const lecture = cleanStr(row.lecture);
      const solution = cleanStr(row.solution);
      const topic = cleanStr(row.topic || row.category || "");
      const rawSubj = String(row.subject || "").toLowerCase();
      let subject = subjMap[rawSubj];
      if (!subject) {
        if (/history|civics|economics|government/.test(topic.toLowerCase())) {
          subject = topic.toLowerCase().includes("econ")
            ? "Economics"
            : topic.toLowerCase().includes("civics") || topic.toLowerCase().includes("government")
              ? "Citizenship Education"
              : "History";
        } else {
          subject = inferScienceSubject(`${q} ${topic} ${lecture}`);
        }
      }
      if (Array.isArray(choices) && typeof ansIdx === "number" && ansIdx >= 0 && ansIdx < choices.length) {
        const explanation = [solution, lecture].filter(Boolean).join(" ").slice(0, 600);
        if (
          addQuestion({
            subject,
            stream: STREAM_BY_SUBJECT[subject] || "Science",
            level: "O-Level",
            topic: topic || subject,
            question_text: q,
            options: choices,
            answer: choices[ansIdx],
            explanation,
            source: "derek-thomas/ScienceQA",
          })
        ) {
          added++;
        }
      }
      if (lecture.length >= 100 && lecturesAdded < 1000) {
        if (
          addNotePassage({
            subject,
            topic: topic || subject,
            title: `${subject}: ${topic || cleanStr(row.skill || "Key Concept")}`,
            content: solution ? `${lecture} Example: ${solution}` : lecture,
            source: "derek-thomas/ScienceQA-lecture",
          })
        ) {
          lecturesAdded++;
        }
      }
    }
    sources["derek-thomas/ScienceQA"] = (sources["derek-thomas/ScienceQA"] || 0) + added;
    console.log(`  derek-thomas/ScienceQA: +${added} questions, +${lecturesAdded} textbook lectures`);
  }

  /* ── G. ehovy/race (English Language) + openai/MMMLU FR_FR (French & SBE French) ── */
  console.log("\n[7/9] Fetching ehovy/race (English) & openai/MMMLU FR_FR (French)...");
  {
    const raceRows = [
      ...(await fetchHfRows("ehovy/race", "high", "train", 600)),
      ...(await fetchHfRows("ehovy/race", "middle", "test", 300)),
    ];
    let raceAdded = 0;
    const letterMap = { A: 0, B: 1, C: 2, D: 3 };
    for (const row of raceRows) {
      const qRaw = cleanStr(row.question);
      const article = cleanStr(row.article);
      const opts = row.options || [];
      const ansIdx = letterMap[cleanStr(row.answer).toUpperCase()];
      if (ansIdx === undefined || opts.length < 4) continue;
      const excerpt = article.length > 320 ? `${article.slice(0, 320)}...` : article;
      const fullQ = excerpt ? `Passage excerpt: "${excerpt}" — ${qRaw}` : qRaw;
      if (
        addQuestion({
          subject: "English Language",
          stream: "Arts",
          level: "O-Level",
          topic: "Comprehension and Directed Reading",
          question_text: fullQ,
          options: opts,
          answer: opts[ansIdx],
          explanation: "Base the answer directly on explicit evidence, tone, and logical inference in the passage.",
          source: "ehovy/race",
        })
      ) {
        raceAdded++;
      }
    }
    sources["ehovy/race"] = (sources["ehovy/race"] || 0) + raceAdded;

    const frRows = await fetchHfRows("openai/MMMLU", "FR_FR", "test", 1200);
    let frAdded = 0;
    let sbeAdded = 0;
    for (let i = 0; i < frRows.length; i++) {
      const row = frRows[i];
      const opts = [row.A, row.B, row.C, row.D].map(cleanStr).filter(Boolean);
      const ansIdx = letterMap[cleanStr(row.Answer).toUpperCase()];
      if (ansIdx === undefined || opts.length < 4) continue;
      const isSbe = i % 3 === 0;
      const subject = isSbe ? "Special Bilingual Education French" : "French";
      if (
        addQuestion({
          subject,
          stream: "Arts",
          level: isSbe ? "A-Level" : "O-Level",
          topic: cleanStr(row.Subject || "Compréhension et Culture Générale").replace(/_/g, " "),
          question_text: row.Question,
          options: opts,
          answer: opts[ansIdx],
          explanation: "",
          source: "openai/MMMLU:FR_FR",
        })
      ) {
        if (isSbe) sbeAdded++;
        else frAdded++;
      }
    }
    sources["openai/MMMLU:FR_FR"] = (sources["openai/MMMLU:FR_FR"] || 0) + frAdded + sbeAdded;
    console.log(`  ehovy/race: +${raceAdded} English | openai/MMMLU FR_FR: +${frAdded} French, +${sbeAdded} SBE French`);
  }

  /* ── H. openlifescienceai/medmcqa (Human Biology/Nutrition) + openai/gsm8k (Worked Math Solutions) ── */
  console.log("\n[8/9] Fetching medmcqa (Human Biology/Nutrition) & gsm8k (Worked Math)...");
  {
    const medRows = await fetchHfRows("openlifescienceai/medmcqa", "default", "validation", 900);
    let medAdded = 0;
    let medNotes = 0;
    for (const row of medRows) {
      const opts = [row.opa, row.opb, row.opc, row.opd].map(cleanStr);
      const cop = typeof row.cop === "number" ? row.cop : -1;
      if (cop < 0 || cop >= opts.length || opts.some((o) => !o)) continue;
      const rawSubj = String(row.subject_name || "").toLowerCase();
      const subject =
        rawSubj.includes("biochem") || rawSubj.includes("nutrition")
          ? "Food Science and Nutrition"
          : "Human Biology";
      const exp = cleanStr(row.exp);
      if (
        addQuestion({
          subject,
          stream: "Science",
          level: "A-Level",
          topic: cleanStr(row.topic_name || row.subject_name || subject),
          question_text: row.question,
          options: opts,
          answer: opts[cop],
          explanation: exp,
          source: "openlifescienceai/medmcqa",
        })
      ) {
        medAdded++;
      }
      if (exp.length >= 110 && medNotes < 450) {
        if (
          addNotePassage({
            subject,
            topic: cleanStr(row.topic_name || subject),
            title: `${subject}: ${cleanStr(row.topic_name || opts[cop])}`,
            content: `${opts[cop]} — ${exp}`,
            source: "openlifescienceai/medmcqa-exp",
          })
        ) {
          medNotes++;
        }
      }
    }
    sources["openlifescienceai/medmcqa"] = (sources["openlifescienceai/medmcqa"] || 0) + medAdded;

    const gsmRows = await fetchHfRows("openai/gsm8k", "main", "test", 700);
    let gsmNotes = 0;
    for (const row of gsmRows) {
      const q = cleanStr(row.question);
      const a = cleanStr(row.answer).replace(/<<[^>]+>>/g, "");
      if (q.length > 20 && a.length > 30) {
        if (
          addNotePassage({
            subject: "Mathematics",
            topic: "Problem Solving & Worked Solutions",
            title: `Worked Math Problem: ${q.slice(0, 72)}`,
            content: `Problem: ${q} Worked Solution: ${a}`,
            source: "openai/gsm8k",
          })
        ) {
          gsmNotes++;
        }
      }
    }
    console.log(`  medmcqa: +${medAdded} questions, +${medNotes} biology/nutrition notes | gsm8k: +${gsmNotes} worked math notes`);
  }

  /* ── I. Wikipedia Academic Summaries (EN + FR) across ALL 27 GCE Subjects ── */
  console.log(`\n[9/9] Fetching ${WIKIPEDIA_TOPICS.length} Wikipedia academic study-note summaries (EN + FR)...`);
  let wikiAdded = 0;
  await runWithConcurrency(WIKIPEDIA_TOPICS, 6, async ([lang, subject, topic, pageTitle]) => {
    const encoded = encodeURIComponent(pageTitle.replace(/ /g, "_"));
    const url = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encoded}`;
    const data = await fetchJson(url, { retries: 3, timeoutMs: 15000 });
    if (!data || !data.extract || data.type === "disambiguation") return;
    const extract = cleanStr(data.extract);
    if (extract.length < 80) return;
    if (
      addNotePassage({
        subject,
        topic: cleanStr(data.title || pageTitle),
        title: cleanStr(data.title || pageTitle),
        content: extract,
        source: `wikipedia:${lang}`,
      })
    ) {
      wikiAdded++;
    }
  });
  console.log(`  Wikipedia (EN + FR): +${wikiAdded} academic encyclopedia notes`);

  /* ── Summarize and Persist ── */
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

  const examBundle = {
    schema_version: 3,
    updated_at: new Date().toISOString(),
    total_questions: questions.length,
    per_stream: Object.fromEntries(Object.entries(perStream).sort()),
    per_subject: Object.fromEntries(Object.entries(perSubject).sort()),
    sources,
    questions,
  };

  const notesBundle = {
    schema_version: 3,
    updated_at: new Date().toISOString(),
    total_notes: notes.length,
    per_subject: Object.fromEntries(Object.entries(notesPerSubject).sort()),
    sources: notesSources,
    notes,
  };

  await fs.writeFile(EXAM_OUTPUT, JSON.stringify(examBundle, null, 2), "utf8");
  await fs.writeFile(NOTES_OUTPUT, JSON.stringify(notesBundle, null, 2), "utf8");

  console.log("\n=== HARVEST COMPLETE ===");
  console.log(
    JSON.stringify(
      {
        exam_file: EXAM_OUTPUT,
        total_questions: questions.length,
        exam_subjects: Object.keys(perSubject).length,
        per_stream: examBundle.per_stream,
        notes_file: NOTES_OUTPUT,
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
  console.error("Dataset harvest failed:", err);
  process.exit(1);
});
