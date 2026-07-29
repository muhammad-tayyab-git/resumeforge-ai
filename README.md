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

## License

MIT
