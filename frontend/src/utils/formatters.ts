export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  const kb = bytes / 1024
  if (kb < 1024) return `${kb.toFixed(kb >= 100 ? 0 : 1)} KB`
  const mb = kb / 1024
  return `${mb.toFixed(2)} MB`
}

export function countWords(text: string): number {
  const trimmed = text.trim()
  if (!trimmed) return 0
  return trimmed.split(/\s+/).length
}

export function formatAnalysisDate(isoDate: string): string {
  const parsed = new Date(isoDate)
  if (Number.isNaN(parsed.getTime())) return isoDate
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsed)
}

export interface ScoreTierInfo {
  label: string
  toneClass: string
  barColor: string
}

export function getScoreTier(score: number): ScoreTierInfo {
  if (score >= 82) {
    return {
      label: 'Strong match',
      toneClass: 'text-[#18181B]',
      barColor: '#C65D36',
    }
  }
  if (score >= 65) {
    return {
      label: 'Good match with a few gaps',
      toneClass: 'text-[#18181B]',
      barColor: '#C65D36',
    }
  }
  if (score >= 45) {
    return {
      label: 'Partial match',
      toneClass: 'text-[#52525B]',
      barColor: '#C65D36',
    }
  }
  return {
    label: 'Low match',
    toneClass: 'text-[#52525B]',
    barColor: '#9E4224',
  }
}
