// Personalized S-Learn AI Assistant — adapts to each student's GCE profile,
// exam performance, study schedule, learning style, and multi-turn chat history.
import { randomUUID } from "crypto";
import { pool } from "../config/db.js";
import { createGeminiJsonInteraction, resolveGeminiModel } from "./geminiClient.js";
import { assistWithLocalML } from "./mlExamService.js";

export const VALID_LEARNING_STYLES = new Set([
  "step_by_step",
  "visual_examples",
  "exam_drills",
  "concise",
]);

export const VALID_TARGET_GRADES = new Set(["A", "B", "C"]);
export const VALID_RESPONSE_DEPTHS = new Set(["concise", "balanced", "deep"]);
export const VALID_ASSISTANT_MODES = new Set([
  "tutor",
  "study_plan",
  "exam_coach",
  "homework_help",
]);

const DEFAULT_PREFERENCES = {
  learningStyle: "step_by_step",
  targetGrade: "A",
  examSession: "June GCE",
  preferredSubjects: [],
  focusGoal: "",
  responseDepth: "balanced",
};

const ALLOWED_ACTION_ROUTES = new Set([
  "/exam/pre-gce",
  "/exam/quiz-engine",
  "/exam/model-answers",
  "/exam/mark-answers",
  "/learn",
  "/gce-papers",
  "/schedule",
]);

let tablesEnsured = false;

export const ensureAssistantTables = async () => {
  if (tablesEnsured || !pool) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ai_assistant_preferences (
      user_id TEXT PRIMARY KEY REFERENCES app_users(uid) ON DELETE CASCADE,
      learning_style TEXT NOT NULL DEFAULT 'step_by_step',
      target_grade TEXT NOT NULL DEFAULT 'A',
      exam_session TEXT NOT NULL DEFAULT 'June GCE',
      preferred_subjects TEXT[] NOT NULL DEFAULT '{}'::text[],
      focus_goal TEXT NOT NULL DEFAULT '',
      response_depth TEXT NOT NULL DEFAULT 'balanced',
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ai_assistant_messages (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES app_users(uid) ON DELETE CASCADE,
      session_id TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
      content TEXT NOT NULL,
      subject TEXT NOT NULL DEFAULT '',
      mode TEXT NOT NULL DEFAULT 'tutor',
      metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  await pool.query(`
    CREATE INDEX IF NOT EXISTS ai_assistant_messages_user_session_idx
      ON ai_assistant_messages (user_id, session_id, created_at ASC);
  `);
  await pool.query(`
    CREATE INDEX IF NOT EXISTS ai_assistant_messages_user_created_idx
      ON ai_assistant_messages (user_id, created_at DESC);
  `);
  tablesEnsured = true;
};

const parseJsonSafe = (raw) => {
  if (!raw) return null;
  let cleaned = String(raw).trim();
  cleaned = cleaned.replace(/^```(?:json)?/i, "").replace(/```$/i, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(cleaned.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
};

export const normalizePreferencesInput = (raw = {}) => {
  const learningStyle = VALID_LEARNING_STYLES.has(raw.learningStyle)
    ? raw.learningStyle
    : DEFAULT_PREFERENCES.learningStyle;
  const targetGrade = VALID_TARGET_GRADES.has(String(raw.targetGrade || "").toUpperCase())
    ? String(raw.targetGrade).toUpperCase()
    : DEFAULT_PREFERENCES.targetGrade;
  const responseDepth = VALID_RESPONSE_DEPTHS.has(raw.responseDepth)
    ? raw.responseDepth
    : DEFAULT_PREFERENCES.responseDepth;
  const examSession = String(raw.examSession || DEFAULT_PREFERENCES.examSession)
    .trim()
    .slice(0, 60) || DEFAULT_PREFERENCES.examSession;
  const focusGoal = String(raw.focusGoal || "").trim().slice(0, 280);
  const preferredSubjects = Array.isArray(raw.preferredSubjects)
    ? [
        ...new Set(
          raw.preferredSubjects
            .map((s) => String(s || "").trim())
            .filter(Boolean)
            .slice(0, 10),
        ),
      ]
    : [];

  return {
    learningStyle,
    targetGrade,
    examSession,
    preferredSubjects,
    focusGoal,
    responseDepth,
  };
};

const mapPreferencesRow = (row) => {
  if (!row) return { ...DEFAULT_PREFERENCES };
  return normalizePreferencesInput({
    learningStyle: row.learning_style,
    targetGrade: row.target_grade,
    examSession: row.exam_session,
    preferredSubjects: row.preferred_subjects,
    focusGoal: row.focus_goal,
    responseDepth: row.response_depth,
  });
};

export const computeStudyAnalytics = (activityRows = [], scheduleRows = []) => {
  const scored = activityRows
    .map((row) => {
      const score = Number(row.best_score) || 0;
      const total = Number(row.best_score_total) || 0;
      const accuracy = total > 0 ? Math.round((score / total) * 100) : null;
      return {
        subject: String(row.subject || "").trim(),
        topic: String(row.topic || "").trim(),
        completedCount: Number(row.completed_count) || 0,
        bestScore: score,
        bestScoreTotal: total,
        accuracy,
        lastCompletedAt: row.last_completed_at || null,
      };
    })
    .filter((item) => item.subject);

  const withScores = scored.filter((item) => item.accuracy !== null);
  const overallAccuracy = withScores.length
    ? Math.round(withScores.reduce((sum, item) => sum + item.accuracy, 0) / withScores.length)
    : null;

  const weakTopics = [...withScores]
    .filter((item) => item.accuracy < 70)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 4);

  const strongTopics = [...withScores]
    .filter((item) => item.accuracy >= 70)
    .sort((a, b) => b.accuracy - a.accuracy)
    .slice(0, 4);

  const upcomingTasks = scheduleRows
    .filter((item) => !item.done)
    .slice(0, 5)
    .map((item) => ({
      id: item.id,
      subject: item.subject,
      day: item.day,
      time: item.time,
    }));

  const completedTasksCount = scheduleRows.filter((item) => item.done).length;

  return {
    overallAccuracy,
    topicsAttempted: scored.length,
    weakTopics,
    strongTopics,
    upcomingTasks,
    completedTasksCount,
  };
};

export const buildPersonalizedSuggestions = ({ profile, preferences, analytics }) => {
  const suggestions = [];
  const level = profile?.level || "O-Level";
  const topWeak = analytics?.weakTopics?.[0];
  const primarySubject =
    topWeak?.subject ||
    preferences?.preferredSubjects?.[0] ||
    analytics?.upcomingTasks?.[0]?.subject ||
    (profile?.specialty === "Commercial"
      ? "Accounting"
      : profile?.specialty === "Arts"
        ? "Economics"
        : "Chemistry");

  if (topWeak) {
    suggestions.push({
      label: `Fix weak topic: ${topWeak.topic} (${topWeak.accuracy}%)`,
      prompt: `My accuracy in ${topWeak.subject} — ${topWeak.topic} is ${topWeak.accuracy}%. Teach me the core concepts step by step and give me 2 GCE practice questions to raise my score to Grade ${preferences.targetGrade}.`,
      mode: "tutor",
      subject: topWeak.subject,
    });
  } else {
    suggestions.push({
      label: `Master key ${primarySubject} topics`,
      prompt: `Give me the highest-yield ${level} Cameroon GCE ${primarySubject} concepts that appear frequently in Paper 1 and Paper 2, with worked examples.`,
      mode: "tutor",
      subject: primarySubject,
    });
  }

  suggestions.push({
    label: `Build my ${preferences.examSession} study plan`,
    prompt: `Build a realistic 7-day ${level} GCE revision plan targeting Grade ${preferences.targetGrade} using my subjects${
      preferences.preferredSubjects.length
        ? ` (${preferences.preferredSubjects.join(", ")})`
        : ` (${primarySubject})`
    } and my current schedule.`,
    mode: "study_plan",
    subject: primarySubject,
  });

  suggestions.push({
    label: `Coach me on a ${primarySubject} Paper 2 question`,
    prompt: `Act as a Cameroon GCE Chief Examiner. Give me one authentic ${level} ${primarySubject} Paper 2 structured question with mark allocation, let me try, or walk me through how to score full marks.`,
    mode: "exam_coach",
    subject: primarySubject,
  });

  if (analytics?.upcomingTasks?.[0]) {
    const task = analytics.upcomingTasks[0];
    suggestions.push({
      label: `Prep for ${task.day}: ${task.subject}`,
      prompt: `I have ${task.subject} scheduled for ${task.day} at ${task.time}. Give me a focused 25-minute revision checklist and quick self-check questions for that session.`,
      mode: "study_plan",
      subject: task.subject,
    });
  } else {
    suggestions.push({
      label: `Solve a tricky ${primarySubject} calculation`,
      prompt: `Walk me through a common ${level} ${primarySubject} calculation or structured problem step by step, highlighting the formula, units, and common mistakes to avoid.`,
      mode: "homework_help",
      subject: primarySubject,
    });
  }

  return suggestions.slice(0, 4);
};

export const listAssistantSessions = async (uid) => {
  if (!pool) return [];
  await ensureAssistantTables();
  const result = await pool.query(
    `SELECT
       session_id,
       MAX(created_at) AS last_message_at,
       COUNT(*)::int AS message_count,
       (ARRAY_AGG(content ORDER BY created_at ASC) FILTER (WHERE role = 'user'))[1] AS first_user_message,
       (ARRAY_AGG(subject ORDER BY created_at DESC) FILTER (WHERE subject <> ''))[1] AS latest_subject,
       (ARRAY_AGG(mode ORDER BY created_at DESC))[1] AS latest_mode
     FROM ai_assistant_messages
     WHERE user_id = $1
     GROUP BY session_id
     ORDER BY last_message_at DESC
     LIMIT 20`,
    [uid],
  );
  return result.rows.map((row) => ({
    sessionId: row.session_id,
    title: String(row.first_user_message || "Study Conversation").slice(0, 64),
    subject: row.latest_subject || "",
    mode: row.latest_mode || "tutor",
    messageCount: row.message_count || 0,
    lastMessageAt: row.last_message_at,
  }));
};

export const getAssistantHistory = async (uid, sessionId = "") => {
  if (!pool) return { sessionId: sessionId || "", messages: [] };
  await ensureAssistantTables();

  let targetSession = String(sessionId || "").trim();
  if (!targetSession) {
    const latest = await pool.query(
      `SELECT session_id FROM ai_assistant_messages
       WHERE user_id = $1
       ORDER BY created_at DESC
       LIMIT 1`,
      [uid],
    );
    targetSession = latest.rows[0]?.session_id || "";
  }

  if (!targetSession) {
    return { sessionId: "", messages: [] };
  }

  const result = await pool.query(
    `SELECT id, session_id, role, content, subject, mode, metadata, created_at
     FROM ai_assistant_messages
     WHERE user_id = $1 AND session_id = $2
     ORDER BY created_at ASC
     LIMIT 80`,
    [uid, targetSession],
  );

  return {
    sessionId: targetSession,
    messages: result.rows.map((row) => ({
      id: row.id,
      sessionId: row.session_id,
      role: row.role,
      content: row.content,
      subject: row.subject || "",
      mode: row.mode || "tutor",
      metadata: row.metadata && typeof row.metadata === "object" ? row.metadata : {},
      createdAt: row.created_at,
    })),
  };
};

export const deleteAssistantSession = async (uid, sessionId) => {
  if (!pool || !sessionId) return;
  await ensureAssistantTables();
  await pool.query(
    `DELETE FROM ai_assistant_messages WHERE user_id = $1 AND session_id = $2`,
    [uid, String(sessionId).trim()],
  );
};

export const getPersonalizedContext = async (uid) => {
  if (!pool) {
    const preferences = { ...DEFAULT_PREFERENCES };
    const analytics = computeStudyAnalytics([], []);
    return {
      profile: { username: "Student", level: "O-Level", specialty: "", lessonsCompleted: 0, topicsStudied: 0 },
      preferences,
      analytics,
      suggestedPrompts: buildPersonalizedSuggestions({ profile: null, preferences, analytics }),
      sessions: [],
      model: resolveGeminiModel(),
    };
  }

  await ensureAssistantTables();

  const [userRes, activityRes, scheduleRes, prefRes, sessions] = await Promise.all([
    pool.query(
      `SELECT uid, username, email, level, specialty, bio, lessons_completed, topics_studied
       FROM app_users WHERE uid = $1`,
      [uid],
    ),
    pool.query(
      `SELECT subject, topic, completed_count, best_score, best_score_total, last_completed_at
       FROM study_activity WHERE user_id = $1
       ORDER BY last_completed_at DESC
       LIMIT 40`,
      [uid],
    ),
    pool.query(
      `SELECT id, subject, day, time, done
       FROM schedule_items WHERE user_id = $1
       ORDER BY created_at DESC
       LIMIT 25`,
      [uid],
    ),
    pool.query(
      `SELECT learning_style, target_grade, exam_session, preferred_subjects, focus_goal, response_depth
       FROM ai_assistant_preferences WHERE user_id = $1`,
      [uid],
    ),
    listAssistantSessions(uid),
  ]);

  const userRow = userRes.rows[0] || {};
  const profile = {
    username: userRow.username || (userRow.email ? userRow.email.split("@")[0] : "Student"),
    level: userRow.level || "O-Level",
    specialty: userRow.specialty || "",
    bio: userRow.bio || "",
    lessonsCompleted: Number(userRow.lessons_completed) || 0,
    topicsStudied: Number(userRow.topics_studied) || 0,
  };
  const preferences = mapPreferencesRow(prefRes.rows[0]);
  const analytics = computeStudyAnalytics(activityRes.rows, scheduleRes.rows);
  const suggestedPrompts = buildPersonalizedSuggestions({ profile, preferences, analytics });

  return {
    profile,
    preferences,
    analytics,
    suggestedPrompts,
    sessions,
    model: resolveGeminiModel(),
  };
};

export const saveAssistantPreferences = async (uid, rawPrefs = {}) => {
  const normalized = normalizePreferencesInput(rawPrefs);
  if (!pool) return normalized;
  await ensureAssistantTables();
  await pool.query(
    `INSERT INTO ai_assistant_preferences
       (user_id, learning_style, target_grade, exam_session, preferred_subjects, focus_goal, response_depth, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
     ON CONFLICT (user_id) DO UPDATE SET
       learning_style = EXCLUDED.learning_style,
       target_grade = EXCLUDED.target_grade,
       exam_session = EXCLUDED.exam_session,
       preferred_subjects = EXCLUDED.preferred_subjects,
       focus_goal = EXCLUDED.focus_goal,
       response_depth = EXCLUDED.response_depth,
       updated_at = NOW()`,
    [
      uid,
      normalized.learningStyle,
      normalized.targetGrade,
      normalized.examSession,
      normalized.preferredSubjects,
      normalized.focusGoal,
      normalized.responseDepth,
    ],
  );
  return normalized;
};

const LEARNING_STYLE_GUIDE = {
  step_by_step: "Break every explanation into clear numbered steps with formulas, intermediate workings, and logical transitions.",
  visual_examples: "Use vivid real-world Cameroon examples, analogies, structured tables/bullet breakdowns, and ASCII/text diagrams where helpful.",
  exam_drills: "Focus heavily on Cameroon GCE examiner expectations, command words, exact mark allocations [1], [2], [3], and high-scoring phrasing.",
  concise: "Be crisp, direct, and high-yield—lead immediately with the answer, key formula/definition, and 3-4 punchy bullet points.",
};

const MODE_GUIDE = {
  tutor: "Act as a warm, encouraging, deeply knowledgeable personal Cameroon GCE tutor.",
  study_plan: "Act as a strategic GCE revision coach. Build realistic, prioritized study blocks using the student's weak topics, preferred subjects, and existing schedule.",
  exam_coach: "Act as a senior Cameroon GCE Chief Examiner. Give exam-standard worked answers, marking scheme points, and sharpen exam technique.",
  homework_help: "Solve the exact problem (from text or uploaded photo) step-by-step with clear formulas, units, and final boxed/highlighted answer.",
};

const sanitizeRecommendedAction = (action) => {
  if (!action || typeof action !== "object") return null;
  const route = String(action.route || "").trim();
  const label = String(action.label || "").trim();
  if (!label || !ALLOWED_ACTION_ROUTES.has(route)) return null;
  return {
    label: label.slice(0, 72),
    route,
    subject: String(action.subject || "").trim().slice(0, 80),
    topic: String(action.topic || "").trim().slice(0, 120),
  };
};

const persistMessage = async ({ userId, sessionId, role, content, subject, mode, metadata = {} }) => {
  const id = `msg-${randomUUID()}`;
  const createdAt = new Date().toISOString();
  if (pool) {
    await ensureAssistantTables();
    await pool.query(
      `INSERT INTO ai_assistant_messages (id, user_id, session_id, role, content, subject, mode, metadata)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8::jsonb)`,
      [id, userId, sessionId, role, content, subject || "", mode || "tutor", JSON.stringify(metadata)],
    );
  }
  return {
    id,
    sessionId,
    role,
    content,
    subject: subject || "",
    mode: mode || "tutor",
    metadata,
    createdAt,
  };
};

export const chatWithPersonalizedAssistant = async ({
  uid,
  message = "",
  sessionId = "",
  subject = "",
  mode = "tutor",
  imageFile = null,
}) => {
  const cleanMessage = String(message || "").trim();
  if (!cleanMessage && !imageFile?.buffer) {
    throw new Error("Please enter a question or upload an image to ask your S-Learn AI Assistant.");
  }

  const safeMode = VALID_ASSISTANT_MODES.has(mode) ? mode : "tutor";
  const activeSessionId = String(sessionId || "").trim() || `sess-${randomUUID()}`;

  const [context, historyData] = await Promise.all([
    getPersonalizedContext(uid),
    sessionId ? getAssistantHistory(uid, activeSessionId) : Promise.resolve({ messages: [] }),
  ]);

  const effectiveSubject =
    String(subject || "").trim() ||
    context.analytics.weakTopics[0]?.subject ||
    context.preferences.preferredSubjects[0] ||
    "";

  let imageDataUrl = null;
  if (imageFile?.buffer && String(imageFile.mimetype || "").toLowerCase().startsWith("image/")) {
    imageDataUrl = `data:${imageFile.mimetype};base64,${imageFile.buffer.toString("base64")}`;
  }

  const displayUserText =
    cleanMessage || (imageFile?.originalname ? `[Uploaded image: ${imageFile.originalname}] Please solve and explain this.` : "Please solve and explain this image.");

  // Ground with S-Learn's trained Schema v3 ML Knowledge Bank for syllabus accuracy
  let mlContext = null;
  try {
    mlContext = await assistWithLocalML({
      level: context.profile.level,
      subject: effectiveSubject,
      topic: "",
      query: cleanMessage || effectiveSubject || context.profile.level,
      count: 3,
    });
  } catch (err) {
    console.warn("Assistant ML grounding skipped:", err.message);
  }

  const recentTurns = (historyData.messages || []).slice(-10);
  const historyTranscript = recentTurns.length
    ? recentTurns
        .map((m) => `${m.role === "user" ? context.profile.username : "S-Learn AI"}: ${m.content.slice(0, 600)}`)
        .join("\n")
    : "(Start of new conversation)";

  const weakSummary = context.analytics.weakTopics.length
    ? context.analytics.weakTopics.map((w) => `${w.subject} — ${w.topic} (${w.accuracy}%)`).join("; ")
    : "None recorded yet";
  const strongSummary = context.analytics.strongTopics.length
    ? context.analytics.strongTopics.map((s) => `${s.subject} — ${s.topic} (${s.accuracy}%)`).join("; ")
    : "Building baseline";
  const scheduleSummary = context.analytics.upcomingTasks.length
    ? context.analytics.upcomingTasks.map((t) => `${t.subject} (${t.day} ${t.time})`).join("; ")
    : "No upcoming tasks scheduled yet";

  const mlNotes = Array.isArray(mlContext?.related_notes) ? mlContext.related_notes.slice(0, 2) : [];
  const mlQuestions = Array.isArray(mlContext?.related_questions) ? mlContext.related_questions.slice(0, 2) : [];
  const groundingBlock = [
    mlNotes.length
      ? `S-Learn Syllabus Passages:\n${mlNotes.map((n, i) => `${i + 1}. ${n.title}: ${n.content.slice(0, 360)}`).join("\n")}`
      : "",
    mlQuestions.length
      ? `Related GCE Questions:\n${mlQuestions.map((q, i) => `${i + 1}. Q: ${q.question_text} | A: ${q.answer}`).join("\n")}`
      : "",
  ]
    .filter(Boolean)
    .join("\n\n");

  const systemPrompt = [
    "You are the Personalized S-Learn AI Assistant for Cameroon GCE students.",
    MODE_GUIDE[safeMode],
    `Teaching style preference: ${LEARNING_STYLE_GUIDE[context.preferences.learningStyle]}`,
    `Response depth: ${context.preferences.responseDepth} (concise = short & punchy; balanced = thorough & clear; deep = comprehensive textbook detail).`,
    "Address the student directly in second person ('you', or by their first name naturally when helpful). NEVER refer to them in third person as 'the student'.",
    "Deliver concrete, accurate Cameroon GCE knowledge (formulas, OHADA entries, chemical equations, definitions, workings, historical dates) directly. Never tell them to go look it up elsewhere.",
    "Return strictly valid JSON.",
  ].join("\n");

  const userPrompt = `
STUDENT PROFILE (Personalize your coaching to this exact learner):
- Name: ${context.profile.username}
- Level & Stream: ${context.profile.level}${context.profile.specialty ? ` · ${context.profile.specialty}` : ""}
- Target Grade: Grade ${context.preferences.targetGrade} (${context.preferences.examSession})
- Preferred Subjects: ${context.preferences.preferredSubjects.length ? context.preferences.preferredSubjects.join(", ") : "Not specified"}
- Personal Focus Goal: ${context.preferences.focusGoal || "Excel in Cameroon GCE"}
- Progress: ${context.profile.lessonsCompleted} lessons completed, ${context.profile.topicsStudied} topics studied, overall accuracy ${context.analytics.overallAccuracy !== null ? `${context.analytics.overallAccuracy}%` : "not yet measured"}
- Weak Topics Needing Focus: ${weakSummary}
- Strong Topics: ${strongSummary}
- Upcoming Study Schedule: ${scheduleSummary}

ACTIVE CONTEXT:
- Mode: ${safeMode}
- Subject Focus: ${effectiveSubject || mlContext?.predicted_subject || "General GCE"}

RECENT CONVERSATION HISTORY:
${historyTranscript}

${groundingBlock ? `SYLLABUS GROUNDING (use when relevant):\n${groundingBlock}\n` : ""}
CURRENT STUDENT MESSAGE:
"${displayUserText}"
${imageDataUrl ? "\n[An image of the student's question/work is attached — read every equation, diagram, or text in it carefully before answering.]" : ""}

Return strictly valid JSON in this exact shape:
{
  "reply": "Direct, personalized explanation/coaching in clean markdown (paragraphs, numbered steps, or bullet lists).",
  "keyPoints": ["Concise takeaway 1", "Concise takeaway 2", "Concise takeaway 3"],
  "practiceQuestion": {
    "question": "Optional 1 quick self-check GCE question tailored to what was just discussed (or empty string if not applicable)",
    "answer": "Complete correct answer to that self-check question"
  },
  "suggestedFollowUps": ["Short follow-up prompt 1", "Short follow-up prompt 2", "Short follow-up prompt 3"],
  "recommendedAction": {
    "label": "Short action button label (e.g., Practice Chemistry Pre-GCE)",
    "route": "/exam/pre-gce | /exam/quiz-engine | /exam/model-answers | /exam/mark-answers | /learn | /gce-papers | /schedule",
    "subject": "${effectiveSubject || mlContext?.predicted_subject || ""}",
    "topic": "Specific syllabus topic if relevant"
  }
}
`.trim();

  // Save user message first so conversation history stays consistent
  const savedUserMessage = await persistMessage({
    userId: uid,
    sessionId: activeSessionId,
    role: "user",
    content: displayUserText,
    subject: effectiveSubject,
    mode: safeMode,
    metadata: imageFile?.originalname ? { hasImage: true, fileName: imageFile.originalname } : {},
  });

  let assistantPayload = null;
  let engine = "Gemini AI";

  try {
    const raw = await createGeminiJsonInteraction({
      systemPrompt,
      userPrompt,
      imageDataUrl,
      maxTokens: context.preferences.responseDepth === "deep" ? 3200 : 2200,
    });
    const parsed = parseJsonSafe(raw);
    if (parsed && String(parsed.reply || "").trim()) {
      const pq = parsed.practiceQuestion && typeof parsed.practiceQuestion === "object"
        ? {
            question: String(parsed.practiceQuestion.question || "").trim(),
            answer: String(parsed.practiceQuestion.answer || "").trim(),
          }
        : null;
      assistantPayload = {
        reply: String(parsed.reply).trim(),
        keyPoints: Array.isArray(parsed.keyPoints)
          ? parsed.keyPoints.map(String).filter(Boolean).slice(0, 5)
          : [],
        practiceQuestion: pq && pq.question && pq.answer ? pq : null,
        suggestedFollowUps: Array.isArray(parsed.suggestedFollowUps)
          ? parsed.suggestedFollowUps.map(String).filter(Boolean).slice(0, 3)
          : [],
        recommendedAction: sanitizeRecommendedAction(parsed.recommendedAction),
      };
    }
  } catch (err) {
    console.warn("Personalized Gemini Assistant failed, falling back to local ML knowledge:", err.message);
  }

  // Fallback to S-Learn's trained ML Knowledge Bank so the assistant always gives real study help
  if (!assistantPayload) {
    engine = "S-Learn ML Fallback";
    const topNote = mlNotes[0];
    const topQ = mlQuestions[0];
    const fallbackReply = topNote
      ? `Hi ${context.profile.username} — here is the key ${effectiveSubject || mlContext?.predicted_subject || context.profile.level} syllabus knowledge for your question:\n\n**${topNote.title}**\n${topNote.content}`
      : topQ
        ? `Hi ${context.profile.username} — here is a directly related ${context.profile.level} GCE item:\n\n**Question:** ${topQ.question_text}\n**Answer:** ${topQ.answer}${topQ.explanation ? `\n\n${topQ.explanation}` : ""}`
        : `Hi ${context.profile.username}, I'm ready to help with your ${context.profile.level} ${effectiveSubject || "GCE"} revision. Tell me the specific topic, equation, or past-paper question you're working on and we'll break it down step by step.`;

    assistantPayload = {
      reply: fallbackReply,
      keyPoints: mlNotes.slice(0, 2).map((n) => `${n.title}: ${String(n.content || "").slice(0, 140)}`),
      practiceQuestion: topQ
        ? { question: topQ.question_text, answer: `${topQ.answer}${topQ.explanation ? ` — ${topQ.explanation}` : ""}` }
        : null,
      suggestedFollowUps: [
        `Give me a practice question on ${effectiveSubject || "this topic"}`,
        `Create a quick revision checklist for ${context.profile.level}`,
      ],
      recommendedAction: effectiveSubject
        ? {
            label: `Practice ${effectiveSubject} Pre-GCE`,
            route: "/exam/pre-gce",
            subject: effectiveSubject,
            topic: "",
          }
        : {
            label: "Open Curated Study Notes",
            route: "/learn",
            subject: "",
            topic: "",
          },
    };
  }

  const savedAssistantMessage = await persistMessage({
    userId: uid,
    sessionId: activeSessionId,
    role: "assistant",
    content: assistantPayload.reply,
    subject: effectiveSubject || mlContext?.predicted_subject || "",
    mode: safeMode,
    metadata: {
      engine,
      keyPoints: assistantPayload.keyPoints,
      practiceQuestion: assistantPayload.practiceQuestion,
      suggestedFollowUps: assistantPayload.suggestedFollowUps,
      recommendedAction: assistantPayload.recommendedAction,
    },
  });

  return {
    sessionId: activeSessionId,
    engine,
    userMessage: savedUserMessage,
    assistantMessage: savedAssistantMessage,
  };
};
