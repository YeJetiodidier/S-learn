import assert from "node:assert/strict";
import test from "node:test";
import { ALL_NOTES } from "./notesLibrary/index.js";
import { buildConcreteFallbackNotes, matchCuratedTopic } from "./concreteNotesEngine.js";
import { getAllGceSubjects, getTopicsForSubject } from "../../../frontend/src/data/syllabusCatalog.js";

const FORBIDDEN = /\b(the student|students|student|learner|learners|verify|verifying|verified|verification|go and check|review your textbook|consult|refer to the syllabus|examiners test you|todo|fixme)\b/i;
const VALID_DIAGRAM_TYPES = new Set(["flow", "cycle", "hierarchy", "graph", "venn", "preset"]);
const VALID_PRESETS = new Set([
  "plant_animal_cell",
  "bohr_atom",
  "series_parallel_circuit",
  "logic_gates",
  "plate_boundaries",
  "t_account",
]);

test("all 94 GCE syllabus topics resolve to curated notes with diagrams and comparison tables", () => {
  const missing = [];
  let totalTopics = 0;

  for (const subject of getAllGceSubjects()) {
    const topics = getTopicsForSubject(subject.level, subject.name);
    for (const topic of topics) {
      totalTopics += 1;
      const matched = matchCuratedTopic(topic.title, topic.concepts);
      if (!matched) {
        missing.push(`${subject.level} ${subject.name}: ${topic.title}`);
        continue;
      }
      const notes = buildConcreteFallbackNotes({
        level: subject.level,
        subject: subject.name,
        moduleTitle: topic.moduleTitle,
        topicTitle: topic.title,
        concepts: topic.concepts,
        objectives: topic.objectives,
      });
      assert.equal(notes.source, "concrete-syllabus-engine");
      assert.ok(notes.overview && notes.overview.length > 40, `Missing overview for ${topic.title}`);
      assert.ok(notes.keyDefinitions.length >= 4, `Too few keyDefinitions for ${topic.title}`);
      assert.ok(notes.sections.length >= 3, `Too few sections for ${topic.title}`);
      assert.ok(notes.comparisonTable?.headers?.length >= 2, `Missing comparisonTable for ${topic.title}`);
      assert.ok(notes.diagram && VALID_DIAGRAM_TYPES.has(notes.diagram.type), `Invalid diagram for ${topic.title}`);
      if (notes.diagram.type === "preset") {
        assert.ok(VALID_PRESETS.has(notes.diagram.preset), `Invalid preset ${notes.diagram.preset} for ${topic.title}`);
      }
    }
  }

  assert.equal(totalTopics, 94, `Expected 94 syllabus topics, found ${totalTopics}`);
  assert.deepEqual(missing, [], `Missing curated notes for topics: ${missing.join("; ")}`);
});

test("notesLibrary entries contain zero forbidden meta-text phrases", () => {
  const violations = [];
  for (const entry of ALL_NOTES) {
    const serialized = JSON.stringify(entry);
    const match = serialized.match(FORBIDDEN);
    if (match) {
      violations.push(`${entry.titles?.[0] || "unknown"}: matched "${match[0]}"`);
    }
  }
  assert.deepEqual(violations, [], `Forbidden words found: ${violations.join("; ")}`);
});

