"""Lightweight keyword utilities used for ATS scoring.

Kept separate from the LLM pipeline so ATS scoring is deterministic and testable
without an API key or network call.
"""
import re

STOPWORDS = {
    "the", "and", "a", "an", "to", "of", "in", "for", "with", "on", "is", "are",
    "as", "or", "be", "this", "that", "will", "you", "your", "we", "our", "at",
    "by", "from", "it", "if", "can", "who", "have", "has", "not", "such",
}


def tokenize(text: str) -> set[str]:
    words = re.findall(r"[a-zA-Z][a-zA-Z0-9+.#/-]{1,}", text.lower())
    return {w.strip(".,-") for w in words if w not in STOPWORDS and len(w) > 1}


def keyword_overlap(resume_text: str, jd_text: str) -> tuple[int, list[str], list[str]]:
    """Returns (ats_score 0-100, matched_keywords, missing_keywords)."""
    resume_tokens = tokenize(resume_text)
    jd_tokens = tokenize(jd_text)

    if not jd_tokens:
        return 0, [], []

    matched = sorted(jd_tokens & resume_tokens)
    missing = sorted(jd_tokens - resume_tokens)

    score = round(len(matched) / len(jd_tokens) * 100)
    return score, matched, missing
