from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.schemas import (
    TailorRequest, TailorResponse, TailoredResume,
    CoverLetterRequest, CoverLetterResponse,
    InterviewQuestionsRequest, InterviewQuestionsResponse,
)
from app.keyword_extractor import keyword_overlap
from app.llm import tailor_resume, generate_cover_letter, generate_interview_questions

app = FastAPI(title="ResumeForge AI — ai-service", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # tighten before production
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/tailor", response_model=TailorResponse)
def tailor(req: TailorRequest):
    if not req.resume_text.strip() or not req.job_description.strip():
        raise HTTPException(status_code=400, detail="resume_text and job_description are required")

    try:
        result = tailor_resume(req.resume_text, req.job_description, req.improvement_notes)
    except RuntimeError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"LLM call failed: {e}")

    tailored_text_blob = " ".join(
        [result.get("summary", "")]
        + result.get("skills", [])
        + result.get("project_bullets", [])
    )
    ats_score, matched, missing = keyword_overlap(tailored_text_blob, req.job_description)

    return TailorResponse(
        tailored=TailoredResume(**result),
        ats_score=ats_score,
        matched_keywords=matched,
        missing_keywords=missing,
    )


@app.post("/cover-letter", response_model=CoverLetterResponse)
def cover_letter(req: CoverLetterRequest):
    if not req.resume_text.strip() or not req.job_description.strip():
        raise HTTPException(status_code=400, detail="resume_text and job_description are required")
    try:
        result = generate_cover_letter(req.resume_text, req.job_description, req.company_name, req.tone)
    except RuntimeError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"LLM call failed: {e}")
    return CoverLetterResponse(**result)


@app.post("/interview-questions", response_model=InterviewQuestionsResponse)
def interview_questions(req: InterviewQuestionsRequest):
    if not req.job_description.strip():
        raise HTTPException(status_code=400, detail="job_description is required")
    try:
        result = generate_interview_questions(req.job_description, req.resume_text)
    except RuntimeError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"LLM call failed: {e}")
    return InterviewQuestionsResponse(**result)
