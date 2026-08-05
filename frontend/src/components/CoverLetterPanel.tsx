import { useState } from 'react'
import { generateCoverLetterFromText } from '../lib/api'

interface Props {
  resumeText: string
  jobDescription: string
}

export default function CoverLetterPanel({ resumeText, jobDescription }: Props) {
  const [companyName, setCompanyName] = useState('')
  const [letter, setLetter] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleGenerate() {
    setLoading(true)
    setError(null)
    try {
      const result = await generateCoverLetterFromText(resumeText, jobDescription, companyName)
      setLetter(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate cover letter')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="bg-slate-800 rounded-xl p-6 space-y-4">
      <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">
        Cover letter
      </h3>

      {!letter && (
        <div className="flex gap-3">
          <input
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Company name (optional)"
            className="flex-1 rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm text-slate-100"
          />
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 disabled:opacity-40"
          >
            {loading ? 'Writing…' : 'Generate'}
          </button>
        </div>
      )}

      {error && <p className="text-sm text-red-400">{error}</p>}

      {letter && (
        <div className="space-y-3">
          <p className="whitespace-pre-wrap text-sm text-slate-100 bg-slate-900 rounded-lg p-4">
            {letter}
          </p>
          <button
            onClick={() => setLetter(null)}
            className="text-xs text-slate-400 hover:text-slate-200"
          >
            Regenerate
          </button>
        </div>
      )}
    </section>
  )
}
