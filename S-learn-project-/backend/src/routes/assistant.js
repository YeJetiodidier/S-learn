import express from "express";
import multer from "multer";
import { requireFirebaseUser } from "./appData.js";
import {
  getPersonalizedContext,
  saveAssistantPreferences,
  listAssistantSessions,
  getAssistantHistory,
  deleteAssistantSession,
  chatWithPersonalizedAssistant,
} from "../services/assistantService.js";

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
});

router.use(requireFirebaseUser);

// GET /api/assistant/context
router.get("/context", async (req, res, next) => {
  try {
    const context = await getPersonalizedContext(req.user.uid);
    res.json(context);
  } catch (err) {
    next(err);
  }
});

// PUT /api/assistant/preferences
router.put("/preferences", async (req, res, next) => {
  try {
    const preferences = await saveAssistantPreferences(req.user.uid, req.body || {});
    res.json({ preferences });
  } catch (err) {
    next(err);
  }
});

// GET /api/assistant/sessions
router.get("/sessions", async (req, res, next) => {
  try {
    const sessions = await listAssistantSessions(req.user.uid);
    res.json({ sessions });
  } catch (err) {
    next(err);
  }
});

// GET /api/assistant/history?sessionId=...
router.get("/history", async (req, res, next) => {
  try {
    const data = await getAssistantHistory(req.user.uid, req.query.sessionId || "");
    res.json(data);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/assistant/sessions/:sessionId
router.delete("/sessions/:sessionId", async (req, res, next) => {
  try {
    await deleteAssistantSession(req.user.uid, req.params.sessionId);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

// POST /api/assistant/chat (accepts JSON or multipart/form-data with optional "image" field)
router.post("/chat", upload.single("image"), async (req, res, next) => {
  try {
    const { message, sessionId, subject, mode } = req.body || {};
    if (!String(message || "").trim() && !req.file) {
      return res.status(400).json({
        error: "Please enter a question or attach a photo to ask your S-Learn AI Assistant.",
      });
    }
    const result = await chatWithPersonalizedAssistant({
      uid: req.user.uid,
      message: message || "",
      sessionId: sessionId || "",
      subject: subject || "",
      mode: mode || "tutor",
      imageFile: req.file || null,
    });
    res.json(result);
  } catch (err) {
    next(err);
  }
});

export default router;
