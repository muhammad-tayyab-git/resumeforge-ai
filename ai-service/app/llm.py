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
