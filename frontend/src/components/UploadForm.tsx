import { useState, type FormEvent } from 'react'

interface Props {
  onSubmit: (resume: File, jobDescription: string, improvementNotes: string) => void
  loading: boolean
  error: string | null
}

export default function UploadForm({ onSubmit, loading, error }: Props) {
  const [resume, setResume] = useState<File | null>(null)
  const [jobDescription, setJobDescription] = useState('')
  const [improvementNotes, setImprovementNotes] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!resume || !jobDescription.trim()) return
    onSubmit(resume, jobDescription, improvementNotes)
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-200 mb-2">
          Resume (PDF or DOCX)
        </label>
        <input
          type="file"
          accept=".pdf,.docx,.doc"
          onChange={(e) => setResume(e.target.files?.[0] ?? null)}
          className="block w-full text-sm text-slate-300 file:mr-4 file:py-2 file:px-4
                     file:rounded-lg file:border-0 file:bg-indigo-600 file:text-white
                     file:cursor-pointer hover:file:bg-indigo-500 bg-slate-800 rounded-lg p-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-200 mb-2">
          Job description
        </label>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          rows={8}
          placeholder="Paste the full job description here..."
          className="w-full rounded-lg bg-slate-800 border border-slate-700 p-3 text-sm
                     text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-200 mb-2">
          Improvement notes <span className="text-slate-500">(optional)</span>
        </label>
        <textarea
          value={improvementNotes}
          onChange={(e) => setImprovementNotes(e.target.value)}
          rows={4}
          placeholder="Paste any suggestions you already have (e.g. from ChatGPT) that you want applied..."
          className="w-full rounded-lg bg-slate-800 border border-slate-700 p-3 text-sm
                     text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {error && (
        <div className="text-sm text-red-400 bg-red-950/40 border border-red-900 rounded-lg p-3">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={!resume || !jobDescription.trim() || loading}
        className="w-full py-3 rounded-lg bg-indigo-600 text-white font-medium
                   hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed transition"
      >
        {loading ? 'Tailoring your resume…' : 'Tailor my resume'}
      </button>
    </form>
  )
}
