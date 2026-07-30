# ResumeForge AI

**An AI-Powered Resume Tailoring Platform**

ResumeForge AI takes a base resume and a job description and produces a tailored,
ATS-optimized version — complete with a keyword gap analysis, ATS score, and an
optional cover letter — instead of manually rewriting a resume for every application.

> Status: early scaffold / active development. See `working` branch for latest progress.

## Why this exists

Applying to multiple roles (Java backend, SAP, data, etc.) usually means manually
reworking the same base resume against each job description. This project automates
that workflow end-to-end.

## Documentation

- [`docs/PRODUCT_SPEC.md`](docs/PRODUCT_SPEC.md) — full product vision and feature roadmap
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — system design and service breakdown

## Repo structure

```
resumeforge-ai/
├── backend/       # Java Spring Boot — REST API, resume parsing, orchestration
├── ai-service/    # Python FastAPI — LLM prompt pipeline (OpenAI)
├── frontend/      # React + TypeScript + Tailwind — user-facing app
└── docs/          # Product spec & architecture docs
```

## Quickstart

```bash
cp .env.example .env        # add your OPENAI_API_KEY
docker compose up --build   # postgres + ai-service + backend

# in a separate terminal
cd frontend
npm install
npm run dev                 # http://localhost:5173
```

Each service also has its own README with instructions for running it standalone
(`backend/README.md`, `ai-service/README.md`, `frontend/README.md`) — useful while
iterating on one service at a time.

## Current status (MVP)

- [x] Upload resume (PDF/DOCX) + paste job description
- [x] AI-tailored summary, skills, and project bullets (OpenAI)
- [x] ATS score + matched/missing keyword breakdown
- [ ] Download tailored resume as DOCX
- [ ] Cover letter generator
- [ ] "Explain changes" diff view
- [ ] Interview question generator

See [`docs/PRODUCT_SPEC.md`](docs/PRODUCT_SPEC.md) for the full roadmap.

## License

MIT
