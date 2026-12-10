import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_GEMINI_MODEL,
  resolveGeminiModel,
  getGeminiModelCandidates,
  isTransientGeminiError,
  getGeminiClient,
} from "./geminiClient.js";

test("resolveGeminiModel defaults to gemini-4-hydrogen", () => {
  assert.equal(DEFAULT_GEMINI_MODEL, "gemini-4-hydrogen");
  assert.equal(resolveGeminiModel(""), "gemini-4-hydrogen");
  assert.equal(resolveGeminiModel(undefined), "gemini-4-hydrogen");
});

test("resolveGeminiModel substitutes deprecated models with gemini-4-hydrogen", () => {
  assert.equal(resolveGeminiModel("gemini-2.5-flash"), "gemini-4-hydrogen");
  assert.equal(resolveGeminiModel("gemini-2.0-flash"), "gemini-4-hydrogen");
  assert.equal(resolveGeminiModel("gemini-1.5-pro"), "gemini-4-hydrogen");
  assert.equal(resolveGeminiModel("gemini-4-argon"), "gemini-4-hydrogen");
});

test("resolveGeminiModel preserves current Gemini models", () => {
  assert.equal(resolveGeminiModel("gemini-4-hydrogen"), "gemini-4-hydrogen");
  assert.equal(resolveGeminiModel("gemini-4-neon"), "gemini-4-neon");
  assert.equal(resolveGeminiModel("gemini-3.5-flash-lite"), "gemini-3.5-flash-lite");
});

test("getGeminiModelCandidates deduplicates primary and fallback models", () => {
  assert.deepEqual(getGeminiModelCandidates("gemini-4-hydrogen"), [
    "gemini-4-hydrogen",
    "gemini-3.5-flash-lite",
    "gemini-4-neon",
  ]);
  assert.deepEqual(getGeminiModelCandidates("gemini-3.5-flash-lite"), [
    "gemini-3.5-flash-lite",
    "gemini-4-neon",
  ]);
});

test("isTransientGeminiError detects 503 high demand errors but not 401/403 auth errors", () => {
  assert.equal(isTransientGeminiError({ status: 503, message: "high demand" }), true);
  assert.equal(isTransientGeminiError({ status: 429, message: "rate limit" }), true);
  assert.equal(isTransientGeminiError({ status: 401, message: "API key not valid" }), false);
  assert.equal(isTransientGeminiError({ status: 400, message: "invalid argument" }), false);
});

test("getGeminiClient returns null when API key is missing and constructs SDK client when provided", () => {
  assert.equal(getGeminiClient(""), null);
  const client = getGeminiClient("test-placeholder-key");
  assert.ok(client);
  assert.equal(typeof client.interactions?.create, "function");
});
