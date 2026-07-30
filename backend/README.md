# backend

Spring Boot REST API: file upload/parsing, orchestration of the ai-service call,
persistence.

## Run locally

Requires Java 17+ and Maven, plus Postgres running locally (or via `docker-compose.yml`
at repo root) and the `ai-service` running on port 8000.

```bash
cd backend
mvn spring-boot:run
```

## Endpoints

- `GET /api/health`
- `POST /api/tailor` (multipart) — fields: `resume` (file), `jobDescription` (text),
  `improvementNotes` (text, optional)
