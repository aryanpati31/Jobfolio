
import type {
  AnalysisError,
  CandidateInsight,
  InsightCategory,
  MatchAnalysisResult,
  MatchedSkill,
  MissingSkill,
  MissingSkillImportance,
  SkillGapDimension,
  SkillPriority,
} from '../types/matching'

const RAW_ENV_API_URL = import.meta.env.VITE_API_BASE_URL as string | undefined

export const DEFAULT_API_BASE_URL =
  RAW_ENV_API_URL && RAW_ENV_API_URL.trim().length > 0
    ? RAW_ENV_API_URL.trim().replace(/\/+$/, '')
    : 'http://localhost:8000'

export const ANALYZE_PATH = '/api/v1/analyze'

export class MatchApiError extends Error {
  readonly details: AnalysisError

  constructor(details: AnalysisError) {
    super(details.message)
    this.name = 'MatchApiError'
    this.details = details
  }
}

export interface AnalyzeMatchRequest {
  file: File
  jobDescription: string
  roleTitle?: string
  apiBaseUrl?: string
  signal?: AbortSignal
  timeoutMs?: number
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null
}

function clampScore(value: unknown): number {
  const num = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(num)) return 0
  return Math.max(0, Math.min(100, Math.round(num)))
}

function normalizePriority(value: unknown): SkillPriority {
  return value === 'preferred' ? 'preferred' : 'core'
}

function normalizeImportance(value: unknown): MissingSkillImportance {
  if (value === 'critical' || value === 'nice_to_have') return value
  return 'recommended'
}

function normalizeInsightCategory(value: unknown): InsightCategory {
  if (
    value === 'strength' ||
    value === 'risk' ||
    value === 'trajectory' ||
    value === 'interview_focus'
  ) {
    return value
  }

  return 'strength'
}

function parseStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return []

  return value.filter(
    (item): item is string => typeof item === 'string',
  )
}

/**
 * Adapts either camelCase or FastAPI snake_case JSON responses into the
 * frontend's canonical MatchAnalysisResult contract.
 */
function parseFastApiMatchResponse(
  payload: unknown,
  fallbackRoleTitle: string,
  fallbackFileName: string,
): MatchAnalysisResult | null {
  const root = asRecord(payload)
  if (!root) return null

  const rawScore = root.compatibilityScore ?? root.compatibility_score

  if (typeof rawScore !== 'number' && typeof rawScore !== 'string') {
    return null
  }

  const numericScore = Number(rawScore)

  if (!Number.isFinite(numericScore)) {
    return null
  }

  const rawMatched = root.matchedSkills ?? root.matched_skills
  const rawMissing = root.missingSkills ?? root.missing_skills
  const rawDimensions = root.skillGapDimensions ?? root.skill_gap_dimensions
  const rawInsights = root.insights ?? root.candidate_insights

  const matchedRequiredSkills = parseStringArray(
    root.matched_required_skills ?? root.matchedRequiredSkills,
  )

  const missingRequiredSkills = parseStringArray(
    root.missing_required_skills ?? root.missingRequiredSkills,
  )

  const matchedPreferredSkills = parseStringArray(
    root.matched_preferred_skills ?? root.matchedPreferredSkills,
  )

  const missingPreferredSkills = parseStringArray(
    root.missing_preferred_skills ?? root.missingPreferredSkills,
  )

  const rawScoreBreakdown = asRecord(
    root.score_breakdown ?? root.scoreBreakdown,
  )

  if (!Array.isArray(rawMatched) || !Array.isArray(rawMissing)) {
    return null
  }

  const matchedSkills: MatchedSkill[] = rawMatched
    .map((item): MatchedSkill | null => {
      const rec = asRecord(item)

      if (!rec || typeof rec.name !== 'string') {
        return null
      }

      return {
        name: rec.name,
        category:
          typeof rec.category === 'string' ? rec.category : 'General',
        priority: normalizePriority(rec.priority),
        confidence:
          typeof rec.confidence === 'number'
            ? clampScore(rec.confidence)
            : undefined,
        evidence:
          typeof rec.evidence === 'string' ? rec.evidence : undefined,
      }
    })
    .filter((item): item is MatchedSkill => item !== null)

  const missingSkills: MissingSkill[] = rawMissing
    .map((item): MissingSkill | null => {
      const rec = asRecord(item)

      if (!rec || typeof rec.name !== 'string') {
        return null
      }

      return {
        name: rec.name,
        category:
          typeof rec.category === 'string' ? rec.category : 'General',
        importance: normalizeImportance(rec.importance),
        recommendation:
          typeof rec.recommendation === 'string'
            ? rec.recommendation
            : undefined,
      }
    })
    .filter((item): item is MissingSkill => item !== null)

  const skillGapDimensions: SkillGapDimension[] = Array.isArray(rawDimensions)
    ? rawDimensions
      .map((item): SkillGapDimension | null => {
        const rec = asRecord(item)

        if (!rec || typeof rec.dimension !== 'string') {
          return null
        }

        const candidateScore = clampScore(
          rec.candidateScore ?? rec.candidate_score,
        )

        const roleRequirement = clampScore(
          rec.roleRequirement ?? rec.role_requirement ?? 100,
        )

        const gap =
          typeof rec.gap === 'number'
            ? Math.max(0, Math.round(rec.gap))
            : Math.max(0, roleRequirement - candidateScore)

        return {
          dimension: rec.dimension,
          candidateScore,
          roleRequirement,
          gap,
        }
      })
      .filter((item): item is SkillGapDimension => item !== null)
    : []

  const insights: CandidateInsight[] = Array.isArray(rawInsights)
    ? rawInsights
      .map((item, index): CandidateInsight | null => {
        const rec = asRecord(item)

        if (
          !rec ||
          typeof rec.title !== 'string' ||
          typeof rec.detail !== 'string'
        ) {
          return null
        }

        return {
          id:
            typeof rec.id === 'string'
              ? rec.id
              : `insight-${index + 1}`,
          category: normalizeInsightCategory(rec.category),
          title: rec.title,
          detail: rec.detail,
          evidence:
            typeof rec.evidence === 'string'
              ? rec.evidence
              : undefined,
        }
      })
      .filter((item): item is CandidateInsight => item !== null)
    : []

  const score = clampScore(numericScore)

  const scoreBreakdown = rawScoreBreakdown
    ? {
      requiredCoverage: clampScore(
        rawScoreBreakdown.required_coverage ??
        rawScoreBreakdown.requiredCoverage,
      ),
      preferredCoverage: clampScore(
        rawScoreBreakdown.preferred_coverage ??
        rawScoreBreakdown.preferredCoverage,
      ),
      weightedSkillCoverage: clampScore(
        rawScoreBreakdown.weighted_skill_coverage ??
        rawScoreBreakdown.weightedSkillCoverage,
      ),
      textSimilarity: clampScore(
        rawScoreBreakdown.text_similarity ??
        rawScoreBreakdown.textSimilarity,
      ),
      skillWeight: clampScore(
        rawScoreBreakdown.skill_weight ??
        rawScoreBreakdown.skillWeight,
      ),
      textWeight: clampScore(
        rawScoreBreakdown.text_weight ??
        rawScoreBreakdown.textWeight,
      ),
    }
    : undefined

  return {
    analysisId:
      typeof (root.analysisId ?? root.analysis_id) === 'string'
        ? String(root.analysisId ?? root.analysis_id)
        : `run-${Date.now()}`,

    analyzedAt:
      typeof (root.analyzedAt ?? root.analyzed_at) === 'string'
        ? String(root.analyzedAt ?? root.analyzed_at)
        : new Date().toISOString(),

    roleTitle:
      typeof (root.roleTitle ?? root.role_title) === 'string'
        ? String(root.roleTitle ?? root.role_title)
        : fallbackRoleTitle || 'Target Role Specification',

    resumeFileName:
      typeof (root.resumeFileName ?? root.resume_file_name) === 'string'
        ? String(root.resumeFileName ?? root.resume_file_name)
        : fallbackFileName,

    compatibilityScore: score,

    verdictLabel:
      typeof (root.verdictLabel ?? root.verdict_label) === 'string'
        ? String(root.verdictLabel ?? root.verdict_label)
        : 'Evaluated by FastAPI Engine',

    summary:
      typeof root.summary === 'string'
        ? root.summary
        : 'Candidate evaluation completed against the submitted role specification.',

    matchedSkills,
    missingSkills,

    matchedRequiredSkills,
    missingRequiredSkills,
    matchedPreferredSkills,
    missingPreferredSkills,

    requiredSkillCount: clampScore(
      root.required_skill_count ?? root.requiredSkillCount,
    ),

    preferredSkillCount: clampScore(
      root.preferred_skill_count ?? root.preferredSkillCount,
    ),

    scoreBreakdown,

    skillGapDimensions,
    insights,

    source: 'fastapi',

    modelMetadata:
      typeof (root.modelMetadata ?? root.model_metadata) === 'string'
        ? String(root.modelMetadata ?? root.model_metadata)
        : undefined,
  }
}

export async function analyzeResumeMatch({
  file,
  jobDescription,
  roleTitle,
  apiBaseUrl = DEFAULT_API_BASE_URL,
  signal,
  timeoutMs = 30000,
}: AnalyzeMatchRequest): Promise<MatchAnalysisResult> {
  const cleanBase =
    apiBaseUrl.trim().replace(/\/+$/, '') || DEFAULT_API_BASE_URL

  const endpoint = `${cleanBase}${ANALYZE_PATH}`

  const formData = new FormData()
  formData.append('resume', file)
  formData.append('job_description', jobDescription.trim())

  if (roleTitle && roleTitle.trim().length > 0) {
    formData.append('role_title', roleTitle.trim())
  }

  const timeoutController = new AbortController()
  let timedOut = false

  const timeoutId = window.setTimeout(() => {
    timedOut = true
    timeoutController.abort()
  }, timeoutMs)

  const handleExternalAbort = () => {
    timeoutController.abort()
  }

  if (signal) {
    if (signal.aborted) {
      window.clearTimeout(timeoutId)

      throw new MatchApiError({
        code: 'CANCELLED',
        title: 'Analysis Cancelled',
        message: 'The match request was cancelled before it was sent.',
        endpoint,
      })
    }

    signal.addEventListener('abort', handleExternalAbort, {
      once: true,
    })
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      body: formData,
      signal: timeoutController.signal,
      headers: {
        Accept: 'application/json',
      },
    })

    if (!response.ok) {
      let detailMessage = `FastAPI returned HTTP ${response.status} (${response.statusText || 'Error'}).`

      try {
        const errorBody: unknown = await response.json()
        const rec = asRecord(errorBody)

        if (rec && typeof rec.detail === 'string') {
          detailMessage = rec.detail
        } else if (rec && typeof rec.message === 'string') {
          detailMessage = rec.message
        }
      } catch {
        // Response body was not JSON; preserve status message.
      }

      throw new MatchApiError({
        code: 'SERVER_ERROR',
        title: `Analysis Endpoint Returned ${response.status}`,
        message: detailMessage,
        endpoint,
        httpStatus: response.status,
      })
    }

    let rawJson: unknown

    try {
      rawJson = await response.json()
    } catch {
      throw new MatchApiError({
        code: 'INVALID_RESPONSE',
        title: 'Malformed JSON Response',
        message:
          'The backend responded with HTTP 200, but the response body was not valid JSON.',
        endpoint,
        httpStatus: response.status,
      })
    }

    const parsed = parseFastApiMatchResponse(
      rawJson,
      roleTitle?.trim() || '',
      file.name,
    )

    if (!parsed) {
      throw new MatchApiError({
        code: 'INVALID_RESPONSE',
        title: 'Unexpected Response Schema',
        message:
          'The FastAPI response did not match the expected TalentMatch analysis contract (compatibility_score, matched_skills, missing_skills).',
        endpoint,
        httpStatus: response.status,
      })
    }

    return parsed
  } catch (err) {
    if (err instanceof MatchApiError) {
      throw err
    }

    if (err instanceof DOMException && err.name === 'AbortError') {
      if (timedOut) {
        throw new MatchApiError({
          code: 'TIMEOUT',
          title: 'Analysis Request Timed Out',
          message: `The FastAPI service at ${endpoint} did not respond within ${Math.round(timeoutMs / 1000)} seconds.`,
          endpoint,
        })
      }

      throw new MatchApiError({
        code: 'CANCELLED',
        title: 'Analysis Cancelled',
        message: 'The active analysis request was cancelled.',
        endpoint,
      })
    }

    const rawMsg =
      err instanceof Error ? err.message : 'Network request failed.'

    throw new MatchApiError({
      code: 'NETWORK_UNREACHABLE',
      title: 'FastAPI Backend Not Connected Yet',
      message:
        'Could not reach the analysis service. TalentMatch AI will never fabricate or simulate match scores—connect the FastAPI matching backend to evaluate real resumes.',
      endpoint,
      technicalDetail: rawMsg,
    })
  } finally {
    window.clearTimeout(timeoutId)

    if (signal) {
      signal.removeEventListener('abort', handleExternalAbort)
    }
  }
}
