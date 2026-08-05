# ai-service

FastAPI service that runs the LLM tailoring pipeline.

## Run locally

```bash
cd ai-service
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # add your OPENAI_API_KEY
uvicorn app.main:app --reload
```

Then `POST http://localhost:8000/tailor` with:
```json
{
  "resume_text": "...",
  "job_description": "..."
}
```

## Endpoints

- `GET /health`
- `POST /tailor` → `{ tailored: {summary, skills, project_bullets}, ats_score, matched_keywords, missing_keywords }`

- `POST /cover-letter` → `{ resume_text, job_description, company_name?, tone? }` → `{ cover_letter }`
- `POST /interview-questions` → `{ job_description, resume_text? }` → `{ questions: [...] }`
