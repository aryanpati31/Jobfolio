
export type ResumeFormat = 'PDF' | 'DOCX'

export interface UploadedResume {
  file: File
  name: string
  sizeBytes: number
  format: ResumeFormat
  mimeType: string
  lastModified: number
  signatureVerified: boolean
}

export interface FileValidationResult {
  valid: boolean
  resume?: UploadedResume
  error?: string
}

export type SkillPriority = 'core' | 'preferred'

export interface MatchedSkill {
  name: string
  category: string
  priority: SkillPriority
  confidence?: number
  evidence?: string
}

export type MissingSkillImportance = 'critical' | 'recommended' | 'nice_to_have'

export interface MissingSkill {
  name: string
  category: string
  importance: MissingSkillImportance
  recommendation?: string
}

export interface SkillGapDimension {
  dimension: string
  candidateScore: number
  roleRequirement: number
  gap: number
}

export interface ScoreBreakdown {
  requiredCoverage: number
  preferredCoverage: number
  weightedSkillCoverage: number
  textSimilarity: number
  skillWeight: number
  textWeight: number
}

export type InsightCategory = 'strength' | 'risk' | 'trajectory' | 'interview_focus'

export interface CandidateInsight {
  id: string
  category: InsightCategory
  title: string
  detail: string
  evidence?: string
}

export type AnalysisSource = 'fastapi' | 'sample_fixture'

export interface MatchAnalysisResult {
  analysisId: string
  analyzedAt: string
  roleTitle: string
  resumeFileName: string
  compatibilityScore: number
  verdictLabel: string
  summary: string
  matchedSkills: MatchedSkill[]
  missingSkills: MissingSkill[]
  matchedRequiredSkills?: string[]
  missingRequiredSkills?: string[]
  matchedPreferredSkills?: string[]
  missingPreferredSkills?: string[]
  requiredSkillCount?: number
  preferredSkillCount?: number
  scoreBreakdown?: ScoreBreakdown
  skillGapDimensions: SkillGapDimension[]
  insights: CandidateInsight[]
  source: AnalysisSource
  modelMetadata?: string
}

export type AnalysisViewState = 'empty' | 'loading' | 'results' | 'error'

export type AnalysisErrorCode =
  | 'VALIDATION_ERROR'
  | 'NETWORK_UNREACHABLE'
  | 'TIMEOUT'
  | 'SERVER_ERROR'
  | 'INVALID_RESPONSE'
  | 'CANCELLED'

export interface AnalysisError {
  code: AnalysisErrorCode
  title: string
  message: string
  endpoint?: string
  httpStatus?: number
  technicalDetail?: string
}

export interface JobDescriptionPreset {
  id: string
  roleTitle: string
  department: string
  location: string
  summary: string
  description: string
}
