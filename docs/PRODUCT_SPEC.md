# ResumeForge AI — Product Spec

## One-line description
A web application that intelligently tailors resumes for specific job descriptions by
combining the user's existing resume, an optional set of AI-generated improvement notes,
and ATS optimization.

## MVP scope (this build)
1. Upload resume (PDF/DOCX)
2. Paste a job description
3. AI tailors the resume: summary, skills, project bullets rewritten toward the JD
4. ATS score (keyword coverage) + missing-keyword list
5. Download tailored resume as DOCX

## Phase 2 (post-MVP)
- Cover letter generator
- "Explain changes" diff view (original bullet → rewritten bullet → why)
- Likely interview questions based on the JD
- Skill gap + learning roadmap
- Resume version history

## Future / premium
- LinkedIn profile optimizer
- GitHub portfolio review
- Personal website generator
- AI mock interview
- Salary estimator
- Multi-language resume generation

## Multi-agent pipeline (target architecture)
1. **Resume Parser** — extract experience, projects, skills, education from uploaded file
2. **JD Analyzer** — extract required skills, preferred skills, keywords, responsibilities
3. **Improvement Agent** — (optional) reads a user-supplied improvement script/notes
4. **Resume Writer** — produces the updated resume content
5. **ATS Optimizer** — checks keyword coverage, action verbs, formatting
6. **Cover Letter Writer** — produces a cover letter (Phase 2)
7. **Interview Coach** — produces likely interview questions (Phase 2)

MVP implements agents 1, 2, 4, 5 as a single orchestrated pipeline rather than fully
separate agents — separating them further is a Phase 2 refactor once the core loop works.
