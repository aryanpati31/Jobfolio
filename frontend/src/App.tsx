
import { useEffect, useRef, useState } from 'react'
import { AnalysisActionBar } from './components/AnalysisActionBar'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { JobDescriptionEditor } from './components/JobDescriptionEditor'
import { Navbar } from './components/Navbar'
import { ResumeUploadZone } from './components/ResumeUploadZone'
import { ResultsDossier } from './components/results/ResultsDossier'
import { ResultsEmptyState } from './components/results/ResultsEmptyState'
import { ResultsErrorState } from './components/results/ResultsErrorState'
import { ResultsLoadingState } from './components/results/ResultsLoadingState'
import {
  DEFAULT_API_BASE_URL,
  MatchApiError,
  analyzeResumeMatch,
} from './services/matchApi'
import type {
  AnalysisError,
  AnalysisViewState,
  MatchAnalysisResult,
  UploadedResume,
} from './types/matching'

const MIN_JD_LENGTH = 30

export function App() {
  const [resume, setResume] = useState<UploadedResume | null>(null)
  const [resumeError, setResumeError] = useState<string | null>(null)
  const [jobDescription, setJobDescription] = useState('')
  const [jdTouched, setJdTouched] = useState(false)
  const [jdError, setJdError] = useState<string | null>(null)
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [viewState, setViewState] = useState<AnalysisViewState>('empty')
  const [analysisResult, setAnalysisResult] =
    useState<MatchAnalysisResult | null>(null)
  const [analysisError, setAnalysisError] = useState<AnalysisError | null>(null)

  const abortControllerRef = useRef<AbortController | null>(null)

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort()
    }
  }, [])

  const scrollToResults = () => {
    window.requestAnimationFrame(() => {
      document.getElementById('results-dossier')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    })
  }

  const getJdValidationError = (value: string): string | null => {
    if (value.trim().length < MIN_JD_LENGTH) {
      return 'Please paste a job description (at least 30 characters).'
    }
    return null
  }

  const handleResumeSelected = (selected: UploadedResume) => {
    setResume(selected)
    setResumeError(null)
    if (viewState === 'error') {
      setAnalysisError(null)
      setViewState('empty')
    }
  }

  const handleResumeError = (message: string) => {
    setResumeError(message)
  }

  const handleClearResume = () => {
    setResume(null)
    setResumeError(
      hasSubmitted ? 'Please upload a PDF or DOCX resume first.' : null,
    )
  }

  const handleJobDescriptionChange = (value: string) => {
    setJobDescription(value)
    if (value === '' && !hasSubmitted) {
      setJdTouched(false)
      setJdError(null)
      return
    }
    if (jdError && value.trim().length >= MIN_JD_LENGTH) {
      setJdError(null)
    } else if (hasSubmitted && value.trim().length < MIN_JD_LENGTH) {
      setJdError(getJdValidationError(value))
    }
  }

  const handleJobDescriptionBlur = () => {
    if (jobDescription.trim().length === 0 && !hasSubmitted) return
    setJdTouched(true)
    setJdError(getJdValidationError(jobDescription))
  }

  const handleAnalyze = async () => {
    setHasSubmitted(true)
    setJdTouched(true)

    let hasValidationIssue = false

    if (!resume) {
      setResumeError('Please upload a PDF or DOCX resume first.')
      hasValidationIssue = true
    } else {
      setResumeError(null)
    }

    const nextJdError = getJdValidationError(jobDescription)
    if (nextJdError) {
      setJdError(nextJdError)
      hasValidationIssue = true
    } else {
      setJdError(null)
    }

    if (hasValidationIssue || !resume) return

    abortControllerRef.current?.abort()
    const controller = new AbortController()
    abortControllerRef.current = controller

    setAnalysisError(null)
    setAnalysisResult(null)
    setViewState('loading')
    scrollToResults()

    try {
      const result = await analyzeResumeMatch({
        file: resume.file,
        jobDescription,
        apiBaseUrl: DEFAULT_API_BASE_URL,
        signal: controller.signal,
      })

      if (controller.signal.aborted) return

      setAnalysisResult(result)
      setViewState('results')
    } catch (err) {
      if (err instanceof MatchApiError) {
        if (err.details.code === 'CANCELLED') {
          setViewState('empty')
          return
        }
        setAnalysisError(err.details)
        setViewState('error')
        return
      }

      setAnalysisError({
        code: 'SERVER_ERROR',
        title: 'Something went wrong',
        message:
          err instanceof Error
            ? err.message
            : 'We could not complete the analysis right now. Please try again.',
      })
      setViewState('error')
    }
  }

  const handleCancelAnalysis = () => {
    abortControllerRef.current?.abort()
    abortControllerRef.current = null
    setViewState('empty')
  }

  const handleClearResults = () => {
    setAnalysisResult(null)
    setAnalysisError(null)
    setViewState('empty')
  }

  const visibleJdError = hasSubmitted || jdTouched ? jdError : null

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F6F2] text-[#20211D]">
      <Navbar />

      <main className="mx-auto w-full max-w-[1600px] flex-1 px-5 pb-16 sm:px-8 lg:px-12 xl:px-16">

        <div className="mx-auto w-full max-w-[1450px]">
          <div className="py-10 sm:py-14">
            <HeroSection />
          </div>

          <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8">

            <div className="flex min-w-0 flex-col rounded-2xl border border-[#E1DFD7] bg-[#FFFDFC] p-5 shadow-sm sm:p-7">
              <div className="mb-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#888477]">
                  STEP 01
                </p>
                <h2 className="text-2xl font-semibold tracking-tight text-[#20211D] sm:text-3xl">
                  Upload your resume
                </h2>
                <p className="mt-2 text-base text-[#77766F]">
                  Start with your latest resume in PDF or DOCX format.
                </p>
              </div>

              <div className="flex-1">
                <ResumeUploadZone
                  resume={resume}
                  error={resumeError}
                  onResumeSelected={handleResumeSelected}
                  onResumeError={handleResumeError}
                  onClearResume={handleClearResume}
                  disabled={viewState === 'loading'}
                />
              </div>
            </div>

            <div className="flex min-w-0 flex-col rounded-2xl border border-[#E1DFD7] bg-[#FFFDFC] p-5 shadow-sm sm:p-7">
              <div className="mb-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#888477]">
                  STEP 02
                </p>
                <h2 className="text-2xl font-semibold tracking-tight text-[#20211D] sm:text-3xl">
                  Add the job description
                </h2>
                <p className="mt-2 text-base text-[#77766F]">
                  Paste the job requirements you want to compare against.
                </p>
              </div>

              <div className="flex-1">
                <JobDescriptionEditor
                  jobDescription={jobDescription}
                  error={visibleJdError}
                  onJobDescriptionChange={handleJobDescriptionChange}
                  onJobDescriptionBlur={handleJobDescriptionBlur}
                  disabled={viewState === 'loading'}
                />
              </div>
            </div>

          </section>

          <div className="mx-auto mt-8 max-w-2xl">
            <AnalysisActionBar
              isLoading={viewState === 'loading'}
              onAnalyze={handleAnalyze}
              onCancel={handleCancelAnalysis}
            />
          </div>

          {viewState === 'empty' && (
            <div className="mt-8">
              <ResultsEmptyState />
            </div>
          )}

          {viewState !== 'empty' && (
            <div
              id="results-dossier"
              className="mt-14 scroll-mt-8 border-t border-[#E1DFD7] pt-10"
            >
              {viewState === 'loading' && (
                <ResultsLoadingState
                  resumeName={resume?.name || 'your resume'}
                  onCancel={handleCancelAnalysis}
                />
              )}

              {viewState === 'error' && analysisError && (
                <ResultsErrorState
                  error={analysisError}
                  onRetry={handleAnalyze}
                  onDismiss={handleClearResults}
                />
              )}

              {viewState === 'results' && analysisResult && (
                <ResultsDossier
                  result={analysisResult}
                  onClearResults={handleClearResults}
                />
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
