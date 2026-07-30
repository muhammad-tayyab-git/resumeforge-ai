# Architecture

## Services

| Service       | Stack                                  | Responsibility                                      |
|---------------|-----------------------------------------|------------------------------------------------------|
| `frontend`    | React + TypeScript + Tailwind (Vite)    | Upload UI, JD input, results view, download          |
| `backend`     | Java 17 + Spring Boot                   | Auth, file handling, resume parsing (Tika/POI), orchestrates calls to ai-service, persists results |
| `ai-service`  | Python + FastAPI                        | LLM prompt pipeline (OpenAI): JD analysis, resume tailoring, ATS scoring |
| `postgres`    | PostgreSQL                              | Users, resumes, tailoring history                     |

## Request flow (MVP)

```
Browser (React)
   │  POST /api/tailor  (resume file + JD text)
   ▼
Spring Boot backend
   │  1. Parse resume file → plain text (Apache Tika)
   │  2. POST { resume_text, jd_text } → ai-service /tailor
   ▼
FastAPI ai-service
   │  1. Extract JD keywords/requirements (OpenAI call)
   │  2. Rewrite summary/skills/project bullets against JD (OpenAI call)
   │  3. Compute ATS score = keyword overlap(resume, jd)
   │  4. Return { tailored_resume_json, ats_score, missing_keywords }
   ▼
Spring Boot backend
   │  3. Persist result, generate DOCX (docx4j / Apache POI)
   ▼
Browser — shows ATS score + downloads generated DOCX
```

## Why split backend (Java) and ai-service (Python) instead of one service

- Plays to the stack the user already knows for a portfolio piece (Spring Boot is the
  target job stack) while using Python's stronger LLM/NLP tooling (LangChain-ready) for
  the AI pipeline.
- Keeps the OpenAI API key and prompt logic isolated in one small service.
- Backend stays a "boring", testable Spring Boot REST API — file handling, persistence,
  DOCX generation — the kind of code that maps directly to Java-developer job interviews.

## Local development

See `docker-compose.yml` at repo root. `docker compose up` brings up Postgres +
ai-service + backend; frontend is run separately with `npm run dev` for hot reload.

## Environment variables

| Var | Service | Purpose |
|---|---|---|
| `OPENAI_API_KEY` | ai-service | OpenAI API auth |
| `SPRING_DATASOURCE_URL` | backend | Postgres connection |
| `AI_SERVICE_URL` | backend | Base URL of ai-service (default `http://ai-service:8000`) |
