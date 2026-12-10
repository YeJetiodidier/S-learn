// Official @google/genai Interactions API client wrapper for S-Learn.
import { GoogleGenAI } from "@google/genai";

export const DEFAULT_GEMINI_MODEL = "gemini-4-hydrogen";
export const FALLBACK_GEMINI_MODELS = ["gemini-3.5-flash-lite", "gemini-4-neon"];

const DEPRECATED_MODEL_RE = /^(?:gemini-(?:1\.5|2\.0|2\.5)-|gemini-4-argon$)/i;

let cachedKey = "";
let cachedClient = null;
let warnedDeprecatedModel = "";
const modelCooldownUntil = new Map();
const TRANSIENT_COOLDOWN_MS = 2 * 60 * 1000;

export const resetGeminiCooldowns = () => {
  modelCooldownUntil.clear();
};

export const resolveGeminiModel = (rawModel = process.env.GEMINI_MODEL) => {
  const configured = String(rawModel || "").trim();
  if (!configured) return DEFAULT_GEMINI_MODEL;
  if (DEPRECATED_MODEL_RE.test(configured)) {
    if (warnedDeprecatedModel !== configured) {
      warnedDeprecatedModel = configured;
      console.warn(
        `Configured GEMINI_MODEL "${configured}" is deprecated; substituting "${DEFAULT_GEMINI_MODEL}".`,
      );
    }
    return DEFAULT_GEMINI_MODEL;
  }
  return configured;
};

export const getGeminiModelCandidates = (primaryModel = resolveGeminiModel(), now = Date.now()) => {
  const seen = new Set();
  const available = [];
  const coolingDown = [];
  for (const name of [primaryModel, ...FALLBACK_GEMINI_MODELS]) {
    const clean = String(name || "").trim();
    if (clean && !seen.has(clean)) {
      seen.add(clean);
      const until = modelCooldownUntil.get(clean) || 0;
      if (until > now) {
        coolingDown.push(clean);
      } else {
        available.push(clean);
      }
    }
  }
  return [...available, ...coolingDown];
};

export const isTransientGeminiError = (err) => {
  const status = Number(err?.status || err?.statusCode || 0);
  if ([429, 500, 502, 503, 504].includes(status)) return true;
  const msg = String(err?.message || "").toLowerCase();
  return (
    msg.includes("high demand") ||
    msg.includes("temporarily unavailable") ||
    msg.includes("overloaded") ||
    msg.includes("503") ||
    msg.includes("unavailable")
  );
};

export const getGeminiClient = (apiKey = process.env.GEMINI_API_KEY) => {
  const key = String(apiKey || "").trim();
  if (!key) return null;
  if (cachedClient && cachedKey === key) return cachedClient;
  cachedKey = key;
  cachedClient = new GoogleGenAI({ apiKey: key });
  return cachedClient;
};

/**
 * Call Gemini using the official Interactions API and return raw JSON text.
 * Automatically falls back to secondary current Gemini models on transient 503/high-demand errors.
 */
export const createGeminiJsonInteraction = async ({
  systemPrompt = "",
  userPrompt,
  imageDataUrl = null,
  maxTokens = 2800,
  model = resolveGeminiModel(),
}) => {
  const client = getGeminiClient();
  if (!client) return null;

  let input = userPrompt;
  if (imageDataUrl && imageDataUrl.includes(",")) {
    const [meta, base64] = imageDataUrl.split(",");
    const mimeMatch = meta.match(/data:([^;]+);base64/);
    input = [
      { type: "text", text: userPrompt },
      {
        type: "image",
        data: base64,
        mime_type: mimeMatch ? mimeMatch[1] : "image/jpeg",
      },
    ];
  }

  const candidates = getGeminiModelCandidates(model);
  let lastError = null;

  for (let i = 0; i < candidates.length; i++) {
    const candidateModel = candidates[i];
    const params = {
      model: candidateModel,
      input,
      response_format: {
        type: "text",
        mime_type: "application/json",
      },
      generation_config: {
        max_output_tokens: maxTokens,
      },
      store: false,
    };

    if (systemPrompt) {
      params.system_instruction = systemPrompt;
    }

    try {
      const interaction = await client.interactions.create(params);
      modelCooldownUntil.delete(candidateModel);
      return interaction?.output_text || "";
    } catch (err) {
      lastError = err;
      const hasNext = i < candidates.length - 1;
      if (hasNext && isTransientGeminiError(err)) {
        modelCooldownUntil.set(candidateModel, Date.now() + TRANSIENT_COOLDOWN_MS);
        console.warn(
          `Gemini model "${candidateModel}" temporarily unavailable (${err?.status || err?.message}); trying "${candidates[i + 1]}".`,
        );
        continue;
      }
      throw err;
    }
  }

  throw lastError;
};
