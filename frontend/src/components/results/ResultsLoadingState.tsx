interface ResultsLoadingStateProps {
  resumeName: string
  onCancel: () => void
}

export function ResultsLoadingState({
  resumeName,
  onCancel,
}: ResultsLoadingStateProps) {
  return (
    <div aria-live="polite" aria-busy="true" className="space-y-3">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-[#E5E5E0] border-t-[#C65D36]"
        />
        <p className="text-sm font-medium text-[#18181B]">
          Analysing {resumeName} against the job description...
        </p>
      </div>
      <p className="text-sm text-[#71717A]">
        This may take a moment. You can{' '}
        <button
          type="button"
          onClick={onCancel}
          className="text-[#18181B] underline decoration-[#D4D4D0] underline-offset-4 hover:decoration-[#18181B]"
        >
          cancel
        </button>{' '}
        anytime.
      </p>
    </div>
  )
}
