import type { AnalysisError } from '../../types/matching'

interface ResultsErrorStateProps {
  error: AnalysisError
  onRetry: () => void
  onDismiss: () => void
}

export function ResultsErrorState({
  error,
  onRetry,
  onDismiss,
}: ResultsErrorStateProps) {
  const friendlyTitle =
    error.code === 'NETWORK_UNREACHABLE'
      ? 'Could not reach the analysis service'
      : error.code === 'TIMEOUT'
        ? 'The analysis took too long'
        : 'Unable to analyse this resume right now'

  const friendlyMessage =
    error.code === 'NETWORK_UNREACHABLE'
      ? 'The analysis backend is not connected yet or is currently offline. Start the server and try again.'
      : error.message

  return (
    <div
      role="alert"
      className="rounded-md border border-[#E5E5E0] bg-white p-5"
    >
      <h2 className="text-base font-medium text-[#18181B]">{friendlyTitle}</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
        {friendlyMessage}
      </p>

      <div className="mt-4 flex items-center gap-4">
        <button
          type="button"
          onClick={onRetry}
          className="rounded-md bg-[#C65D36] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#B0502D]"
        >
          Try again
        </button>
        <button
          type="button"
          onClick={onDismiss}
          className="text-sm text-[#71717A] hover:text-[#18181B]"
        >
          Dismiss
        </button>
      </div>
    </div>
  )
}
