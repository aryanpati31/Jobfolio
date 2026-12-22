
interface AnalysisActionBarProps {
  isLoading: boolean
  onAnalyze: () => void
  onCancel: () => void
}

export function AnalysisActionBar({
  isLoading,
  onAnalyze,
  onCancel,
}: AnalysisActionBarProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row">

      <button
        type="button"
        onClick={onAnalyze}
        disabled={isLoading}
        className="inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-xl bg-[#252720] px-10 py-4 text-base font-semibold tracking-tight text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#414239] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A17B56] focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-75 sm:w-auto"
      >
        {isLoading ? (
          <>
            <svg
              className="h-5 w-5 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeWidth="3"
                className="opacity-25"
              />
              <path
                d="M21 12a9 9 0 0 0-9-9"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            Analysing your match...
          </>
        ) : (
          <>
            Analyse my match
            <span aria-hidden="true" className="text-lg">
              →
            </span>
          </>
        )}
      </button>

      {isLoading && (
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg px-5 py-3 text-sm font-medium text-[#77766F] transition-colors hover:bg-[#EDEAE2] hover:text-[#252720]"
        >
          Cancel analysis
        </button>
      )}
    </div>
  )
}
