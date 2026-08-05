import { useState } from 'react'
import UploadForm from './components/UploadForm'
import ResultsView from './components/ResultsView'
import { tailorResume, type TailorResult } from './lib/api'

function App() {
  const [result, setResult] = useState<TailorResult | null>(null)
  const [jobDescription, setJobDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(resume: File, jobDescription: string, improvementNotes: string) {
    setLoading(true)
    setError(null)
    setJobDescription(jobDescription)
    try {
      const res = await tailorResume(resume, jobDescription, improvementNotes)
      setResult(res)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 py-6 mb-10">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-2xl font-bold">ResumeForge AI</h1>
          <p className="text-slate-400 text-sm mt-1">
            Tailor your resume to any job description in seconds.
          </p>
        </div>
      </header>

      <main className="px-4 pb-16">
        {result ? (
          <ResultsView result={result} jobDescription={jobDescription} onReset={() => setResult(null)} />
        ) : (
          <UploadForm onSubmit={handleSubmit} loading={loading} error={error} />
        )}
      </main>
    </div>
  )
}

export default App
