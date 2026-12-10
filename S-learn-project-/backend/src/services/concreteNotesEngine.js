// Concrete, textbook-grade Cameroon GCE Study Notes & Question Explanation Engine.
// Backed by the modular GCE Notes Library (all O-Level & A-Level syllabus topics)
// with visual diagrams, comparison tables, worked examples, and zero meta-text.
import { ALL_NOTES } from "./notesLibrary/index.js";

const normalize = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/[–—]/g, "-")
    .replace(/\s*&\s*/g, " and ")
    .replace(/\s+/g, " ")
    .trim();

export const matchCuratedTopic = (topicTitle, concepts = []) => {
  const normTitle = normalize(topicTitle);
  const conceptList = Array.isArray(concepts) ? concepts.map(normalize).filter(Boolean) : [];
  const haystack = `${normTitle} ${conceptList.join(" ")}`.trim();

  if (!haystack) return null;

  // 1. Exact title match (case-insensitive, dash/ampersand normalized)
  for (const entry of ALL_NOTES) {
    const titles = Array.isArray(entry.titles) ? entry.titles : [];
    for (const title of titles) {
      if (normalize(title) === normTitle && normTitle.length > 0) {
        return entry;
      }
    }
  }

  // 2. Title containment match (handles partial syllabus titles or custom queries)
  if (normTitle.length >= 4) {
    for (const entry of ALL_NOTES) {
      const titles = Array.isArray(entry.titles) ? entry.titles : [];
      for (const title of titles) {
        const nt = normalize(title);
        if (nt.includes(normTitle) || normTitle.includes(nt)) {
          return entry;
        }
      }
    }
  }

  // 3. Keyword scoring fallback for custom topics
  let bestEntry = null;
  let bestScore = 0;

  for (const entry of ALL_NOTES) {
    const keywords = Array.isArray(entry.keywords) ? entry.keywords : [];
    let score = 0;
    for (const kw of keywords) {
      const nkw = normalize(kw);
      if (!nkw) continue;
      if (normTitle.includes(nkw)) {
        score += 3;
      } else if (haystack.includes(nkw)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  return bestScore >= 2 ? bestEntry : null;
};

/**
 * Builds concrete, factual, textbook-grade study notes directly from the curated
 * Cameroon GCE Notes Library and/or real ML-retrieved exam items.
 */
export const buildConcreteFallbackNotes = ({
  level = "O-Level",
  subject = "General",
  moduleTitle = "",
  topicTitle = "",
  concepts = [],
  objectives = [],
  mlRelatedQuestions = [],
  mlRelatedNotes = [],
  mlKeywords = [],
}) => {
  const curated = matchCuratedTopic(topicTitle, concepts);
  if (curated) {
    return {
      source: "concrete-syllabus-engine",
      generatedAt: new Date().toISOString(),
      level,
      subject,
      moduleTitle,
      topicTitle,
      readingTimeMinutes: Math.max(5, (curated.sections?.length || 4) * 2 + 1),
      overview: curated.overview,
      keyDefinitions: curated.keyDefinitions || [],
      sections: curated.sections || [],
      comparisonTable: curated.comparisonTable || null,
      diagram: curated.diagram || null,
      examTips: curated.examTips || [],
      quickCheck: curated.quickCheck || [],
      mlKeywords,
      mlRelatedQuestions,
    };
  }

  // Synthesize rich factual notes from the trained ML knowledge bank (Wikipedia + ScienceQA + SciQ + GCE Library) & exam corpus.
  const cleanConcepts = (Array.isArray(concepts) ? concepts : []).filter(Boolean);
  const cleanObjectives = (Array.isArray(objectives) ? objectives : []).filter(Boolean);
  const items = Array.isArray(mlRelatedQuestions) ? mlRelatedQuestions : [];
  const notePassages = Array.isArray(mlRelatedNotes) ? mlRelatedNotes : [];

  const factualPoints = [
    ...notePassages.map((n) => String(n.content || "").trim()),
    ...items.map((item) => {
      const support = String(item.explanation || "").trim();
      if (support.length > 35) return support;
      return `${item.question_text} — Key result: ${item.answer}.`;
    }),
  ].filter(Boolean);

  const overview =
    factualPoints[0] ||
    `${topicTitle} is a foundational unit in ${level} ${subject}${moduleTitle ? ` (${moduleTitle})` : ""}, covering ${cleanConcepts.length ? cleanConcepts.join(", ") : `core principles and applications of ${topicTitle}`
    }.`;

  const keyDefinitions = [];
  if (notePassages.length > 0) {
    notePassages.slice(0, 4).forEach((passage) => {
      const sentences = String(passage.content || "").split(/(?<=[.!?])\s+/).filter(Boolean);
      keyDefinitions.push({
        term: String(passage.title || passage.topic || topicTitle).slice(0, 56),
        definition: sentences.slice(0, 2).join(" ") || passage.content.slice(0, 240),
      });
    });
  }
  if (keyDefinitions.length < 4 && items.length > 0) {
    items.slice(0, 4 - keyDefinitions.length).forEach((item, idx) => {
      const term =
        cleanConcepts[idx]
          ? cleanConcepts[idx].charAt(0).toUpperCase() + cleanConcepts[idx].slice(1)
          : String(item.answer || item.topic || `Concept ${idx + 1}`).slice(0, 48);
      const defText = item.explanation
        ? item.explanation
        : `Answer to "${item.question_text}": ${item.answer}.`;
      keyDefinitions.push({ term, definition: defText });
    });
  }
  if (keyDefinitions.length === 0) {
    (cleanConcepts.length ? cleanConcepts : [topicTitle]).forEach((concept) => {
      keyDefinitions.push({
        term: concept.charAt(0).toUpperCase() + concept.slice(1),
        definition: `Core ${level} ${subject} concept within ${topicTitle}, essential for understanding ${moduleTitle || subject} relationships and problem-solving.`,
      });
    });
  }

  const sections = [];
  if (notePassages.length > 0) {
    notePassages.slice(0, 4).forEach((passage, idx) => {
      const heading = cleanObjectives[idx]
        ? `${idx + 1}. ${cleanObjectives[idx]}`
        : `${idx + 1}. ${passage.title || passage.topic || topicTitle}`;
      const matchedItem = items[idx];
      const sentences = String(passage.content || "").split(/(?<=[.!?])\s+/).filter(Boolean);
      const bulletPoints = sentences.slice(1, 4).map((s) => s.trim()).filter((s) => s.length > 15);
      sections.push({
        heading,
        content: passage.content,
        bulletPoints: bulletPoints.length
          ? bulletPoints
          : [`Key domain area: ${passage.topic || topicTitle} (${passage.subject || subject}).`],
        workedExample: matchedItem
          ? `Applied Example:\nQuestion: ${matchedItem.question_text}\nSolution: ${matchedItem.answer}.${
              matchedItem.explanation ? `\nReasoning: ${matchedItem.explanation}` : ""
            }`
          : "",
      });
    });
  } else if (items.length > 0) {
    items.slice(0, 3).forEach((item, idx) => {
      const heading = cleanObjectives[idx]
        ? `${idx + 1}. ${cleanObjectives[idx]}`
        : `${idx + 1}. Core Principle: ${item.topic || topicTitle}`;
      const body = item.explanation
        ? item.explanation
        : `In ${level} ${subject}, ${item.question_text} The established answer is ${item.answer}.`;
      const otherOptions = (item.options || []).filter((o) => o !== item.answer);
      sections.push({
        heading,
        content: body,
        bulletPoints: [
          `Established fact / result: ${item.answer}.`,
          ...(otherOptions.length
            ? [`Distinguished from incorrect alternatives such as: ${otherOptions.slice(0, 2).join("; ")}.`]
            : []),
        ],
        workedExample: `Applied Example:\nQuestion: ${item.question_text}\nSolution: ${item.answer}.${item.explanation ? `\nReasoning: ${item.explanation}` : ""
          }`,
      });
    });
  } else {
    (cleanObjectives.length ? cleanObjectives : [`Core Principles of ${topicTitle}`]).forEach(
      (obj, idx) => {
        sections.push({
          heading: `${idx + 1}. ${obj}`,
          content: `${obj} forms a key pillar of ${topicTitle} in ${level} ${subject}. Accurate analysis relies on defining the relevant quantities, applying the governing law or classification rule, and demonstrating each intermediate step clearly.`,
          bulletPoints: cleanConcepts.slice(idx, idx + 3).map((c) => `Key term: ${c}`),
          workedExample: "",
        });
      },
    );
  }

  return {
    source: "ml-grounded-notes",
    generatedAt: new Date().toISOString(),
    level,
    subject,
    moduleTitle,
    topicTitle,
    readingTimeMinutes: Math.max(4, sections.length * 2),
    overview,
    keyDefinitions,
    sections,
    comparisonTable: null,
    diagram: null,
    examTips: [
      `State exact ${subject} definitions, units, and formulas before substituting values.`,
      `Show all intermediate steps clearly so partial credit is awarded even if an arithmetic slip occurs.`,
    ],
    quickCheck: items.slice(0, 3).map((q) => ({
      question: q.question_text,
      answer: q.explanation ? `${q.answer} — ${q.explanation}` : String(q.answer),
    })),
    mlKeywords,
    mlRelatedQuestions,
  };
};

/**
 * Generates a direct, concrete explanation for an MCQ without any meta-instructions.
 */
export const buildDirectQuestionExplanation = ({ question_text, answer, options = [], subject = "" }) => {
  const distractors = (Array.isArray(options) ? options : []).filter((o) => o && o !== answer);
  const distractorNote = distractors.length
    ? ` Unlike ${distractors.slice(0, 2).map((d) => `"${d}"`).join(" or ")}, "${answer}" directly satisfies the condition stated in the question.`
    : "";
  return `The correct answer is "${answer}". Within ${subject || "this subject"}, "${answer}" accurately addresses: ${question_text}${distractorNote}`;
};
