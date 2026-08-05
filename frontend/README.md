# frontend

React + TypeScript + Tailwind CSS v4 (Vite).

## Run locally

```bash
cd frontend
npm install
cp .env.example .env   # points at the backend, defaults to localhost:8080
npm run dev
```

Opens on http://localhost:5173. Requires `backend` (port 8080) and `ai-service`
(port 8000) running for the tailoring flow to work end-to-end.

## Phase 2 additions
- "Download as DOCX" on the results screen (calls `POST /api/resume/docx`)
- Cover letter panel (calls `POST /api/cover-letter`)
- Interview questions panel (calls `POST /api/interview-questions`)
