import type { FileValidationResult, ResumeFormat } from '../types/matching'

export const MAX_RESUME_SIZE_BYTES = 10 * 1024 * 1024 // 10 MB

const PDF_MIME_TYPES = new Set([
  'application/pdf',
  'application/x-pdf',
  'application/acrobat',
  'applications/vnd.pdf',
])

const DOCX_MIME_TYPES = new Set([
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/zip',
  'application/x-zip-compressed',
])

function getFileExtension(filename: string): string {
  const lastDot = filename.lastIndexOf('.')
  if (lastDot === -1) return ''
  return filename.slice(lastDot).toLowerCase()
}

async function inspectMagicBytes(file: File, format: ResumeFormat): Promise<boolean> {
  try {
    const buffer = await file.slice(0, 4).arrayBuffer()
    if (buffer.byteLength < 4) return false

    const bytes = new Uint8Array(buffer)
    if (format === 'PDF') {
      // %PDF
      return bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46
    }

    // DOCX is an OpenXML ZIP container: PK\x03\x04 or empty archive PK\x05\x06
    const isPk = bytes[0] === 0x50 && bytes[1] === 0x4b
    const isZipHeader =
      (bytes[2] === 0x03 && bytes[3] === 0x04) || (bytes[2] === 0x05 && bytes[3] === 0x06)
    return isPk && isZipHeader
  } catch {
    return false
  }
}

export async function validateResumeFile(file: File): Promise<FileValidationResult> {
  const ext = getFileExtension(file.name)
  const mime = file.type.trim().toLowerCase()

  if (ext === '.doc') {
    return {
      valid: false,
      error:
        'Legacy .doc files are not supported. Please save the resume as .docx or export it to .pdf.',
    }
  }

  let detectedFormat: ResumeFormat

  if (ext === '.pdf') {
    const mimeAllowed =
      mime === '' || mime === 'application/octet-stream' || PDF_MIME_TYPES.has(mime)
    if (!mimeAllowed) {
      return {
        valid: false,
        error: `The file "${file.name}" has a .pdf extension, but its MIME type (${file.type}) is not a valid PDF document.`,
      }
    }
    detectedFormat = 'PDF'
  } else if (ext === '.docx') {
    const mimeAllowed =
      mime === '' || mime === 'application/octet-stream' || DOCX_MIME_TYPES.has(mime)
    if (!mimeAllowed) {
      return {
        valid: false,
        error: `The file "${file.name}" has a .docx extension, but its MIME type (${file.type}) does not match Word OpenXML.`,
      }
    }
    detectedFormat = 'DOCX'
  } else {
    return {
      valid: false,
      error: `Unsupported file format${ext ? ` (${ext})` : ''}. Please select a .pdf or .docx resume.`,
    }
  }

  if (file.size === 0) {
    return {
      valid: false,
      error: `"${file.name}" is empty (0 bytes). Please select a valid resume document.`,
    }
  }

  if (file.size > MAX_RESUME_SIZE_BYTES) {
    return {
      valid: false,
      error: `"${file.name}" exceeds the 10 MB upload limit. Please compress the file or upload a smaller document.`,
    }
  }

  const signatureVerified = await inspectMagicBytes(file, detectedFormat)

  return {
    valid: true,
    resume: {
      file,
      name: file.name,
      sizeBytes: file.size,
      format: detectedFormat,
      mimeType: file.type || (detectedFormat === 'PDF' ? 'application/pdf' : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'),
      lastModified: file.lastModified,
      signatureVerified,
    },
  }
}
