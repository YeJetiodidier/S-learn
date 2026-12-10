# S-Learn

S-Learn is a full-stack Cameroon GCE (O-Level & A-Level) study, past-paper, and AI exam preparation web app.

See the full project documentation, architecture, environment variable reference, ML pipeline, API reference, and deployment guide in the repository root [README.md](../README.md).

## Quick Commands (run from `S-learn-project-/`)

```bash
# Install root, backend, and frontend dependencies
npm run install:all

# Apply PostgreSQL migrations
npm run db:migrate --prefix backend

# Start backend (http://localhost:5000) and frontend (http://localhost:5173)
npm run dev
```

## Folders

- `backend/` — Express 5 API, PostgreSQL (`pg`), Firebase Admin auth, official `@google/genai` Interactions API (`gemini-4-hydrogen`), `unpdf` PDF extractor, 94-topic GCE Notes Library, and trained Schema v3 local ML runtime (`ml_models/slearn_exam_model_runtime.json.gz`).
- `frontend/` — React 19 + Vite 7 PWA with GCE Papers viewer/downloader, printable Study Notes with SVG diagrams, Pre-GCE simulations, Model Answers, Answer Marking, Quiz Engine, Science Lab, and Study Schedule.
