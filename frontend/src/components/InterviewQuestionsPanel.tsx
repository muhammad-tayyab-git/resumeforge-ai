import { useState } from 'react'
import { generateInterviewQuestions } from '../lib/api'

interface Props {
  jobDescription: string
  resumeText: string
}

export default function InterviewQuestionsPanel({ jobDescription, resumeText }: Props) {
  const [questions, setQuestions] = useState<string[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleGenerate() {
    setLoading(true)
    setError(null)
    try {
      const result = await generateInterviewQuestions(jobDescription, resumeText)
      setQuestions(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate questions')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="bg-slate-800 rounded-xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">
          Likely interview questions
        </h3>
        {!questions && (
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 disabled:opacity-40"
          >
            {loading ? 'Thinking…' : 'Generate'}
          </button>
        )}
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      {questions && (
        <ol className="list-decimal list-inside space-y-2">
          {questions.map((q, i) => (
            <li key={i} className="text-sm text-slate-100 bg-slate-900 rounded-lg p-3">
              {q}
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
