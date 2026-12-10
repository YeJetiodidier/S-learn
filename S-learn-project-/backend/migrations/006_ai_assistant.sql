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

CREATE INDEX IF NOT EXISTS ai_assistant_messages_user_session_idx
    ON ai_assistant_messages (user_id, session_id, created_at ASC);

CREATE INDEX IF NOT EXISTS ai_assistant_messages_user_created_idx
    ON ai_assistant_messages (user_id, created_at DESC);
