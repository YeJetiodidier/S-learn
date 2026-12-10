import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizePreferencesInput,
  computeStudyAnalytics,
  buildPersonalizedSuggestions,
} from "./assistantService.js";

test("normalizePreferencesInput validates fields and deduplicates subjects", () => {
  const prefs = normalizePreferencesInput({
    learningStyle: "invalid_style",
    targetGrade: "b",
    examSession: "  June 2027 GCE  ",
    preferredSubjects: ["Chemistry", "Physics", "Chemistry", ""],
    focusGoal: "Master organic chemistry",
    responseDepth: "deep",
  });
  assert.equal(prefs.learningStyle, "step_by_step");
  assert.equal(prefs.targetGrade, "B");
  assert.equal(prefs.examSession, "June 2027 GCE");
  assert.deepEqual(prefs.preferredSubjects, ["Chemistry", "Physics"]);
  assert.equal(prefs.responseDepth, "deep");
});

test("computeStudyAnalytics identifies weak and strong topics accurately", () => {
  const analytics = computeStudyAnalytics(
    [
      { subject: "Chemistry", topic: "Stoichiometry", completed_count: 2, best_score: 4, best_score_total: 10 },
      { subject: "Physics", topic: "Mechanics", completed_count: 3, best_score: 9, best_score_total: 10 },
      { subject: "Biology", topic: "Genetics", completed_count: 1, best_score: 6, best_score_total: 10 },
    ],
    [
      { id: "s1", subject: "Chemistry", day: "Monday", time: "18:00", done: false },
      { id: "s2", subject: "Physics", day: "Sunday", time: "15:00", done: true },
    ],
  );
  assert.equal(analytics.overallAccuracy, 63);
  assert.equal(analytics.weakTopics.length, 2);
  assert.equal(analytics.weakTopics[0].topic, "Stoichiometry");
  assert.equal(analytics.strongTopics.length, 1);
  assert.equal(analytics.strongTopics[0].topic, "Mechanics");
  assert.equal(analytics.upcomingTasks.length, 1);
  assert.equal(analytics.completedTasksCount, 1);
});

test("buildPersonalizedSuggestions tailors prompts to weakest topic and schedule", () => {
  const suggestions = buildPersonalizedSuggestions({
    profile: { username: "Didier", level: "A-Level", specialty: "Science" },
    preferences: normalizePreferencesInput({
      targetGrade: "A",
      examSession: "June GCE",
      preferredSubjects: ["Chemistry", "Physics"],
    }),
    analytics: computeStudyAnalytics(
      [{ subject: "Chemistry", topic: "Organic Synthesis", completed_count: 1, best_score: 3, best_score_total: 10 }],
      [{ id: "s1", subject: "Physics", day: "Tuesday", time: "19:00", done: false }],
    ),
  });
  assert.equal(suggestions.length, 4);
  assert.match(suggestions[0].label, /Organic Synthesis/);
  assert.match(suggestions[0].prompt, /30%/);
  assert.match(suggestions[3].label, /Tuesday/);
});
