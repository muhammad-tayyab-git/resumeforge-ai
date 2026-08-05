import { useState } from 'react'
import { downloadDocx, type TailorResult } from '../lib/api'
import CoverLetterPanel from './CoverLetterPanel'
import InterviewQuestionsPanel from './InterviewQuestionsPanel'

interface Props {
  result: TailorResult
  jobDescription: string
  onReset: () => void
}

function ScoreRing({ score }: { score: number }) {
  const color = score >= 80 ? 'text-emerald-400' : score >= 50 ? 'text-amber-400' : 'text-red-400'
  return (
    <div className="flex flex-col items-center">
      <div className={`text-5xl font-bold ${color}`}>{score}</div>
      <div className="text-slate-400 text-sm mt-1">ATS Score</div>
    </div>
  )
}

export default function ResultsView({ result, jobDescription, onReset }: Props) {
  const [downloading, setDownloading] = useState(false)
  const [downloadError, setDownloadError] = useState<string | null>(null)

  async function handleDownload() {
    setDownloading(true)
    setDownloadError(null)
    try {
      const blob = await downloadDocx(result)
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'tailored-resume.docx'
      a.click()
      URL.revokeObjectURL(url)
    } catch (err) {
      setDownloadError(err instanceof Error ? err.message : 'Download failed')
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex items-center justify-between bg-slate-800 rounded-xl p-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-100">Tailoring complete</h2>
          <p className="text-slate-400 text-sm mt-1">
            Review the rewritten content below, then plug it into your resume.
          </p>
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="mt-3 text-sm px-4 py-2 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-500 disabled:opacity-40"
          >
            {downloading ? 'Preparing…' : 'Download as DOCX'}
          </button>
          {downloadError && <p className="text-xs text-red-400 mt-2">{downloadError}</p>}
        </div>
        <ScoreRing score={result.atsScore} />
      </div>

      <section>
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-2">
          Summary
        </h3>
        <p className="bg-slate-800 rounded-lg p-4 text-slate-100 text-sm leading-relaxed">
          {result.summary}
        </p>
      </section>

      <section>
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-2">
          Skills
        </h3>
        <div className="flex flex-wrap gap-2">
          {result.skills.map((skill) => (
            <span key={skill} className="bg-indigo-950 text-indigo-300 text-xs px-3 py-1 rounded-full">
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-2">
          Project / experience bullets
        </h3>
        <ul className="space-y-2">
          {result.projectBullets.map((bullet, i) => (
            <li key={i} className="bg-slate-800 rounded-lg p-3 text-sm text-slate-100">
              {bullet}
            </li>
          ))}
        </ul>
      </section>

      <section className="grid grid-cols-2 gap-4">
        <div>
          <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-wide mb-2">
            Matched keywords
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {result.matchedKeywords.map((k) => (
              <span key={k} className="text-xs bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded">
                {k}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-red-400 uppercase tracking-wide mb-2">
            Missing keywords
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {result.missingKeywords.map((k) => (
              <span key={k} className="text-xs bg-red-950 text-red-300 px-2 py-0.5 rounded">
                {k}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CoverLetterPanel resumeText={result.resumeText} jobDescription={jobDescription} />
      <InterviewQuestionsPanel jobDescription={jobDescription} resumeText={result.resumeText} />

      <button
        onClick={onReset}
        className="w-full py-3 rounded-lg bg-slate-800 text-slate-200 font-medium hover:bg-slate-700 transition"
      >
        Tailor another resume
      </button>
    </div>
  )
}
