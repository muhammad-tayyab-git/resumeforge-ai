"""Thin wrapper around the OpenAI client for the resume-tailoring prompt."""
import json
from openai import OpenAI

from app.config import OPENAI_API_KEY, OPENAI_MODEL

_client: OpenAI | None = None


def get_client() -> OpenAI:
    global _client
    if _client is None:
        if not OPENAI_API_KEY:
            raise RuntimeError(
                "OPENAI_API_KEY is not set. Copy .env.example to .env and add your key."
            )
        _client = OpenAI(api_key=OPENAI_API_KEY)
    return _client


SYSTEM_PROMPT = """You are a professional resume writer and ATS optimization expert.
Given a candidate's existing resume and a target job description, rewrite the resume's
summary, skills list, and project/experience bullet points so they are more targeted
to the job description — WITHOUT inventing experience, tools, or qualifications the
candidate does not have. Only rephrase, reorganize, and emphasize what is already true.

Use strong action verbs, ATS-friendly plain phrasing, and naturally weave in job
description keywords only where they are truthfully supported by the resume content.

Respond ONLY with valid JSON matching this exact shape, no markdown, no commentary:
{
  "summary": "string",
  "skills": ["string", ...],
  "project_bullets": ["string", ...]
}
"""


def tailor_resume(resume_text: str, job_description: str, improvement_notes: str | None) -> dict:
    client = get_client()

    user_prompt = f"""RESUME:
{resume_text}

JOB DESCRIPTION:
{job_description}
"""
    if improvement_notes:
        user_prompt += f"\nADDITIONAL INSTRUCTIONS FROM THE CANDIDATE:\n{improvement_notes}\n"

    response = client.chat.completions.create(
        model=OPENAI_MODEL,
        temperature=0.4,
        response_format={"type": "json_object"},
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": user_prompt},
        ],
    )

    content = response.choices[0].message.content
    return json.loads(content)


COVER_LETTER_SYSTEM_PROMPT = """You are a professional cover letter writer. Given a
candidate's resume and a job description, write a concise, honest cover letter (3-4
short paragraphs) that only references experience, skills, and projects actually
present in the resume. Do not invent achievements. Match the requested tone.

Respond ONLY with valid JSON: {"cover_letter": "string"}
"""


def generate_cover_letter(resume_text: str, job_description: str, company_name: str | None, tone: str) -> dict:
    client = get_client()

    user_prompt = f"""RESUME:
{resume_text}

JOB DESCRIPTION:
{job_description}

TONE: {tone}
"""
    if company_name:
        user_prompt += f"COMPANY NAME: {company_name}\n"

    response = client.chat.completions.create(
        model=OPENAI_MODEL,
        temperature=0.5,
        response_format={"type": "json_object"},
        messages=[
            {"role": "system", "content": COVER_LETTER_SYSTEM_PROMPT},
            {"role": "user", "content": user_prompt},
        ],
    )
    return json.loads(response.choices[0].message.content)


INTERVIEW_QUESTIONS_SYSTEM_PROMPT = """You are a technical interview coach. Given a job
description (and optionally a candidate's resume), produce 8-12 likely interview
questions covering the technologies, responsibilities, and seniority level implied by
the job description. Mix technical and behavioral questions.

Respond ONLY with valid JSON: {"questions": ["string", ...]}
"""


def generate_interview_questions(job_description: str, resume_text: str | None) -> dict:
    client = get_client()

    user_prompt = f"JOB DESCRIPTION:\n{job_description}\n"
    if resume_text:
        user_prompt += f"\nCANDIDATE RESUME (for context/tailoring):\n{resume_text}\n"

    response = client.chat.completions.create(
        model=OPENAI_MODEL,
        temperature=0.6,
        response_format={"type": "json_object"},
        messages=[
            {"role": "system", "content": INTERVIEW_QUESTIONS_SYSTEM_PROMPT},
            {"role": "user", "content": user_prompt},
        ],
    )
    return json.loads(response.choices[0].message.content)
