
import { useId } from 'react'

interface JobDescriptionEditorProps {
  jobDescription: string
  error: string | null
  onJobDescriptionChange: (value: string) => void
  onJobDescriptionBlur: () => void
  disabled?: boolean
}

export function JobDescriptionEditor({
  jobDescription,
  error,
  onJobDescriptionChange,
  onJobDescriptionBlur,
  disabled = false,
}: JobDescriptionEditorProps) {
  const jdInputId = useId()
  const characterCount = jobDescription.trim().length

  return (
    <div className="flex h-full flex-col">
      <div className="mb-3 flex items-center justify-between gap-3">
        <label
          htmlFor={jdInputId}
          className="text-sm font-semibold text-[#252720]"
        >
          Job requirements
        </label>

        {jobDescription.length > 0 && (
          <button
            type="button"
            disabled={disabled}
            onClick={() => onJobDescriptionChange('')}
            className="text-sm font-medium text-[#898477] transition-colors hover:text-[#252720] disabled:opacity-50"
          >
            Clear text
          </button>
        )}
      </div>

      <div
        className={`flex min-h-[300px] flex-1 flex-col overflow-hidden rounded-xl border bg-[#FAF9F6] transition-colors sm:min-h-[340px] ${error
            ? 'border-[#C65D36]'
            : 'border-[#D9D6CC] focus-within:border-[#A17B56]'
          }`}
      >
        <textarea
          id={jdInputId}
          value={jobDescription}
          onChange={(e) => onJobDescriptionChange(e.target.value)}
          onBlur={onJobDescriptionBlur}
          disabled={disabled}
          placeholder={`Paste the job description here...\n\nInclude the role responsibilities, required skills, preferred qualifications and eligibility criteria for a more useful comparison.`}
          className="min-h-[250px] w-full flex-1 resize-y bg-transparent px-5 py-5 text-base leading-7 text-[#252720] placeholder:text-[#A29E93] focus:outline-none disabled:opacity-60 sm:min-h-[290px]"
        />

        <div className="flex items-center justify-between gap-3 border-t border-[#E7E4DC] px-5 py-3">
          <span className="text-xs text-[#898477]">
            {characterCount < 30
              ? `${30 - characterCount} more characters needed`
              : 'Ready for analysis'}
          </span>

          <span className="text-xs tabular-nums text-[#898477]">
            {characterCount} characters
          </span>
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-3 text-sm text-[#B91C1C]">
          {error}
        </p>
      )}

      <p className="mt-3 text-xs leading-5 text-[#898477]">
        Tip: Include the complete job description rather than only the job title.
      </p>
    </div>
  )
}
