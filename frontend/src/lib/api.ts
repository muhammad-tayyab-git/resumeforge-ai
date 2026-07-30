export interface TailorResult {
  summary: string
  skills: string[]
  projectBullets: string[]
  atsScore: number
  matchedKeywords: string[]
  missingKeywords: string[]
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
  }
}
