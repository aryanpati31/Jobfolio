
import { useId, useRef, useState } from 'react'
import type { ChangeEvent, DragEvent } from 'react'
import type { UploadedResume } from '../types/matching'
import { validateResumeFile } from '../utils/fileValidation'
import { formatFileSize } from '../utils/formatters'

interface ResumeUploadZoneProps {
  resume: UploadedResume | null
  error: string | null
  onResumeSelected: (resume: UploadedResume) => void
  onResumeError: (errorMessage: string) => void
  onClearResume: () => void
  disabled?: boolean
}

const ACCEPTED_INPUT =
  '.pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document'

export function ResumeUploadZone({
  resume,
  error,
  onResumeSelected,
  onResumeError,
  onClearResume,
  disabled = false,
}: ResumeUploadZoneProps) {
  const inputId = useId()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const dragCounterRef = useRef(0)
  const [isDragging, setIsDragging] = useState(false)
  const [isValidating, setIsValidating] = useState(false)

  const handleFile = async (file: File | undefined) => {
    if (!file || disabled) return

    setIsValidating(true)

    try {
      const result = await validateResumeFile(file)

      if (result.valid && result.resume) {
        onResumeSelected(result.resume)
      } else {
        onResumeError(result.error || 'Selected file could not be validated.')
      }
    } finally {
      setIsValidating(false)
    }
  }

  const handleInputChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    await handleFile(file)
    event.target.value = ''
  }

  const openFilePicker = () => {
    if (disabled || isValidating) return
    fileInputRef.current?.click()
  }

  const handleDragEnter = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.stopPropagation()

    if (disabled) return

    dragCounterRef.current += 1
    setIsDragging(true)
  }

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.stopPropagation()

    if (!disabled && event.dataTransfer) {
      event.dataTransfer.dropEffect = 'copy'
    }
  }

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.stopPropagation()

    dragCounterRef.current = Math.max(0, dragCounterRef.current - 1)

    if (dragCounterRef.current === 0) {
      setIsDragging(false)
    }
  }

  const handleDrop = async (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.stopPropagation()

    dragCounterRef.current = 0
    setIsDragging(false)

    if (disabled) return

    const files = event.dataTransfer?.files

    if (!files || files.length === 0) return

    if (files.length > 1) {
      onResumeError('Please drop one resume file at a time (PDF or DOCX).')
      return
    }

    await handleFile(files[0])
  }

  return (
    <div className="flex h-full flex-col">
      <input
        ref={fileInputRef}
        id={inputId}
        type="file"
        accept={ACCEPTED_INPUT}
        onChange={handleInputChange}
        className="sr-only"
        disabled={disabled}
      />

      {!resume ? (
        <div
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`flex min-h-[300px] flex-1 flex-col items-center justify-center rounded-xl border-2 border-dashed px-5 py-10 text-center transition-colors sm:min-h-[340px] ${isDragging
              ? 'border-[#A17B56] bg-[#A17B56]/[0.06]'
              : error
                ? 'border-[#C65D36] bg-[#FFF9F6]'
                : 'border-[#D9D6CC] bg-[#FAF9F6] hover:border-[#A17B56] hover:bg-[#F8F6F1]'
            } ${disabled ? 'pointer-events-none opacity-60' : ''}`}
        >
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EDEAE2]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-8 w-8 text-[#625C50]"
              aria-hidden="true"
            >
              <path
                d="M12 16V4M7.5 8.5L12 4L16.5 8.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M5 14.5V18.5C5 19.3 5.7 20 6.5 20H17.5C18.3 20 19 19.3 19 18.5V14.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <h3 className="text-lg font-semibold tracking-tight text-[#252720] sm:text-xl">
            {isValidating
              ? 'Checking your resume...'
              : isDragging
                ? 'Drop your resume here'
                : 'Upload your resume'}
          </h3>

          <p className="mt-2 max-w-xs text-sm leading-6 text-[#77766F]">
            Drag and drop your file here, or browse your computer to select it.
          </p>

          <button
            type="button"
            onClick={openFilePicker}
            disabled={disabled || isValidating}
            className="mt-7 inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#252720] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#414239] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A17B56] focus-visible:ring-offset-2 disabled:opacity-50"
          >
            {isValidating ? 'Please wait...' : 'Choose a file'}
          </button>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-[#898477]">
            <span className="rounded-md border border-[#E2DFD6] bg-white px-2.5 py-1.5">
              PDF
            </span>
            <span className="rounded-md border border-[#E2DFD6] bg-white px-2.5 py-1.5">
              DOCX
            </span>
            <span>Maximum size: 10 MB</span>
          </div>
        </div>
      ) : (
        <div
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`flex min-h-[300px] flex-1 flex-col items-center justify-center rounded-xl border px-5 py-10 text-center sm:min-h-[340px] ${isDragging
              ? 'border-[#A17B56] bg-[#A17B56]/[0.06]'
              : 'border-[#D9D6CC] bg-[#FAF9F6]'
            }`}
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E7EEE3]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-8 w-8 text-[#55704C]"
              aria-hidden="true"
            >
              <path
                d="M7 3.5H14L19 8.5V19C19 19.8 18.3 20.5 17.5 20.5H7C6.2 20.5 5.5 19.8 5.5 19V5C5.5 4.2 6.2 3.5 7 3.5Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M13.5 3.8V9H18.7M8.5 14L10.5 16L15.5 11"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-[#718268]">
            Resume uploaded
          </p>

          <h3
            className="mt-3 max-w-full break-all text-lg font-semibold text-[#252720]"
            title={resume.name}
          >
            {resume.name}
          </h3>

          <p className="mt-2 text-sm text-[#77766F]">
            {resume.format} · {formatFileSize(resume.sizeBytes)}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={openFilePicker}
              disabled={disabled || isValidating}
              className="rounded-lg bg-[#252720] px-5 py-3 text-sm font-semibold text-white hover:bg-[#414239] disabled:opacity-50"
            >
              Replace resume
            </button>

            <button
              type="button"
              onClick={onClearResume}
              disabled={disabled}
              className="rounded-lg border border-[#D9D6CC] bg-white px-5 py-3 text-sm font-medium text-[#625F56] hover:bg-[#F4F2EC] disabled:opacity-50"
            >
              Remove
            </button>
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-3 text-sm text-[#B91C1C]">
          {error}
        </p>
      )}
    </div>
  )
}
