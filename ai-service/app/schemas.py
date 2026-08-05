from pydantic import BaseModel, Field
from typing import List


class TailorRequest(BaseModel):
    resume_text: str = Field(..., description="Plain-text extracted resume content")
    job_description: str = Field(..., description="Plain-text job description")
    improvement_notes: str | None = Field(
        default=None,
        description="Optional free-text notes/instructions the user wants applied "
                     "(e.g. pasted ChatGPT suggestions)",
    )


class TailoredResume(BaseModel):
    summary: str
    skills: List[str]
    project_bullets: List[str]


class TailorResponse(BaseModel):
    tailored: TailoredResume
    ats_score: int
    matched_keywords: List[str]
    missing_keywords: List[str]


class CoverLetterRequest(BaseModel):
    resume_text: str
    job_description: str
    company_name: str | None = None
    tone: str = Field(default="professional", description="professional | enthusiastic | concise")


class CoverLetterResponse(BaseModel):
    cover_letter: str


class InterviewQuestionsRequest(BaseModel):
    job_description: str
    resume_text: str | None = None


class InterviewQuestionsResponse(BaseModel):
    questions: List[str]
