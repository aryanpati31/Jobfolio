
import { Suspense, lazy } from 'react'
import type { MatchAnalysisResult } from '../../types/matching'
import { CandidateInsightsPanel } from './CandidateInsightsPanel'
import { CompatibilityScoreHero } from './CompatibilityScoreHero'
import { SkillsAlignmentMatrix } from './SkillsAlignmentMatrix'

const SkillGapChart = lazy(() =>
  import('./SkillGapChart').then((module) => ({
    default: module.SkillGapChart,
  })),
)

interface ResultsDossierProps {
  result: MatchAnalysisResult
  onClearResults: () => void
}

export function ResultsDossier({
  result,
  onClearResults,
}: ResultsDossierProps) {
  return (
    <section
      aria-label="Analysis results"
      className="space-y-8 sm:space-y-10"
    >
      {/* Report heading */}
      <div className="flex flex-col gap-4 border-b border-[#E1DFD7] pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#A17B56]">
            YOUR ANALYSIS REPORT
          </p>

          <h2 className="text-3xl font-semibold tracking-[-0.04em] text-[#252720] sm:text-4xl">
            Your match results.
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[#77766F] sm:text-base">
            Here's how your resume compares with the job requirements,
            including your strengths and areas where you can improve.
          </p>
        </div>

        <button
          type="button"
          onClick={onClearResults}
          className="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-lg border border-[#D9D6CC] bg-[#FFFDFC] px-4 py-2 text-sm font-medium text-[#625F56] transition-colors hover:border-[#A17B56] hover:bg-[#F4F2EC]"
        >
          New analysis
        </button>
      </div>

      {/* Overall compatibility */}
      <CompatibilityScoreHero result={result} />

      {/* Skills comparison */}
      <div className="space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#A17B56]">
            SKILL BREAKDOWN
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#252720]">
            Skills alignment
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#77766F]">
            Review the skills identified in your resume and the
            requirements that may need more attention.
          </p>
        </div>

        <SkillsAlignmentMatrix
          matchedSkills={result.matchedSkills}
          missingSkills={result.missingSkills}
        />
      </div>

      {/* Skill gap chart */}
      {result.skillGapDimensions.length > 0 && (
        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#A17B56]">
              COMPARISON
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#252720]">
              Skill coverage
            </h3>
          </div>

          <Suspense
            fallback={
              <div className="rounded-xl border border-[#E1DFD7] bg-[#FFFDFC] p-6">
                <p className="text-sm text-[#77766F]">
                  Loading skill breakdown...
                </p>
              </div>
            }
          >
            <SkillGapChart dimensions={result.skillGapDimensions} />
          </Suspense>
        </div>
      )}

      {/* Candidate insights */}
      {result.insights.length > 0 && (
        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#A17B56]">
              NEXT STEPS
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#252720]">
              Insights and recommendations
            </h3>
          </div>

          <CandidateInsightsPanel insights={result.insights} />
        </div>
      )}

      {/* Report footer */}
      <div className="flex flex-col gap-3 border-t border-[#E1DFD7] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-[#898477]">
          Jobfolio · Resume and job description analysis
        </p>

        <button
          type="button"
          onClick={onClearResults}
          className="text-sm font-medium text-[#77766F] underline decoration-[#D9D6CC] underline-offset-4 transition-colors hover:text-[#252720] hover:decoration-[#252720]"
        >
          Start a new analysis
        </button>
      </div>
    </section>
  )
}
