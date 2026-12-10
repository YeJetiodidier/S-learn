# S-Learn GCE Notes Library — Authoring Contract

Each file in this folder (e.g. `accounting.js`) is a plain ES module with **no imports**:

```js
export default [
  {
    titles: ["Exact topic title from syllabusCatalog.js", "..."], // exact match (case-insensitive)
    keywords: ["distinctive phrase", "..."],                     // fallback substring match for custom topics
    overview: "3-4 sentence substantive introduction.",
    keyDefinitions: [{ term: "...", definition: "..." }],         // 5-7 items
    sections: [                                                   // 4-5 items
      {
        heading: "1. ...",
        content: "Two solid paragraphs of factual teaching prose (use \n\n between paragraphs).",
        bulletPoints: ["...", "...", "..."],                      // 3-5 items
        workedExample: "Concrete worked example / calculation / journal entry / quotation analysis, steps separated by \n ('' only if truly impossible)",
      },
    ],
    comparisonTable: { title: "...", headers: ["Feature", "A", "B"], rows: [["...", "...", "..."]] }, // 3-6 rows
    diagram: { /* see Diagram Schema */ },
    examTips: ["...", "...", "..."],                              // 3-4 items
    quickCheck: [{ question: "...", answer: "..." }],             // 3-4 items with full answers
  },
];
```

## Content rules (STRICT)
- Concrete, authoritative, Cameroon GCE Board standard (use FCFA, OHADA, Cameroon examples where natural).
- NEVER use the words/phrases: "the student", "students", "learner", "you should verify", "verify", "go and check",
  "review your textbook", "consult", "refer to the syllabus", "examiners test you". Write content directly.
- No placeholders, no "etc." lists in place of real content, no TODOs.
- Formulas in plain Unicode (², ³, →, ≤, √, Δ, λ, π, Σ). Escape quotes properly — file must parse.

## Diagram Schema (pick the most instructive ONE per topic)
Labels ≤ 22 chars, `sub` ≤ 42 chars.

```js
// Ordered process / timeline / structure steps (3-7 nodes), drawn left→right with arrows
{ type: "flow", title, caption, nodes: [{ label, sub }] }

// Closed cycle (3-6 nodes) drawn on a circle with arrows (e.g. carbon cycle, rock cycle, accounting cycle)
{ type: "cycle", title, caption, center: "optional centre label", nodes: [{ label, sub }] }

// Tree: root + 2-5 branches each with up to 4 short children
{ type: "hierarchy", title, caption, root: { label, sub }, nodes: [{ label, sub, children: ["...", "..."] }] }

// Line graph. Coordinates are in data units: 0..xMax, 0..yMax. Each curve ≥ 2 points (use 5-12 for curves).
{ type: "graph", title, caption, xLabel, yLabel, xMax, yMax,
  curves: [{ label, points: [[x, y], ...], dashed: false }],
  markers: [{ x, y, label }],                       // optional labelled points (equilibrium, break-even...)
  shade: { curve: 0, from: x1, to: x2 } }           // optional: shade area under curve index between x1..x2

// Two-set Venn diagram
{ type: "venn", title, caption, universal: "ξ = ...", sets: [{ label, only: ["..."] }, { label, only: ["..."] }],
  both: ["..."], outside: ["..."] }

// Built-in illustrated presets
{ type: "preset", preset: "plant_animal_cell", title, caption }
{ type: "preset", preset: "bohr_atom", title, caption, data: { symbol: "Na", shells: [2, 8, 1] } }
{ type: "preset", preset: "series_parallel_circuit", title, caption }
{ type: "preset", preset: "logic_gates", title, caption }
{ type: "preset", preset: "plate_boundaries", title, caption }
{ type: "preset", preset: "t_account", title, caption,
  data: { account: "Bank Account", debit: [["Capital", "500,000"]], credit: [["Rent", "80,000"]] } }
```

Verify a file with:
`node -e "import('./src/services/notesLibrary/<file>.js').then(m=>console.log(m.default.length))"` (run from `backend/`).
