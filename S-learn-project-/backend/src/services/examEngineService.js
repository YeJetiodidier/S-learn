// Unified Trained-ML + AI + structured fallback engine for S-Learn Exam Modes & Learning Notes.
import { randomUUID } from "crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { generateExam } from "./examService.js";
import {
  generateWithLocalML,
  assistWithLocalML,
  solveQuestionWithML,
  getOfficialGceCode,
} from "./mlExamService.js";
import {
  buildConcreteFallbackNotes,
  buildDirectQuestionExplanation,
  matchCuratedTopic,
} from "./concreteNotesEngine.js";
import {
  extractTextFromPdfBuffer,
  parseQuestionsFromPaperText,
} from "../utils/pdfTextExtractor.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DOCUMENTS_DIR = path.resolve(
  process.env.DOCUMENTS_DIR || path.resolve(__dirname, "../../../../documents"),
);

const parseJsonSafe = (raw) => {
  if (!raw) return null;
  let cleaned = String(raw).trim();
  cleaned = cleaned.replace(/^```(?:json)?/i, "").replace(/```$/i, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const startObj = cleaned.indexOf("{");
    const endObj = cleaned.lastIndexOf("}");
    if (startObj !== -1 && endObj > startObj) {
      try {
        return JSON.parse(cleaned.slice(startObj, endObj + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
};

const callLLMJson = async ({ systemPrompt, userPrompt, imageDataUrl = null, maxTokens = 2800 }) => {
  const openAiKey = process.env.OPENAI_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY;

  if (openAiKey) {
    const userContent = imageDataUrl
      ? [
          { type: "text", text: userPrompt },
          { type: "image_url", image_url: { url: imageDataUrl } },
        ]
      : userPrompt;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openAiKey}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        response_format: { type: "json_object" },
        max_tokens: maxTokens,
        temperature: 0.5,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userContent },
        ],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`OpenAI request failed (${response.status}): ${errText}`);
    }

    const data = await response.json();
    const raw = data?.choices?.[0]?.message?.content || "";
    return parseJsonSafe(raw);
  }

  if (geminiKey) {
    const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
    const parts = [{ text: `${systemPrompt}\n\n${userPrompt}` }];
    if (imageDataUrl && imageDataUrl.includes(",")) {
      const [meta, base64] = imageDataUrl.split(",");
      const mimeMatch = meta.match(/data:([^;]+);base64/);
      parts.push({
        inline_data: {
          mime_type: mimeMatch ? mimeMatch[1] : "image/jpeg",
          data: base64,
        },
      });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts }],
          generationConfig: { responseMimeType: "application/json" },
        }),
      },
    );

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Gemini request failed (${response.status}): ${errText}`);
    }

    const data = await response.json();
    const raw = data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join("\n") || "";
    return parseJsonSafe(raw);
  }

  return null;
};

const loadBufferFromPaperLink = async (paperLink) => {
  const raw = String(paperLink || "").trim();
  if (!raw) return null;
  try {
    const docMatch = raw.match(/\/documents\/(.+?)(?:\?.*)?$/i);
    if (docMatch) {
      const relPath = decodeURIComponent(docMatch[1]).replace(/^[/\\]+/, "");
      const absPath = path.resolve(DOCUMENTS_DIR, relPath);
      if (absPath.startsWith(DOCUMENTS_DIR)) {
        return await fs.readFile(absPath);
      }
    }
    if (/^https?:\/\//i.test(raw)) {
      const res = await fetch(raw);
      if (res.ok) {
        return Buffer.from(await res.arrayBuffer());
      }
    }
  } catch (err) {
    console.warn("Could not read saved paper for model answers:", err.message);
  }
  return null;
};

const enrichQuestionExplanations = async (questions, { level = "O-Level", subject = "" } = {}) => {
  if (!Array.isArray(questions) || !questions.length) return [];
  const missing = questions.filter((q) => !String(q.explanation || "").trim());

  if (missing.length > 0 && (process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY)) {
    try {
      const payload = missing.slice(0, 20).map((q) => ({
        id: q.id,
        question: q.question_text,
        correctAnswer: q.answer,
        options: q.options || [],
      }));
      const ai = await callLLMJson({
        systemPrompt:
          "You are an expert Cameroon GCE teacher. For each multiple-choice question, write a clear, concrete 2-3 sentence explanation explaining WHY the correct answer is right (showing the formula, calculation, definition, or reasoning). Never mention 'the student', never say 'review the syllabus', and never say 'go verify'. Return strictly valid JSON.",
        userPrompt: `Provide concrete explanations for these ${level} ${subject} questions:\n${JSON.stringify(payload)}\n\nReturn JSON: { "explanations": [{ "id": "...", "explanation": "..." }] }`,
        maxTokens: 2400,
      });
      if (ai && Array.isArray(ai.explanations)) {
        const expMap = new Map(
          ai.explanations
            .filter((e) => e && e.id && e.explanation)
            .map((e) => [String(e.id), String(e.explanation).trim()]),
        );
        questions = questions.map((q) =>
          q.explanation?.trim()
            ? q
            : { ...q, explanation: expMap.get(String(q.id)) || "" },
        );
      }
    } catch (err) {
      console.warn("Question explanation enrichment skipped:", err.message);
    }
  }

  return questions.map((q) => ({
    ...q,
    explanation:
      String(q.explanation || "").trim() ||
      buildDirectQuestionExplanation({
        question_text: q.question_text,
        answer: q.answer,
        options: q.options,
        subject,
      }),
  }));
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 1. GET MODEL ANSWERS
 * ─────────────────────────────────────────────────────────────────────────── */
export const generateModelAnswers = async ({
  level = "O-Level",
  subject = "General",
  paperTitle = "",
  questionsText = "",
  paperLink = "",
  file = null,
}) => {
  let extractedText = String(questionsText || "").trim();
  let imageDataUrl = null;
  let uploadedName = file?.originalname || "";

  let pdfBuffer = null;
  if (file?.buffer) {
    const mime = String(file.mimetype || "").toLowerCase();
    if (mime.startsWith("image/")) {
      imageDataUrl = `data:${mime};base64,${file.buffer.toString("base64")}`;
    } else if (mime.includes("text") || uploadedName.toLowerCase().endsWith(".txt")) {
      const textContent = file.buffer.toString("utf8").trim();
      extractedText = [extractedText, textContent].filter(Boolean).join("\n\n").slice(0, 18000);
    } else if (mime.includes("pdf") || uploadedName.toLowerCase().endsWith(".pdf")) {
      pdfBuffer = file.buffer;
    }
  } else if (paperLink && !extractedText) {
    pdfBuffer = await loadBufferFromPaperLink(paperLink);
  }

  if (pdfBuffer) {
    const pdfText = await extractTextFromPdfBuffer(pdfBuffer);
    if (pdfText) {
      extractedText = [extractedText, pdfText].filter(Boolean).join("\n\n").slice(0, 18000);
    }
  }

  // Stage every individual question from the uploaded paper or pasted text
  const stagedQuestions = parseQuestionsFromPaperText(extractedText, { maxQuestions: 15 });

  const systemPrompt =
    "You are a senior Cameroon GCE Chief Examiner. Stage every single question from the paper and produce concrete, real, exam-standard answers with exact facts, formulas, calculations, definitions, and marking scheme points. Never output generic advice or refer to 'the student'. Return strictly valid JSON.";

  const stagedPromptBlock = stagedQuestions.length
    ? stagedQuestions
        .map((q) => `Q${q.questionNumber} [${q.marks} marks]: ${q.question}`)
        .join("\n\n")
    : extractedText;

  const userPrompt = `
Generate real, complete exam-standard model answers for every question below:
- Level: ${level}
- Subject: ${subject}
- Paper Title: ${paperTitle || uploadedName || `${level} ${subject} Paper`}
- Staged Questions / Paper Content:
${stagedPromptBlock || (imageDataUrl ? "Extract and stage EVERY individual question shown in the attached exam paper image, then give the exact real answer for each one." : `Stage 4 representative ${level} ${subject} GCE exam questions and give complete real answers for ${paperTitle || subject}.`)}

Return valid JSON in this exact shape:
{
  "paperSummary": "Brief 1-2 sentence overview of the paper and syllabus focus",
  "totalMarks": 20,
  "items": [
    {
      "questionNumber": "1(a)",
      "question": "Full staged question prompt",
      "marks": 5,
      "modelAnswer": "Complete real exam-standard solution with exact facts, workings, and final result",
      "markingPoints": ["1 mark for ...", "2 marks for ..."],
      "examinerTip": "Concise technical reminder"
    }
  ]
}
`.trim();

  try {
    const ai = await callLLMJson({ systemPrompt, userPrompt, imageDataUrl, maxTokens: 3600 });
    if (ai && Array.isArray(ai.items) && ai.items.length > 0) {
      return {
        source: "ai",
        stagedCount: ai.items.length,
        level,
        subject,
        paperTitle: paperTitle || uploadedName || `${level} ${subject}`,
        paperSummary: ai.paperSummary || `Exam-standard model answers for ${level} ${subject}.`,
        totalMarks:
          Number(ai.totalMarks) ||
          ai.items.reduce((sum, item) => sum + (Number(item.marks) || 0), 0),
        items: ai.items.map((item, idx) => ({
          id: `ma-${idx + 1}`,
          questionNumber: String(item.questionNumber || `${idx + 1}`),
          question: String(item.question || `Question ${idx + 1}`),
          marks: Number(item.marks) || 5,
          modelAnswer: String(item.modelAnswer || ""),
          markingPoints: Array.isArray(item.markingPoints) ? item.markingPoints.map(String) : [],
          examinerTip: String(item.examinerTip || ""),
        })),
      };
    }
  } catch (err) {
    console.warn("Model answers AI generation failed, solving staged questions with trained ML model:", err.message);
  }

  // Solve EVERY staged question using our trained Schema v3 ML Knowledge & Exam Bank (real factual answers!)
  let questionsToSolve = stagedQuestions;
  if (!questionsToSolve.length) {
    const mlGenerated = await generateWithLocalML({
      level,
      subject,
      topic: paperTitle || subject,
      paperType: "paper2",
      count: 4,
    });
    if (mlGenerated.length) {
      const items = mlGenerated.map((q, idx) => ({
        id: `ma-ml-${idx + 1}`,
        questionNumber: `${idx + 1}`,
        question: q.question_text,
        marks: q.marks || 6,
        modelAnswer: q.modelAnswer,
        markingPoints: q.keyPoints || [],
        examinerTip: `Topic focus: ${q.topicTag || subject}.`,
      }));
      return {
        source: "ml",
        stagedCount: items.length,
        level,
        subject,
        paperTitle: paperTitle || uploadedName || `${level} ${subject}`,
        paperSummary: `Staged ${items.length} ${level} ${subject} GCE questions with real model answers from the trained ML knowledge bank.`,
        totalMarks: items.reduce((s, i) => s + i.marks, 0),
        items,
      };
    }
    questionsToSolve = [
      {
        questionNumber: "1",
        question: `Explain the foundational principles of ${paperTitle || subject} at ${level}.`,
        marks: 6,
      },
    ];
  }

  const items = [];
  for (let idx = 0; idx < questionsToSolve.length; idx++) {
    const sq = questionsToSolve[idx];
    const solved = await solveQuestionWithML({
      level,
      subject,
      topic: paperTitle || subject,
      question: sq.question,
    });
    items.push({
      id: `ma-ml-${idx + 1}`,
      questionNumber: sq.questionNumber || `${idx + 1}`,
      question: sq.question,
      marks: sq.marks || 5,
      modelAnswer: solved.answer,
      markingPoints: solved.markingPoints,
      examinerTip: solved.examinerTip,
    });
  }

  return {
    source: "ml",
    stagedCount: items.length,
    level,
    subject,
    paperTitle: paperTitle || uploadedName || `${level} ${subject}`,
    paperSummary: `Staged ${items.length} question${items.length === 1 ? "" : "s"} from ${uploadedName || paperTitle || subject} with real model answers from the trained ML model.`,
    totalMarks: items.reduce((s, i) => s + i.marks, 0),
    items,
  };
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 2. MARK MY ANSWERS (Generate Guided Questions + AI Marking & Analysis)
 * ─────────────────────────────────────────────────────────────────────────── */
export const generateMarkingQuestions = async ({
  level = "O-Level",
  subject = "Accounting",
  topic = "Core Syllabus",
  count = 3,
}) => {
  const safeCount = Math.min(6, Math.max(1, Number(count) || 3));

  // 1. Ground with our trained ML model first
  const mlItems = await generateWithLocalML({
    level,
    subject,
    topic,
    paperType: "paper2",
    count: safeCount,
  });

  if (mlItems.length >= safeCount && mlItems.meta?.subjectMatched) {
    return {
      source: "ml",
      engine: "Trained ML Model",
      questions: mlItems.slice(0, safeCount).map((q, idx) => ({
        id: q.id || `mq-ml-${Date.now()}-${idx}`,
        question: q.question_text,
        marks: q.marks || 6,
        hint: q.keyPoints?.[0] || "State the syllabus principle clearly and include a worked example.",
        expectedAnswer: q.modelAnswer || "",
        keyPoints: q.keyPoints || [],
      })),
    };
  }

  const systemPrompt =
    "You are a Cameroon GCE examiner creating short-answer and structured exam questions for students to answer and have marked. Return strictly valid JSON.";

  const userPrompt = `
Create ${safeCount} realistic ${level} GCE structured exam questions for:
- Subject: ${subject}
- Topic: ${topic}

Return valid JSON:
{
  "questions": [
    {
      "id": "q1",
      "question": "Clear GCE-style question with command word",
      "marks": 4,
      "hint": "Short hint on what examiners expect"
    }
  ]
}
`.trim();

  try {
    const ai = await callLLMJson({ systemPrompt, userPrompt, maxTokens: 1600 });
    if (ai && Array.isArray(ai.questions) && ai.questions.length > 0) {
      return {
        source: "ai",
        questions: ai.questions.slice(0, safeCount).map((q, idx) => ({
          id: q.id || `mq-${Date.now()}-${idx}`,
          question: String(q.question || ""),
          marks: Math.min(20, Math.max(1, Number(q.marks) || 4)),
          hint: String(q.hint || ""),
        })),
      };
    }
  } catch (err) {
    console.warn("Guided marking questions AI failed, using fallback:", err.message);
  }

  const defaults = [
    {
      question: `Define the main concept of ${topic} in ${level} ${subject} and state two reasons why it is important.`,
      marks: 4,
      hint: "Give a concise definition (2 marks) followed by two distinct points (1 mark each).",
    },
    {
      question: `With the aid of a relevant example, explain how ${topic} is applied in practical ${subject} scenarios.`,
      marks: 5,
      hint: "Include a real syllabus example and clearly connect it to the theory.",
    },
    {
      question: `Distinguish between two key components or classifications within ${topic} (${subject}).`,
      marks: 6,
      hint: "Use clear comparative points showing both differences clearly.",
    },
  ];

  return {
    source: "fallback",
    questions: defaults.slice(0, safeCount).map((q, idx) => ({
      id: `mq-fb-${Date.now()}-${idx}`,
      ...q,
    })),
  };
};

const gradeFromPercentage = (pct) => {
  if (pct >= 80) return "A";
  if (pct >= 70) return "B";
  if (pct >= 60) return "C";
  if (pct >= 50) return "D";
  if (pct >= 40) return "E";
  return "U";
};

const MARK_STOPWORDS = new Set([
  "the", "and", "for", "that", "this", "with", "from", "into", "which", "where", "when", "what",
  "have", "has", "had", "are", "was", "were", "will", "would", "could", "should", "about",
  "their", "there", "these", "those", "been", "being", "also", "such", "than", "then", "more",
  "most", "some", "only", "very", "each", "between", "through", "under", "over", "answer",
  "direct", "question", "marks", "part", "example",
]);

const extractContentKeywords = (text) => {
  const words =
    String(text || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .match(/[a-z0-9]{3,}/g) || [];
  return [...new Set(words.filter((w) => !MARK_STOPWORDS.has(w)))];
};

export const markStudentAnswers = async ({
  level = "O-Level",
  subject = "General",
  topic = "General",
  entries = [],
}) => {
  const cleanEntries = (Array.isArray(entries) ? entries : [])
    .filter((e) => e && String(e.question || "").trim())
    .slice(0, 12)
    .map((e, idx) => ({
      id: e.id || `ans-${idx + 1}`,
      question: String(e.question).trim(),
      studentAnswer: String(e.studentAnswer || "").trim(),
      maxMarks: Math.min(25, Math.max(1, Number(e.maxMarks) || 5)),
      expectedAnswer: String(e.expectedAnswer || e.modelAnswer || "").trim(),
      expectedKeyPoints: Array.isArray(e.expectedKeyPoints || e.keyPoints)
        ? (e.expectedKeyPoints || e.keyPoints).map(String)
        : [],
    }));

  if (!cleanEntries.length) {
    throw new Error("Please provide at least one question to mark.");
  }

  const systemPrompt =
    "You are a thorough Cameroon GCE Chief Examiner. Grade each submitted answer fairly against official exam standards, show exact marks awarded, identify missing concepts, and ALWAYS provide the complete real correct answer with exact facts, definitions, formulas, and workings. Never refer to 'the student' in third person and never replace a real answer with generic study advice. Return strictly valid JSON.";

  const userPrompt = `
Mark the following ${level} ${subject} (${topic}) examination responses and supply the exact real correct answer for every question:
${JSON.stringify(
  cleanEntries.map(({ id, question, studentAnswer, maxMarks, expectedAnswer }) => ({
    id,
    question,
    submittedAnswer: studentAnswer,
    maxMarks,
    ...(expectedAnswer ? { referenceAnswer: expectedAnswer } : {}),
  })),
  null,
  2,
)}

Return valid JSON in this exact shape:
{
  "overallSummary": "Concise performance summary highlighting strengths and next focus areas",
  "studyRecommendations": ["Specific revision focus 1", "Specific revision focus 2"],
  "evaluations": [
    {
      "id": "matching entry id",
      "score": 3,
      "maxMarks": 5,
      "verdict": "Good Attempt",
      "strengths": ["Accurate point included"],
      "missingPoints": ["Key concept or calculation missing"],
      "feedback": "Direct explanation of the marks awarded",
      "modelAnswer": "Complete, real full-marks answer to this exact question"
    }
  ]
}
`.trim();

  try {
    const ai = await callLLMJson({ systemPrompt, userPrompt, maxTokens: 3600 });
    if (ai && Array.isArray(ai.evaluations) && ai.evaluations.length > 0) {
      const evaluations = [];
      for (let idx = 0; idx < cleanEntries.length; idx++) {
        const entry = cleanEntries[idx];
        const matched =
          ai.evaluations.find((ev) => String(ev.id) === String(entry.id)) ||
          ai.evaluations[idx] ||
          {};
        const maxMarks = entry.maxMarks;
        const score = Math.min(maxMarks, Math.max(0, Math.round(Number(matched.score) || 0)));
        let modelAnswer = String(matched.modelAnswer || "").trim();
        if (!modelAnswer) {
          const solved = await solveQuestionWithML({
            level,
            subject,
            topic,
            question: entry.question,
            expectedAnswer: entry.expectedAnswer,
            expectedKeyPoints: entry.expectedKeyPoints,
          });
          modelAnswer = solved.answer;
        }
        evaluations.push({
          id: entry.id,
          question: entry.question,
          studentAnswer: entry.studentAnswer,
          score,
          maxMarks,
          verdict:
            String(matched.verdict || "") ||
            (score / maxMarks >= 0.75 ? "Strong" : score / maxMarks >= 0.5 ? "Pass" : "Needs Work"),
          strengths: Array.isArray(matched.strengths) ? matched.strengths.map(String) : [],
          missingPoints: Array.isArray(matched.missingPoints)
            ? matched.missingPoints.map(String)
            : [],
          feedback: String(matched.feedback || ""),
          modelAnswer,
        });
      }

      const totalScore = evaluations.reduce((s, e) => s + e.score, 0);
      const totalMax = evaluations.reduce((s, e) => s + e.maxMarks, 0);
      const percentage = totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0;

      return {
        source: "ai",
        level,
        subject,
        topic,
        totalScore,
        totalMax,
        percentage,
        grade: gradeFromPercentage(percentage),
        overallSummary: String(
          ai.overallSummary || `Scored ${totalScore}/${totalMax} (${percentage}%).`,
        ),
        studyRecommendations: Array.isArray(ai.studyRecommendations)
          ? ai.studyRecommendations.map(String)
          : [],
        evaluations,
      };
    }
  } catch (err) {
    console.warn("AI answer marking failed, using trained ML semantic marker:", err.message);
  }

  // Trained ML Semantic Marker: retrieves the REAL correct answer from the Schema v3 Knowledge & Question Bank
  // and scores the submitted response against its actual concepts & marking points.
  const evaluations = [];
  for (const entry of cleanEntries) {
    const solved = await solveQuestionWithML({
      level,
      subject,
      topic,
      question: entry.question,
      expectedAnswer: entry.expectedAnswer,
      expectedKeyPoints: entry.expectedKeyPoints,
    });

    const realModelAnswer = solved.answer;
    const submittedText = entry.studentAnswer;
    const submittedWords = submittedText.split(/\s+/).filter(Boolean);

    if (!submittedWords.length) {
      evaluations.push({
        id: entry.id,
        question: entry.question,
        studentAnswer: "",
        score: 0,
        maxMarks: entry.maxMarks,
        verdict: "Unanswered",
        strengths: [],
        missingPoints: solved.markingPoints,
        feedback: `0/${entry.maxMarks} marks awarded because no answer was submitted. Compare with the complete correct answer below.`,
        modelAnswer: realModelAnswer,
      });
      continue;
    }

    const answerKeywords = extractContentKeywords(submittedText);
    const refKeywords = extractContentKeywords(`${realModelAnswer} ${solved.markingPoints.join(" ")}`);
    const refSet = new Set(refKeywords);
    const matchedTerms = answerKeywords.filter((w) => refSet.has(w));
    const missingTerms = refKeywords.filter((w) => !answerKeywords.includes(w));

    // Semantic coverage ratio + depth factor
    const coverage = refKeywords.length
      ? Math.min(1, matchedTerms.length / Math.min(refKeywords.length, 14))
      : 0.4;
    const depthBonus = Math.min(0.25, submittedWords.length / 80);
    const combinedRatio = Math.min(0.95, coverage * 0.8 + depthBonus);
    const score = Math.min(
      entry.maxMarks,
      Math.max(matchedTerms.length > 0 ? 1 : 0, Math.round(entry.maxMarks * combinedRatio)),
    );

    const pctItem = score / entry.maxMarks;
    const verdict =
      pctItem >= 0.8 ? "Excellent" : pctItem >= 0.6 ? "Good Attempt" : pctItem >= 0.35 ? "Partial Credit" : "Needs Work";

    const strengths = matchedTerms.length
      ? [`Included key concepts: ${matchedTerms.slice(0, 6).join(", ")}.`]
      : ["Submitted a structured response addressing the prompt."];

    const missingPoints =
      pctItem >= 0.85
        ? []
        : solved.markingPoints.length
          ? solved.markingPoints.slice(0, 3)
          : missingTerms.length
            ? [`Key missing concepts: ${missingTerms.slice(0, 5).join(", ")}.`]
            : [];

    evaluations.push({
      id: entry.id,
      question: entry.question,
      studentAnswer: submittedText,
      score,
      maxMarks: entry.maxMarks,
      verdict,
      strengths,
      missingPoints,
      feedback: `Awarded ${score}/${entry.maxMarks} marks (${Math.round(pctItem * 100)}%) based on alignment with the ${subject} marking scheme.`,
      modelAnswer: realModelAnswer,
    });
  }

  const totalScore = evaluations.reduce((s, e) => s + e.score, 0);
  const totalMax = evaluations.reduce((s, e) => s + e.maxMarks, 0);
  const percentage = totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0;

  return {
    source: "ml",
    level,
    subject,
    topic,
    totalScore,
    totalMax,
    percentage,
    grade: gradeFromPercentage(percentage),
    overallSummary: `Marked ${evaluations.length} question${evaluations.length === 1 ? "" : "s"} — total score ${totalScore}/${totalMax} (${percentage}%, Grade ${gradeFromPercentage(percentage)}). Full correct answers are provided below.`,
    studyRecommendations: [
      `Compare each response directly against the full ${level} ${subject} model answers below.`,
      `Focus on exact technical terms, formulas, and units highlighted in the marking points.`,
    ],
    evaluations,
  };
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 3. PRE-GCE QUESTION GENERATOR (Paper 1 MCQ, Paper 2 Structured, Paper 3 Practical/Case)
 * ─────────────────────────────────────────────────────────────────────────── */
export const generatePreGceSimulation = async ({
  level = "O-Level",
  subject = "Chemistry",
  paperType = "paper1",
  topic = "Full Syllabus",
  count = 10,
  durationMinutes = 30,
  papers = [],
}) => {
  const safePaperType = ["paper1", "paper2", "paper3"].includes(paperType)
    ? paperType
    : "paper1";
  const isWritten = safePaperType === "paper2" || safePaperType === "paper3";
  const paperLabel =
    safePaperType === "paper1"
      ? "Paper 1 (MCQ)"
      : safePaperType === "paper2"
        ? "Paper 2 (Structured / Essay)"
        : "Paper 3 (Practical / Applied)";

  const safeCount = isWritten
    ? Math.min(10, Math.max(2, Number(count) || 4))
    : Math.min(30, Math.max(5, Number(count) || 10));

  const officialCode = getOfficialGceCode(level, subject);
  const paperNumberText =
    safePaperType === "paper1"
      ? "PAPER 1"
      : safePaperType === "paper2"
        ? "PAPER 2"
        : "PAPER 3";
  const levelFullTitle = level === "A-Level" ? "ADVANCED LEVEL" : "ORDINARY LEVEL";
  const sessionTitle = `JUNE ${new Date().getFullYear()} · PRE-GCE SIMULATION`;
  const officialRubric =
    safePaperType === "paper1"
      ? [
          "Answer ALL questions in this examination paper.",
          "Each question carries ONE (1) mark. Choose the single best letter A, B, C, or D.",
          "Non-programmable scientific calculators are allowed where permitted by the syllabus.",
          "You are advised to read every question carefully before selecting your answer.",
        ]
      : safePaperType === "paper2"
        ? [
            "Answer ALL questions in SECTIONS A and B.",
            "You are reminded of the necessity for good English and orderly presentation in your answers.",
            "In calculations, you are advised to show all the steps in your working, giving your answer at each stage.",
            "The number of marks allocated to each question or part question is shown in square brackets [ ].",
          ]
        : [
            "PRACTICAL / APPLIED EXAMINATION — Read all instructions carefully before beginning.",
            "Record all experimental procedures, observations, workings, or critical arguments clearly in the spaces provided.",
            "All relevant diagrams, tables, formulas, or textual citations must be neatly labelled.",
            "Marks allocated to each task and sub-part are indicated in square brackets [ ].",
          ];

  const attachGceBoardMeta = (payload) => {
    const qs = payload.questions || [];
    const totalMarks = isWritten
      ? qs.reduce((sum, q) => sum + (Number(q.marks) || (safePaperType === "paper3" ? 10 : 6)), 0)
      : qs.length;
    return {
      ...payload,
      paperCode: `${officialCode} / ${paperNumberText}`,
      gceBoardMeta: {
        boardTitle: "CAMEROON GENERAL CERTIFICATE OF EDUCATION BOARD",
        examTitle: "General Certificate of Education Examination",
        levelTitle: levelFullTitle,
        subjectTitle: String(subject || "").toUpperCase(),
        subjectCode: officialCode,
        paperNumber: paperNumberText,
        paperSubtitle:
          safePaperType === "paper1"
            ? "MULTIPLE CHOICE QUESTION PAPER"
            : safePaperType === "paper2"
              ? "STRUCTURED AND ESSAY QUESTION PAPER"
              : "PRACTICAL / APPLIED EXAMINATION PAPER",
        session: sessionTitle,
        totalMarks,
        durationMinutes: Number(durationMinutes) || 30,
        rubric: officialRubric,
      },
    };
  };

  // 1. Query the trained ML model (Node-native runtime from slearn_exam_model_runtime.json.gz) FIRST
  const mlQuestions = await generateWithLocalML({
    level,
    subject,
    topic: topic || "Full Syllabus",
    paperType: safePaperType,
    count: safeCount,
  });

  if (mlQuestions.length >= safeCount && mlQuestions.meta?.subjectMatched) {
    const sliced = mlQuestions.slice(0, safeCount);
    const enriched =
      safePaperType === "paper1"
        ? await enrichQuestionExplanations(sliced, { level, subject })
        : sliced;
    return attachGceBoardMeta({
      source: "ml",
      engine: "Trained ML Model",
      level,
      subject,
      topic: topic || "Full Syllabus",
      paperType: safePaperType,
      paperCode: `${officialCode} / ${paperNumberText}`,
      instructions: officialRubric[0],
      durationMinutes: Number(durationMinutes) || 30,
      paperKeywords: mlQuestions.meta?.paperKeywords || [],
      questions: enriched,
    });
  }

  // 2. Fall back to OpenAI/Gemini (grounded with any ML keywords/samples) for subjects not yet in ML corpus
  const systemPrompt =
    "You are a Cameroon GCE Board examination setter. Create authentic, rigorous, syllabus-accurate GCE simulation questions for Paper 1 (MCQ), Paper 2 (Structured/Essay), or Paper 3 (Practical/Case Study/Applied). Return strictly valid JSON.";

  const userPrompt = isWritten
    ? `
Create a realistic ${level} Cameroon GCE ${paperLabel} simulation for:
- Subject: ${subject}
- Focus: ${topic || "Full Syllabus"}
- Number of Questions: ${safeCount}
${safePaperType === "paper3" ? "- Make every question an authentic GCE Paper 3 task (practical laboratory design/data analysis for Sciences, coding/SQL practical for CS/ICT, applied financial case study for Commercial, or unseen text/document critical analysis for Arts)." : ""}

Return valid JSON:
{
  "paperCode": "e.g. ${level} · ${paperLabel}",
  "instructions": "Authentic GCE exam instruction line",
  "questions": [
    {
      "id": "${safePaperType}-1",
      "topicTag": "Specific syllabus topic",
      "question_text": "Full GCE question (may include parts a, b, c)",
      "marks": ${safePaperType === "paper3" ? 10 : 6},
      "modelAnswer": "Complete exam-standard marking scheme answer",
      "keyPoints": ["Key point 1", "Key point 2", "Key point 3"]
    }
  ]
}
`.trim()
    : `
Create a realistic ${level} Cameroon GCE Paper 1 (Multiple Choice) simulation for:
- Subject: ${subject}
- Focus: ${topic || "Full Syllabus"}
- Number of Questions: ${safeCount}

Return valid JSON:
{
  "paperCode": "e.g. ${level} · Paper 1",
  "instructions": "Answer ALL questions. Choose the single best option A, B, C, or D.",
  "questions": [
    {
      "id": "p1-1",
      "topicTag": "Specific syllabus topic",
      "question_text": "Authentic GCE multiple-choice stem",
      "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
      "answer": "Exact text of the correct option",
      "explanation": "Concise syllabus explanation of why this answer is correct"
    }
  ]
}
`.trim();

  try {
    const ai = await callLLMJson({ systemPrompt, userPrompt, maxTokens: 3600 });
    if (ai && Array.isArray(ai.questions) && ai.questions.length > 0) {
      const normalized = ai.questions
        .slice(0, safeCount)
        .map((q) => {
          if (isWritten) {
            return {
              id: q.id || `gce-${safePaperType}-${randomUUID()}`,
              topicTag: String(q.topicTag || topic || subject),
              question_text: String(q.question_text || q.question || ""),
              marks: Math.min(20, Math.max(2, Number(q.marks) || (safePaperType === "paper3" ? 10 : 6))),
              modelAnswer: String(q.modelAnswer || ""),
              keyPoints: Array.isArray(q.keyPoints) ? q.keyPoints.map(String) : [],
            };
          }
          const options = Array.isArray(q.options) ? q.options.map(String).slice(0, 4) : [];
          const answer = options.includes(String(q.answer)) ? String(q.answer) : options[0] || "";
          return {
            id: q.id || `gce-p1-${randomUUID()}`,
            topicTag: String(q.topicTag || topic || subject),
            question_text: String(q.question_text || q.question || ""),
            options,
            answer,
            explanation: String(q.explanation || ""),
          };
        })
        .filter((q) => q.question_text && (isWritten || q.options.length >= 2));

      if (normalized.length > 0) {
        return attachGceBoardMeta({
          source: "ai",
          engine: mlQuestions.length > 0 ? "ML + AI Hybrid" : "AI GCE Setter",
          level,
          subject,
          topic: topic || "Full Syllabus",
          paperType: safePaperType,
          paperCode: `${officialCode} / ${paperNumberText}`,
          instructions: String(ai.instructions || officialRubric[0]),
          durationMinutes: Number(durationMinutes) || 30,
          questions: normalized,
        });
      }
    }
  } catch (err) {
    console.warn("Pre-GCE AI generation failed, falling back:", err.message);
  }

  // 3. If ML returned partial/cross-subject questions, use them cleanly before generic fallback
  if (mlQuestions.length > 0) {
    return attachGceBoardMeta({
      source: "ml",
      engine: "Trained ML Model",
      level,
      subject,
      topic: topic || "Full Syllabus",
      paperType: safePaperType,
      paperCode: `${officialCode} / ${paperNumberText}`,
      instructions: officialRubric[0],
      durationMinutes: Number(durationMinutes) || 30,
      questions: mlQuestions,
    });
  }

  if (isWritten) {
    const questions = Array.from({ length: safeCount }, (_, idx) => ({
      id: `gce-${safePaperType}-fb-${idx + 1}`,
      section: idx < Math.ceil(safeCount / 2) ? "SECTION A" : "SECTION B",
      topicTag: topic || subject,
      question_text:
        safePaperType === "paper3"
          ? `Practical / Applied Task ${idx + 1}: Design a step-by-step ${level} ${subject} practical or case analysis for ${topic || "the core syllabus"}, including methodology, data/evidence, and evaluation.`
          : `Question ${idx + 1}: In ${level} ${subject} (${topic || "core syllabus"}), state the main principle involved and explain its application using a worked example.`,
      marks: safePaperType === "paper3" ? 10 : 6,
      modelAnswer: `State the standard ${level} definition accurately, explain the underlying mechanism or procedure, and illustrate with a concrete syllabus example.`,
      keyPoints: [
        "Accurate syllabus principle/definition (2 marks)",
        "Clear step-by-step methodology or analysis (4 marks)",
        "Worked example, evaluation, or conclusion (2–4 marks)",
      ],
    }));
    return attachGceBoardMeta({
      source: "fallback",
      engine: "Syllabus Engine",
      level,
      subject,
      topic: topic || "Full Syllabus",
      paperType: safePaperType,
      paperCode: `${officialCode} / ${paperNumberText}`,
      instructions: officialRubric[0],
      durationMinutes: Number(durationMinutes) || 30,
      questions,
    });
  }

  const fallbackMcq = await generateExam({
    subject,
    topic: topic || "General",
    count: safeCount,
    papers,
  });

  return attachGceBoardMeta({
    source: "fallback",
    engine: "Syllabus Engine",
    level,
    subject,
    topic: topic || "Full Syllabus",
    paperType: "paper1",
    paperCode: `${officialCode} / PAPER 1`,
    instructions: officialRubric[0],
    durationMinutes: Number(durationMinutes) || 30,
    questions: fallbackMcq.map((q) => ({
      ...q,
      topicTag: topic || subject,
      explanation: `Review the ${level} ${subject} syllabus principles for ${topic || subject} to reinforce this concept.`,
    })),
  });
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 4. QUIZ ENGINE (Fresh Syllabus Questions — Powered by Trained ML Model + Zero Repeats)
 * ─────────────────────────────────────────────────────────────────────────── */
export const generateFreshQuiz = async ({
  level = "O-Level",
  subject = "Accounting",
  topic = "General",
  difficulty = "standard",
  count = 8,
  excludeQuestions = [],
  papers = [],
}) => {
  const safeCount = Math.min(20, Math.max(3, Number(count) || 8));
  const excludedList = (Array.isArray(excludeQuestions) ? excludeQuestions : [])
    .map((q) => String(q).trim())
    .filter(Boolean)
    .slice(-60);

  // 1. Draw fresh, non-repeating questions straight from our trained ML model first
  const mlQuiz = await generateWithLocalML({
    level,
    subject,
    topic,
    paperType: "paper1",
    count: safeCount,
    excludeQuestions: excludedList,
  });

  if (mlQuiz.length >= safeCount && mlQuiz.meta?.subjectMatched) {
    const enrichedQuiz = await enrichQuestionExplanations(mlQuiz.slice(0, safeCount), {
      level,
      subject,
    });
    return {
      source: "ml",
      engine: "Trained ML Model",
      level,
      subject,
      topic,
      difficulty,
      quizTitle: `${subject}: ${topic} (GCE Syllabus Quiz)`,
      questions: enrichedQuiz.map((q) => ({
        ...q,
        concept: q.concept || q.topicTag || topic,
      })),
    };
  }

  const seed = randomUUID().slice(0, 8);
  const systemPrompt =
    "You are an adaptive Cameroon GCE syllabus quiz engine. Every quiz is drawn fresh directly from the syllabus with unique phrasing, varied sub-topics, and clear teaching explanations. Never repeat any excluded question. Return strictly valid JSON.";

  const userPrompt = `
Generate ${safeCount} brand-new, non-repeating multiple-choice quiz questions drawn fresh from the ${level} ${subject} syllabus.
- Syllabus Topic: ${topic}
- Difficulty: ${difficulty} (foundational | standard | challenging)
- Freshness Seed: ${seed}
${excludedList.length ? `- DO NOT repeat or closely paraphrase any of these previously seen questions:\n${excludedList.map((q, i) => `${i + 1}. ${q}`).join("\n")}` : ""}

Return valid JSON:
{
  "quizTitle": "Short dynamic title for this fresh syllabus quiz",
  "questions": [
    {
      "id": "qz-1",
      "concept": "Sub-concept tested",
      "question_text": "Clear, freshly written syllabus question",
      "options": ["Option A text", "Option B text", "Option C text", "Option D text"],
      "answer": "Exact text of the correct option",
      "explanation": "Clear 1-2 sentence syllabus explanation teaching why the answer is correct"
    }
  ]
}
`.trim();

  try {
    const ai = await callLLMJson({ systemPrompt, userPrompt, maxTokens: 3200 });
    if (ai && Array.isArray(ai.questions) && ai.questions.length > 0) {
      const normalized = ai.questions
        .slice(0, safeCount)
        .map((q) => {
          const options = Array.isArray(q.options) ? q.options.map(String).slice(0, 4) : [];
          const answer = options.includes(String(q.answer)) ? String(q.answer) : options[0] || "";
          return {
            id: `qz-${randomUUID()}`,
            concept: String(q.concept || topic),
            question_text: String(q.question_text || q.question || ""),
            options,
            answer,
            explanation: String(q.explanation || ""),
          };
        })
        .filter((q) => q.question_text && q.options.length >= 2);

      if (normalized.length > 0) {
        return {
          source: "ai",
          level,
          subject,
          topic,
          difficulty,
          quizTitle: String(ai.quizTitle || `${subject}: ${topic} Fresh Quiz`),
          questions: normalized,
        };
      }
    }
  } catch (err) {
    console.warn("Quiz Engine AI generation failed, falling back:", err.message);
  }

  const fallback = await generateExam({ subject, topic, count: safeCount, papers });
  return {
    source: "fallback",
    level,
    subject,
    topic,
    difficulty,
    quizTitle: `${subject}: ${topic} Syllabus Quiz`,
    questions: fallback.map((q) => ({
      ...q,
      concept: topic,
      explanation: `This question reinforces core ${level} ${subject} syllabus concepts under ${topic}.`,
    })),
  };
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 5. LEARNING PAGE — AUTOMATIC TOPIC NOTES ENGINE
 * ─────────────────────────────────────────────────────────────────────────── */
export const generateTopicNotes = async ({
  level = "O-Level",
  subject = "Accounting",
  moduleTitle = "",
  topicTitle = "Accounting Environment",
  concepts = [],
  objectives = [],
}) => {
  const cleanConcepts = Array.isArray(concepts) ? concepts.map(String).filter(Boolean) : [];
  const cleanObjectives = Array.isArray(objectives) ? objectives.map(String).filter(Boolean) : [];

  // Retrieve grounded exam references & past-paper keywords from our trained ML model
  const mlContext = await assistWithLocalML({
    level,
    subject,
    topic: topicTitle,
    query: [topicTitle, ...cleanConcepts].join(" "),
    count: 4,
  });
  const mlRelatedQuestions = Array.isArray(mlContext?.related_questions)
    ? mlContext.related_questions
    : [];
  const mlRelatedNotes = Array.isArray(mlContext?.related_notes)
    ? mlContext.related_notes
    : [];
  const mlKeywords = Array.isArray(mlContext?.paper_keywords) ? mlContext.paper_keywords : [];

  const systemPrompt =
    "You are an authoritative Cameroon GCE textbook author. Write concrete, factual, textbook-grade study notes packed with exact definitions, laws, formulas, classifications, OHADA entries/chemical equations/dates, and fully worked step-by-step examples. STRICT RULES: Never refer to 'the student' or 'learners', never write 'examiners test you', and never tell anyone to 'go verify', 'review your textbook', or 'study the syllabus'. Deliver the complete concrete knowledge directly. Return strictly valid JSON.";

  const mlNotesSnippet = mlRelatedNotes.length
    ? `\n- Authoritative Study-Note Passages Retrieved from S-Learn's Trained ML Knowledge Bank:\n${mlRelatedNotes
        .slice(0, 3)
        .map((n, i) => `${i + 1}. [${n.title}] ${n.content.slice(0, 360)}`)
        .join("\n")}`
    : "";

  const mlGroundingSnippet = mlRelatedQuestions.length
    ? `${mlNotesSnippet}\n- Real Exam Questions Retrieved from S-Learn's Trained ML Model (use these to keep notes exam-focused):\n${mlRelatedQuestions
        .slice(0, 3)
        .map((q, i) => `${i + 1}. ${q.question_text} (Answer: ${q.answer})`)
        .join("\n")}`
    : mlNotesSnippet;

  const userPrompt = `
Generate complete, structured study notes for:
- Level: ${level}
- Subject: ${subject}
- Module: ${moduleTitle || subject}
- Topic: ${topicTitle}
- Syllabus Concepts to Cover: ${cleanConcepts.length ? cleanConcepts.join(", ") : topicTitle}
- Learning Objectives:
${cleanObjectives.length ? cleanObjectives.map((o) => `- ${o}`).join("\n") : `- Understand and apply ${topicTitle} in ${level} ${subject}`}${mlGroundingSnippet}

Return valid JSON in this exact shape:
{
  "readingTimeMinutes": 6,
  "overview": "Engaging 2-3 sentence introduction explaining what this topic is and why it matters in GCE exams.",
  "keyDefinitions": [
    {
      "term": "Concept name",
      "definition": "Clear, exam-ready definition"
    }
  ],
  "sections": [
    {
      "heading": "Clear section heading",
      "content": "Thorough, easy-to-follow teaching explanation (2-3 paragraphs or clear prose)",
      "bulletPoints": ["Key takeaway 1", "Key takeaway 2", "Key takeaway 3"],
      "workedExample": "Optional concrete worked example, case study, formula, or journal entry illustrating the concept (empty string if not needed)"
    }
  ],
  "examTips": [
    "High-yield GCE exam tip 1",
    "Common mistake students make and how to avoid it"
  ],
  "quickCheck": [
    {
      "question": "Quick self-test question on this topic",
      "answer": "Concise correct answer"
    }
  ]
}
`.trim();

  const curatedMatch = matchCuratedTopic(topicTitle, cleanConcepts);

  try {
    const ai = await callLLMJson({ systemPrompt, userPrompt, maxTokens: 3600 });
    if (ai && Array.isArray(ai.sections) && ai.sections.length > 0) {
      return {
        source: "ai",
        generatedAt: new Date().toISOString(),
        level,
        subject,
        moduleTitle,
        topicTitle,
        readingTimeMinutes: Math.max(3, Number(ai.readingTimeMinutes) || 6),
        overview: String(ai.overview || ""),
        keyDefinitions: Array.isArray(ai.keyDefinitions)
          ? ai.keyDefinitions.map((d) => ({
              term: String(d.term || ""),
              definition: String(d.definition || ""),
            }))
          : [],
        sections: ai.sections.map((s) => ({
          heading: String(s.heading || ""),
          content: String(s.content || ""),
          bulletPoints: Array.isArray(s.bulletPoints) ? s.bulletPoints.map(String) : [],
          workedExample: String(s.workedExample || ""),
        })),
        comparisonTable: ai.comparisonTable || curatedMatch?.comparisonTable || null,
        diagram: ai.diagram || curatedMatch?.diagram || null,
        examTips: Array.isArray(ai.examTips) ? ai.examTips.map(String) : [],
        quickCheck: Array.isArray(ai.quickCheck)
          ? ai.quickCheck.map((qc) => ({
              question: String(qc.question || ""),
              answer: String(qc.answer || ""),
            }))
          : [],
        mlKeywords,
        mlRelatedQuestions,
      };
    }
  } catch (err) {
    console.warn("Notes AI generation failed, using structured syllabus fallback:", err.message);
  }

  // Concrete textbook-grade fallback built from curated GCE content & trained ML knowledge bank (zero meta-text).
  return buildConcreteFallbackNotes({
    level,
    subject,
    moduleTitle,
    topicTitle,
    concepts: cleanConcepts,
    objectives: cleanObjectives,
    mlRelatedQuestions,
    mlRelatedNotes,
    mlKeywords,
  });
};

/* ─────────────────────────────────────────────────────────────────────────── *
 * 6. LEARNING PAGE — ML STUDY ASSISTANT (Trained Classifier + TF-IDF Retrieval + Tutor)
 * ─────────────────────────────────────────────────────────────────────────── */
export const assistStudentLearning = async ({
  level = "O-Level",
  subject = "",
  topic = "",
  query = "",
}) => {
  const cleanQuery = String(query || "").trim();
  if (!cleanQuery) {
    throw new Error("Please enter a question or concept to get study assistance.");
  }

  const mlData = await assistWithLocalML({
    level,
    subject,
    topic,
    query: cleanQuery,
    count: 4,
  });

  const predictedSubject = mlData?.predicted_subject || subject || "General";
  const effectiveSubject = subject || predictedSubject;
  const relatedQuestions = Array.isArray(mlData?.related_questions)
    ? mlData.related_questions
    : [];
  const relatedNotes = Array.isArray(mlData?.related_notes)
    ? mlData.related_notes
    : [];
  const paperKeywords = Array.isArray(mlData?.paper_keywords) ? mlData.paper_keywords : [];

  const systemPrompt =
    "You are an expert Cameroon GCE teacher. Answer the question directly with concrete facts, exact definitions, equations, and clear step-by-step reasoning. NEVER refer to 'the student', NEVER say 'go verify', and NEVER tell anyone to check another resource. Return strictly valid JSON.";

  const userPrompt = `
Student Question (${level} · ${effectiveSubject}${topic ? ` · ${topic}` : ""}):
"${cleanQuery}"

Trained ML Model Classification: ${predictedSubject}
Matched Study-Note & Textbook Passages:
${relatedNotes
  .slice(0, 3)
  .map((n, idx) => `${idx + 1}. ${n.title}: ${n.content.slice(0, 420)}`)
  .join("\n")}

Matched GCE Corpus Questions & Answers:
${relatedQuestions
  .map(
    (item, idx) =>
      `${idx + 1}. Q: ${item.question_text}\n   A: ${item.answer}${item.explanation ? `\n   Note: ${item.explanation}` : ""}`,
  )
  .join("\n")}

Return valid JSON:
{
  "answer": "Clear, structured, student-friendly explanation directly answering the student's question (2-3 short paragraphs)",
  "keyTakeaways": ["Key takeaway 1", "Key takeaway 2", "Key takeaway 3"],
  "examTip": "One concise GCE exam tip tied to this concept"
}
`.trim();

  try {
    const ai = await callLLMJson({ systemPrompt, userPrompt, maxTokens: 1400 });
    if (ai && ai.answer) {
      return {
        engine: mlData ? "Trained ML Model + AI Tutor" : "AI Tutor",
        level,
        subject: effectiveSubject,
        predictedSubject,
        topic,
        query: cleanQuery,
        answer: String(ai.answer),
        keyTakeaways: Array.isArray(ai.keyTakeaways) ? ai.keyTakeaways.map(String) : [],
        examTip: String(ai.examTip || ""),
        paperKeywords,
        relatedQuestions,
        relatedNotes,
      };
    }
  } catch (err) {
    console.warn("ML Study Assistant LLM synthesis failed, returning pure ML retrieval:", err.message);
  }

  // Pure Trained ML Model concrete explanation grounded in retrieved textbook passages + verified exam items
  const topNote = relatedNotes[0];
  const secondNote = relatedNotes[1];
  const topMatch = relatedQuestions[0];

  let synthesized;
  if (topNote) {
    const parts = [topNote.content];
    if (secondNote && secondNote.content && secondNote.id !== topNote.id) {
      parts.push(`${secondNote.title}: ${secondNote.content.slice(0, 520)}`);
    }
    if (topMatch) {
      parts.push(
        `Applied GCE Example — ${topMatch.question_text} Answer: ${topMatch.answer}.${
          topMatch.explanation ? ` ${topMatch.explanation}` : ""
        }`,
      );
    }
    synthesized = parts.join("\n\n");
  } else if (topMatch) {
    synthesized = `${topMatch.question_text}\n\nExplanation: ${
      topMatch.explanation ||
      buildDirectQuestionExplanation({
        question_text: topMatch.question_text,
        answer: topMatch.answer,
        options: topMatch.options,
        subject: effectiveSubject,
      })
    }`;
  } else {
    synthesized = `${effectiveSubject} (${level}): ${topic || cleanQuery} is governed by formal definitions, governing equations, and systematic application of ${effectiveSubject} principles.`;
  }

  const keyTakeaways = [
    ...relatedNotes.slice(0, 2).map((n) => {
      const firstSentence = String(n.content || "").split(/(?<=[.!?])\s+/)[0] || n.content;
      return `${n.title}: ${firstSentence.slice(0, 220)}`;
    }),
    ...relatedQuestions.slice(0, 2).map((item) =>
      item.explanation ? `${item.answer}: ${item.explanation.slice(0, 200)}` : `${item.answer} (${item.topic})`,
    ),
  ].slice(0, 4);

  return {
    engine: relatedNotes.length ? "Trained ML Knowledge & Exam Model" : "Trained ML Model",
    level,
    subject: effectiveSubject,
    predictedSubject,
    topic,
    query: cleanQuery,
    answer: synthesized,
    keyTakeaways,
    examTip: `State the governing ${effectiveSubject} definition or formula first, substitute known values with exact SI/OHADA units, and conclude with the final result clearly underlined.`,
    paperKeywords,
    relatedQuestions,
    relatedNotes,
  };
};
