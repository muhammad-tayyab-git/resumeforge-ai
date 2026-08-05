export interface TailorResult {
  summary: string
  skills: string[]
  projectBullets: string[]
  atsScore: number
  matchedKeywords: string[]
  missingKeywords: string[]
  resumeText: string
}

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080'

export async function tailorResume(
  resumeFile: File,
  jobDescription: string,
  improvementNotes: string
): Promise<TailorResult> {
  const form = new FormData()
  form.append('resume', resumeFile)
  form.append('jobDescription', jobDescription)
  if (improvementNotes) form.append('improvementNotes', improvementNotes)

  const res = await fetch(`${BACKEND_URL}/api/tailor`, {
    method: 'POST',
    body: form,
  })

  if (!res.ok) {
    const detail = await res.text().catch(() => '')
    throw new Error(`Tailoring failed (${res.status}): ${detail || res.statusText}`)
  }

  const data = await res.json()
  return {
    summary: data.summary,
    skills: data.skills ?? [],
    projectBullets: data.projectBullets ?? [],
    atsScore: data.atsScore ?? 0,
    matchedKeywords: data.matchedKeywords ?? [],
    missingKeywords: data.missingKeywords ?? [],
    resumeText: data.resumeText ?? '',
  }
}

export async function downloadDocx(result: TailorResult): Promise<Blob> {
  const res = await fetch(`${BACKEND_URL}/api/resume/docx`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      summary: result.summary,
      skills: result.skills,
      projectBullets: result.projectBullets,
      atsScore: result.atsScore,
      matchedKeywords: result.matchedKeywords,
      missingKeywords: result.missingKeywords,
      resumeText: result.resumeText,
    }),
  })
  if (!res.ok) throw new Error(`DOCX download failed (${res.status})`)
  return res.blob()
}

export async function generateCoverLetterFromText(
  resumeText: string,
  jobDescription: string,
  companyName: string
): Promise<string> {
  const res = await fetch(`${BACKEND_URL}/api/cover-letter`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ resumeText, jobDescription, companyName, tone: 'professional' }),
  })
  if (!res.ok) throw new Error(`Cover letter generation failed (${res.status})`)
  const data = await res.json()
  return data.coverLetter
}

export async function generateInterviewQuestions(
  jobDescription: string,
  resumeText?: string
): Promise<string[]> {
  const res = await fetch(`${BACKEND_URL}/api/interview-questions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jobDescription, resumeText }),
  })
  if (!res.ok) throw new Error(`Interview question generation failed (${res.status})`)
  const data = await res.json()
  return data.questions ?? []
}
