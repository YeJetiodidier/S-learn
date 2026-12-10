import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import StatusBanner from "../components/StatusBanner";
import { getSubjectsForLevel } from "../data/syllabusCatalog";
import { backendFormRequest, backendRequest } from "../firebase/apiClient";
import { getFriendlyErrorMessage } from "../utils/friendlyError";
import "../dashboard.css";
import "./assistant.css";

const ASSISTANT_MODES = [
  { id: "tutor", icon: "🧠", label: "Tutor", desc: "Explain concepts in your style" },
  { id: "study_plan", icon: "🗺️", label: "Study Plan", desc: "Personalized revision roadmap" },
  { id: "exam_coach", icon: "🎯", label: "Exam Coach", desc: "GCE questions & mark schemes" },
  { id: "homework_help", icon: "📸", label: "Solve Problem", desc: "Step-by-step text or photo solver" },
];

const LEARNING_STYLE_OPTIONS = [
  { id: "step_by_step", label: "Step-by-Step Walkthroughs" },
  { id: "visual_examples", label: "Real-World Examples & Analogies" },
  { id: "exam_drills", label: "GCE Examiner & Mark-Scheme Focus" },
  { id: "concise", label: "Short High-Yield Summaries" },
];

const DEPTH_OPTIONS = [
  { id: "concise", label: "Concise" },
  { id: "balanced", label: "Balanced" },
  { id: "deep", label: "Deep Dive" },
];

const GRADE_OPTIONS = ["A", "B", "C"];

const renderInlineFormatting = (text) => {
  const parts = String(text || "").split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return <code key={idx} className="ai-inline-code">{part.slice(1, -1)}</code>;
    }
    return part;
  });
};

const FormattedReply = ({ text }) => {
  const blocks = String(text || "").split(/\n{2,}/).filter((b) => b.trim());
  return (
    <div className="ai-reply-body">
      {blocks.map((block, bIdx) => {
        const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
        const isBulletList = lines.length > 0 && lines.every((l) => /^[-*•]\s+/.test(l));
        const isOrderedList = lines.length > 0 && lines.every((l) => /^\d+[.)]\s+/.test(l));

        if (isBulletList) {
          return (
            <ul key={bIdx} className="ai-reply-list">
              {lines.map((line, lIdx) => (
                <li key={lIdx}>{renderInlineFormatting(line.replace(/^[-*•]\s+/, ""))}</li>
              ))}
            </ul>
          );
        }

        if (isOrderedList) {
          return (
            <ol key={bIdx} className="ai-reply-list ordered">
              {lines.map((line, lIdx) => (
                <li key={lIdx}>{renderInlineFormatting(line.replace(/^\d+[.)]\s+/, ""))}</li>
              ))}
            </ol>
          );
        }

        if (lines.length === 1 && /^#{1,3}\s+/.test(lines[0])) {
          return (
            <h4 key={bIdx} className="ai-reply-heading">
              {renderInlineFormatting(lines[0].replace(/^#{1,3}\s+/, ""))}
            </h4>
          );
        }

        return (
          <p key={bIdx} className="ai-reply-paragraph">
            {lines.map((line, lIdx) => (
              <span key={lIdx}>
                {lIdx > 0 && <br />}
                {renderInlineFormatting(line)}
              </span>
            ))}
          </p>
        );
      })}
    </div>
  );
};

function AssistantPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialSubject = location.state?.subject || "";
  const initialPrompt = location.state?.prompt || "";

  const [context, setContext] = useState(null);
  const [loadingContext, setLoadingContext] = useState(true);
  const [messages, setMessages] = useState([]);
  const [sessionId, setSessionId] = useState("");
  const [sessions, setSessions] = useState([]);
  const [mode, setMode] = useState("tutor");
  const [subject, setSubject] = useState(initialSubject);
  const [inputText, setInputText] = useState(initialPrompt);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [sending, setSending] = useState(false);
  const [banner, setBanner] = useState({ type: "", text: "" });
  const [revealedAnswers, setRevealedAnswers] = useState({});

  const [showPrefsPanel, setShowPrefsPanel] = useState(false);
  const [showHistoryPanel, setShowHistoryPanel] = useState(false);
  const [savingPrefs, setSavingPrefs] = useState(false);
  const [prefForm, setPrefForm] = useState({
    learningStyle: "step_by_step",
    targetGrade: "A",
    examSession: "June GCE",
    preferredSubjects: [],
    focusGoal: "",
    responseDepth: "balanced",
  });

  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const studentLevel = context?.profile?.level || "O-Level";
  const subjectOptions = useMemo(() => {
    const list = getSubjectsForLevel(studentLevel);
    return list.map((s) => s.name);
  }, [studentLevel]);

  const loadContextAndLatest = useCallback(async () => {
    setLoadingContext(true);
    try {
      const ctx = await backendRequest("/api/assistant/context");
      setContext(ctx);
      setSessions(Array.isArray(ctx.sessions) ? ctx.sessions : []);
      if (ctx.preferences) {
        setPrefForm({
          learningStyle: ctx.preferences.learningStyle || "step_by_step",
          targetGrade: ctx.preferences.targetGrade || "A",
          examSession: ctx.preferences.examSession || "June GCE",
          preferredSubjects: Array.isArray(ctx.preferences.preferredSubjects)
            ? ctx.preferences.preferredSubjects
            : [],
          focusGoal: ctx.preferences.focusGoal || "",
          responseDepth: ctx.preferences.responseDepth || "balanced",
        });
      }
      if (!initialSubject && ctx.preferences?.preferredSubjects?.[0]) {
        setSubject((prev) => prev || ctx.preferences.preferredSubjects[0]);
      }

      if (ctx.sessions?.length > 0 && !initialPrompt) {
        const latestId = ctx.sessions[0].sessionId;
        const hist = await backendRequest(
          `/api/assistant/history?sessionId=${encodeURIComponent(latestId)}`,
        );
        setSessionId(hist.sessionId || latestId);
        setMessages(Array.isArray(hist.messages) ? hist.messages : []);
      }
    } catch (err) {
      setBanner({ type: "error", text: getFriendlyErrorMessage(err) });
    } finally {
      setLoadingContext(false);
    }
  }, [initialPrompt, initialSubject]);

  useEffect(() => {
    loadContextAndLatest();
  }, [loadContextAndLatest]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  const handleOpenSession = async (targetSessionId) => {
    try {
      const hist = await backendRequest(
        `/api/assistant/history?sessionId=${encodeURIComponent(targetSessionId)}`,
      );
      setSessionId(hist.sessionId || targetSessionId);
      setMessages(Array.isArray(hist.messages) ? hist.messages : []);
      setShowHistoryPanel(false);
      setBanner({ type: "", text: "" });
    } catch (err) {
      setBanner({ type: "error", text: getFriendlyErrorMessage(err) });
    }
  };

  const handleDeleteSession = async (targetSessionId, event) => {
    event.stopPropagation();
    try {
      await backendRequest(`/api/assistant/sessions/${encodeURIComponent(targetSessionId)}`, {
        method: "DELETE",
      });
      setSessions((prev) => prev.filter((s) => s.sessionId !== targetSessionId));
      if (sessionId === targetSessionId) {
        setSessionId("");
        setMessages([]);
      }
    } catch (err) {
      setBanner({ type: "error", text: getFriendlyErrorMessage(err) });
    }
  };

  const handleNewChat = () => {
    setSessionId("");
    setMessages([]);
    setShowHistoryPanel(false);
    setBanner({ type: "", text: "" });
  };

  const handleImagePick = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setBanner({ type: "error", text: "Please choose an image file (JPG, PNG, or WebP)." });
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setBanner({ type: "error", text: "Image is too large. Please keep it under 8 MB." });
      return;
    }
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setMode("homework_help");
    setBanner({ type: "", text: "" });
  };

  const clearAttachedImage = () => {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImageFile(null);
    setImagePreview("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSend = async ({ overrideText, overrideMode, overrideSubject } = {}) => {
    const textToSend = (overrideText ?? inputText).trim();
    const activeMode = overrideMode || mode;
    const activeSubject = overrideSubject !== undefined ? overrideSubject : subject;

    if (!textToSend && !imageFile) return;
    if (sending) return;

    setSending(true);
    setBanner({ type: "", text: "" });
    if (overrideMode) setMode(overrideMode);
    if (overrideSubject !== undefined) setSubject(overrideSubject);

    const optimisticUser = {
      id: `temp-${Date.now()}`,
      role: "user",
      content:
        textToSend ||
        (imageFile ? `[Attached photo: ${imageFile.name}] Please solve and explain this.` : ""),
      subject: activeSubject,
      mode: activeMode,
      metadata: imageFile ? { hasImage: true, fileName: imageFile.name } : {},
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, optimisticUser]);
    setInputText("");

    try {
      let data;
      if (imageFile) {
        const formData = new FormData();
        formData.append("message", textToSend);
        formData.append("sessionId", sessionId);
        formData.append("subject", activeSubject);
        formData.append("mode", activeMode);
        formData.append("image", imageFile);
        data = await backendFormRequest("/api/assistant/chat", formData);
        clearAttachedImage();
      } else {
        data = await backendRequest("/api/assistant/chat", {
          method: "POST",
          body: {
            message: textToSend,
            sessionId,
            subject: activeSubject,
            mode: activeMode,
          },
        });
      }

      const nextSessionId = data.sessionId || sessionId;
      setSessionId(nextSessionId);
      setMessages((prev) => [
        ...prev.filter((m) => m.id !== optimisticUser.id),
        data.userMessage || optimisticUser,
        data.assistantMessage,
      ]);

      // Refresh sessions list quietly in background
      backendRequest("/api/assistant/sessions")
        .then((res) => {
          if (Array.isArray(res?.sessions)) setSessions(res.sessions);
        })
        .catch(() => {});
    } catch (err) {
      setMessages((prev) => prev.filter((m) => m.id !== optimisticUser.id));
      setInputText(textToSend);
      setBanner({ type: "error", text: getFriendlyErrorMessage(err) });
    } finally {
      setSending(false);
    }
  };

  const handleSavePreferences = async (event) => {
    event.preventDefault();
    setSavingPrefs(true);
    setBanner({ type: "", text: "" });
    try {
      const res = await backendRequest("/api/assistant/preferences", {
        method: "PUT",
        body: prefForm,
      });
      if (res?.preferences) {
        setContext((prev) => (prev ? { ...prev, preferences: res.preferences } : prev));
      }
      // Refresh suggestions with new preferences
      const refreshed = await backendRequest("/api/assistant/context");
      setContext(refreshed);
      setShowPrefsPanel(false);
      setBanner({ type: "success", text: "Your AI learning preferences have been saved!" });
    } catch (err) {
      setBanner({ type: "error", text: getFriendlyErrorMessage(err) });
    } finally {
      setSavingPrefs(false);
    }
  };

  const togglePreferredSubject = (subjName) => {
    setPrefForm((prev) => {
      const exists = prev.preferredSubjects.includes(subjName);
      if (exists) {
        return {
          ...prev,
          preferredSubjects: prev.preferredSubjects.filter((s) => s !== subjName),
        };
      }
      if (prev.preferredSubjects.length >= 8) return prev;
      return { ...prev, preferredSubjects: [...prev.preferredSubjects, subjName] };
    });
  };

  const handleRecommendedAction = (action) => {
    if (!action?.route) return;
    navigate(action.route, {
      state: {
        level: studentLevel,
        subject: action.subject || subject || "",
        topic: action.topic || "",
      },
    });
  };

  const profile = context?.profile;
  const analytics = context?.analytics;
  const suggestedPrompts = context?.suggestedPrompts || [];

  return (
    <div className="db-layout">
      <Sidebar />

      <main className="db-main ai-page-main">
        {/* TOP PERSONALIZED HEADER */}
        <header className="ai-header-card">
          <div className="ai-header-top">
            <div className="ai-brand-row">
              <div className="ai-avatar-badge" aria-hidden="true">
                ✨
              </div>
              <div>
                <h1 className="ai-title">S-Learn AI Assistant</h1>
                <p className="ai-subtitle">
                  {profile
                    ? `Personalized for ${profile.username} · ${profile.level}${
                        profile.specialty ? ` (${profile.specialty})` : ""
                      } · Target Grade ${prefForm.targetGrade}`
                    : "Your personalized Cameroon GCE tutor powered by Gemini AI"}
                </p>
              </div>
            </div>

            <div className="ai-header-actions">
              <button type="button" className="ai-action-btn" onClick={handleNewChat}>
                + New Chat
              </button>
              <button
                type="button"
                className={`ai-action-btn ${showHistoryPanel ? "active" : ""}`}
                onClick={() => {
                  setShowHistoryPanel((v) => !v);
                  setShowPrefsPanel(false);
                }}
              >
                🕘 History ({sessions.length})
              </button>
              <button
                type="button"
                className={`ai-action-btn primary ${showPrefsPanel ? "active" : ""}`}
                onClick={() => {
                  setShowPrefsPanel((v) => !v);
                  setShowHistoryPanel(false);
                }}
              >
                ⚙️ Personalize AI
              </button>
            </div>
          </div>

          {/* LIVE STUDENT TELEMETRY PILLS */}
          {analytics && (
            <div className="ai-telemetry-bar">
              <span className="ai-telemetry-pill">
                📊 Accuracy:{" "}
                <strong>
                  {analytics.overallAccuracy !== null ? `${analytics.overallAccuracy}%` : "New"}
                </strong>
              </span>
              <span className="ai-telemetry-pill">
                🎓 Mode:{" "}
                <strong>
                  {LEARNING_STYLE_OPTIONS.find((s) => s.id === prefForm.learningStyle)?.label ||
                    "Step-by-Step"}
                </strong>
              </span>
              {analytics.weakTopics?.length > 0 && (
                <button
                  type="button"
                  className="ai-telemetry-pill weak"
                  onClick={() => {
                    const topWeak = analytics.weakTopics[0];
                    handleSend({
                      overrideText: `Help me improve my weak topic "${topWeak.topic}" in ${topWeak.subject} (currently ${topWeak.accuracy}%). Explain it clearly and test me.`,
                      overrideMode: "tutor",
                      overrideSubject: topWeak.subject,
                    });
                  }}
                >
                  ⚡ Focus Weak Topic: <strong>{analytics.weakTopics[0].topic}</strong> (
                  {analytics.weakTopics[0].accuracy}%)
                </button>
              )}
              {analytics.upcomingTasks?.length > 0 && (
                <span className="ai-telemetry-pill">
                  📅 Next: <strong>{analytics.upcomingTasks[0].subject}</strong> (
                  {analytics.upcomingTasks[0].day})
                </span>
              )}
            </div>
          )}
        </header>

        {banner.text && (
          <StatusBanner
            type={banner.type}
            message={banner.text}
            onDismiss={() => setBanner({ type: "", text: "" })}
          />
        )}

        {/* PERSONALIZATION PREFERENCES DRAWER */}
        {showPrefsPanel && (
          <section className="ai-panel-card">
            <div className="ai-panel-head">
              <h2>Personalize Your S-Learn AI Tutor</h2>
              <button
                type="button"
                className="ai-close-btn"
                onClick={() => setShowPrefsPanel(false)}
                aria-label="Close personalization panel"
              >
                ✕
              </button>
            </div>
            <form className="ai-prefs-form" onSubmit={handleSavePreferences}>
              <div className="ai-prefs-grid">
                <label className="ai-field">
                  <span>Teaching Style</span>
                  <select
                    value={prefForm.learningStyle}
                    onChange={(e) =>
                      setPrefForm((prev) => ({ ...prev, learningStyle: e.target.value }))
                    }
                  >
                    {LEARNING_STYLE_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="ai-field">
                  <span>Target GCE Grade</span>
                  <div className="ai-segmented">
                    {GRADE_OPTIONS.map((g) => (
                      <button
                        key={g}
                        type="button"
                        className={prefForm.targetGrade === g ? "active" : ""}
                        onClick={() => setPrefForm((prev) => ({ ...prev, targetGrade: g }))}
                      >
                        Grade {g}
                      </button>
                    ))}
                  </div>
                </label>

                <label className="ai-field">
                  <span>Response Depth</span>
                  <div className="ai-segmented">
                    {DEPTH_OPTIONS.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        className={prefForm.responseDepth === d.id ? "active" : ""}
                        onClick={() => setPrefForm((prev) => ({ ...prev, responseDepth: d.id }))}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </label>

                <label className="ai-field">
                  <span>Target Exam Session</span>
                  <input
                    type="text"
                    value={prefForm.examSession}
                    placeholder="e.g. June 2027 GCE"
                    onChange={(e) =>
                      setPrefForm((prev) => ({ ...prev, examSession: e.target.value }))
                    }
                  />
                </label>
              </div>

              <label className="ai-field">
                <span>Personal Study Goal</span>
                <input
                  type="text"
                  value={prefForm.focusGoal}
                  placeholder="e.g. Master Organic Chemistry, Mechanics calculations, and Paper 2 essays"
                  onChange={(e) => setPrefForm((prev) => ({ ...prev, focusGoal: e.target.value }))}
                />
              </label>

              <div className="ai-field">
                <span>Priority Subjects (pick up to 8)</span>
                <div className="ai-subject-chips">
                  {subjectOptions.map((name) => {
                    const selected = prefForm.preferredSubjects.includes(name);
                    return (
                      <button
                        key={name}
                        type="button"
                        className={`ai-chip-toggle ${selected ? "selected" : ""}`}
                        onClick={() => togglePreferredSubject(name)}
                      >
                        {selected ? "✓ " : "+ "}
                        {name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="ai-prefs-footer">
                <button
                  type="button"
                  className="ai-action-btn"
                  onClick={() => setShowPrefsPanel(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="ai-action-btn primary" disabled={savingPrefs}>
                  {savingPrefs ? "Saving…" : "Save Personalization"}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* SESSION HISTORY DRAWER */}
        {showHistoryPanel && (
          <section className="ai-panel-card">
            <div className="ai-panel-head">
              <h2>Recent Study Conversations</h2>
              <button
                type="button"
                className="ai-close-btn"
                onClick={() => setShowHistoryPanel(false)}
                aria-label="Close history panel"
              >
                ✕
              </button>
            </div>
            {sessions.length === 0 ? (
              <p className="ai-empty-note">
                No previous conversations yet. Ask your first question below!
              </p>
            ) : (
              <div className="ai-session-list">
                {sessions.map((s) => (
                  <div
                    key={s.sessionId}
                    role="button"
                    tabIndex={0}
                    className={`ai-session-item ${s.sessionId === sessionId ? "active" : ""}`}
                    onClick={() => handleOpenSession(s.sessionId)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") handleOpenSession(s.sessionId);
                    }}
                  >
                    <div className="ai-session-info">
                      <span className="ai-session-title">{s.title}</span>
                      <span className="ai-session-meta">
                        {s.subject || "General GCE"} · {s.messageCount} msgs
                      </span>
                    </div>
                    <button
                      type="button"
                      className="ai-session-del"
                      title="Delete conversation"
                      onClick={(e) => handleDeleteSession(s.sessionId, e)}
                    >
                      🗑
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* MODE & SUBJECT TOOLBAR */}
        <section className="ai-controls-bar">
          <div className="ai-mode-tabs" role="tablist" aria-label="Assistant mode">
            {ASSISTANT_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={mode === m.id}
                className={`ai-mode-tab ${mode === m.id ? "active" : ""}`}
                onClick={() => setMode(m.id)}
                title={m.desc}
              >
                <span>{m.icon}</span>
                <span>{m.label}</span>
              </button>
            ))}
          </div>

          <div className="ai-subject-select-wrap">
            <label htmlFor="ai-subject-select" className="sr-only">
              Subject focus
            </label>
            <select
              id="ai-subject-select"
              className="ai-subject-select"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            >
              <option value="">Auto-detect Subject</option>
              {subjectOptions.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* CHAT STREAM */}
        <section className="ai-chat-surface" aria-live="polite">
          {loadingContext ? (
            <div className="ai-loading-state">Loading your personalized GCE study profile…</div>
          ) : messages.length === 0 ? (
            <div className="ai-welcome-box">
              <div className="ai-welcome-icon">✨</div>
              <h2>
                Hi {profile?.username || "there"} — what are we mastering today?
              </h2>
              <p>
                I know your {studentLevel} profile
                {analytics?.weakTopics?.length
                  ? `, your recent exam weak areas (${analytics.weakTopics
                      .map((w) => w.topic)
                      .slice(0, 2)
                      .join(", ")})`
                  : ""}
                , and your study schedule. Ask any GCE question, snap a photo of a homework problem,
                or pick a personalized starter below:
              </p>

              <div className="ai-starter-grid">
                {suggestedPrompts.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="ai-starter-card"
                    onClick={() =>
                      handleSend({
                        overrideText: item.prompt,
                        overrideMode: item.mode,
                        overrideSubject: item.subject,
                      })
                    }
                  >
                    <span className="ai-starter-badge">
                      {ASSISTANT_MODES.find((m) => m.id === item.mode)?.icon || "✨"}{" "}
                      {item.subject || "GCE"}
                    </span>
                    <span className="ai-starter-label">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="ai-messages-list">
              {messages.map((msg, idx) => {
                const isUser = msg.role === "user";
                const meta = msg.metadata || {};
                const isLatestAssistant = !isUser && idx === messages.length - 1;
                const pq = meta.practiceQuestion;
                const answerVisible = Boolean(revealedAnswers[msg.id]);

                return (
                  <article
                    key={msg.id || idx}
                    className={`ai-msg-row ${isUser ? "user" : "assistant"}`}
                  >
                    <div className={`ai-msg-bubble ${isUser ? "user" : "assistant"}`}>
                      <div className="ai-msg-meta-row">
                        <span className="ai-msg-sender">
                          {isUser ? profile?.username || "You" : "✨ S-Learn AI"}
                        </span>
                        {msg.subject && <span className="ai-msg-tag">{msg.subject}</span>}
                        {!isUser && meta.engine && (
                          <span className="ai-msg-engine">{meta.engine}</span>
                        )}
                      </div>

                      {isUser ? (
                        <p className="ai-user-text">{msg.content}</p>
                      ) : (
                        <FormattedReply text={msg.content} />
                      )}

                      {!isUser && Array.isArray(meta.keyPoints) && meta.keyPoints.length > 0 && (
                        <div className="ai-keypoints-box">
                          <div className="ai-box-label">KEY TAKEAWAYS</div>
                          <ul>
                            {meta.keyPoints.map((pt, pIdx) => (
                              <li key={pIdx}>{renderInlineFormatting(pt)}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {!isUser && pq?.question && (
                        <div className="ai-check-box">
                          <div className="ai-box-label">QUICK SELF-CHECK</div>
                          <p className="ai-check-q">{renderInlineFormatting(pq.question)}</p>
                          <button
                            type="button"
                            className="ai-reveal-btn"
                            onClick={() =>
                              setRevealedAnswers((prev) => ({
                                ...prev,
                                [msg.id]: !prev[msg.id],
                              }))
                            }
                          >
                            {answerVisible ? "Hide Model Answer" : "Reveal Model Answer"}
                          </button>
                          {answerVisible && (
                            <div className="ai-check-a">
                              <strong>Answer:</strong> {renderInlineFormatting(pq.answer)}
                            </div>
                          )}
                        </div>
                      )}

                      {!isUser && meta.recommendedAction?.route && (
                        <div className="ai-deep-action-wrap">
                          <button
                            type="button"
                            className="ai-deep-action-btn"
                            onClick={() => handleRecommendedAction(meta.recommendedAction)}
                          >
                            {meta.recommendedAction.label} →
                          </button>
                        </div>
                      )}

                      {isLatestAssistant &&
                        Array.isArray(meta.suggestedFollowUps) &&
                        meta.suggestedFollowUps.length > 0 && (
                          <div className="ai-followup-row">
                            {meta.suggestedFollowUps.map((fup, fIdx) => (
                              <button
                                key={fIdx}
                                type="button"
                                className="ai-followup-chip"
                                disabled={sending}
                                onClick={() => handleSend({ overrideText: fup })}
                              >
                                {fup}
                              </button>
                            ))}
                          </div>
                        )}
                    </div>
                  </article>
                );
              })}

              {sending && (
                <div className="ai-msg-row assistant">
                  <div className="ai-msg-bubble assistant ai-typing-bubble">
                    <span className="ai-typing-dot" />
                    <span className="ai-typing-dot" />
                    <span className="ai-typing-dot" />
                    <span className="ai-typing-label">
                      Crafting your personalized GCE response…
                    </span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </section>

        {/* COMPOSER BAR */}
        <form
          className="ai-composer-card"
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
        >
          {imagePreview && (
            <div className="ai-image-preview-bar">
              <img src={imagePreview} alt="Attached homework preview" className="ai-thumb" />
              <span className="ai-thumb-name">{imageFile?.name}</span>
              <button
                type="button"
                className="ai-thumb-remove"
                onClick={clearAttachedImage}
                aria-label="Remove attached image"
              >
                ✕
              </button>
            </div>
          )}

          <div className="ai-composer-row">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="ai-hidden-file"
              onChange={handleImagePick}
            />
            <button
              type="button"
              className="ai-attach-btn"
              title="Attach photo of a question or equation"
              aria-label="Attach photo of a question"
              onClick={() => fileInputRef.current?.click()}
              disabled={sending}
            >
              📷
            </button>

            <textarea
              className="ai-composer-input"
              rows={1}
              value={inputText}
              placeholder={
                mode === "homework_help"
                  ? "Paste a problem or attach a photo to solve step by step…"
                  : mode === "study_plan"
                    ? "Ask for a custom GCE revision schedule or weekly target…"
                    : "Ask your personalized S-Learn AI tutor anything…"
              }
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              disabled={sending}
            />

            <button
              type="submit"
              className="ai-send-btn"
              disabled={sending || (!inputText.trim() && !imageFile)}
            >
              {sending ? "…" : "Send"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default AssistantPage;
