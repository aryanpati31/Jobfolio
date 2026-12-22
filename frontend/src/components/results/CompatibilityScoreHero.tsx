
import type { MatchAnalysisResult } from '../../types/matching'
import { formatAnalysisDate, getScoreTier } from '../../utils/formatters'

interface CompatibilityScoreHeroProps {
  result: MatchAnalysisResult
}

export function CompatibilityScoreHero({ result }: CompatibilityScoreHeroProps) {
  const score = Math.max(0, Math.min(100, Math.round(result.compatibilityScore)))
  const tier = getScoreTier(score)

  return (
    <section className="overflow-hidden rounded-2xl border border-[#E1DFD7] bg-[#FFFDFC]">

      <div className="flex flex-col gap-8 p-6 sm:p-9 lg:flex-row lg:items-center lg:justify-between">

        {/* Score */}
        <div className="flex items-center gap-6 sm:gap-8">
          <div
            className="relative flex h-32 w-32 shrink-0 items-center justify-center rounded-full sm:h-40 sm:w-40"
            style={{
              background: `conic-gradient(${tier.barColor} ${score * 3.6}deg, #EAE8E1 ${score * 3.6}deg)`,
            }}
            role="img"
            aria-label={`Overall compatibility score: ${score}%`}
          >
            <div className="absolute inset-[9px] flex flex-col items-center justify-center rounded-full bg-[#FFFDFC]">
              <span className="text-4xl font-semibold tracking-[-0.06em] text-[#252720] sm:text-5xl">
                {score}
                <span className="text-2xl">%</span>
              </span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#898477]">
                Match score
              </span>
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#A17B56]">
              OVERALL COMPATIBILITY
            </p>

            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#252720] sm:text-3xl">
              {tier.label}
            </h2>

            <p className="mt-2 max-w-sm break-words text-sm leading-6 text-[#77766F]">
              Your resume's alignment with the skills and requirements identified in this job description.
            </p>
          </div>
        </div>

        {/* Analysis information */}
        <div className="min-w-0 border-t border-[#EAE7DF] pt-5 lg:max-w-[260px] lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#898477]">
            ANALYSED RESUME
          </p>

          <p
            className="mt-2 break-words text-sm font-semibold text-[#252720]"
            title={result.resumeFileName}
          >
            {result.resumeFileName}
          </p>

          <p className="mt-4 text-xs text-[#898477]">
            Analysis date
          </p>

          <p className="mt-1 text-sm font-medium text-[#625F56]">
            {formatAnalysisDate(result.analyzedAt)}
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="border-t border-[#EAE7DF] px-6 py-5 sm:px-9">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="text-sm font-medium text-[#625F56]">
            Compatibility overview
          </span>

          <span className="text-sm font-semibold tabular-nums text-[#252720]">
            {score}/100
          </span>
        </div>

        <div
          className="h-2.5 w-full overflow-hidden rounded-full bg-[#EAE8E1]"
          role="progressbar"
          aria-label="Resume compatibility"
          aria-valuenow={score}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full transition-all duration-700 ease-out"
            style={{
              width: `${score}%`,
              backgroundColor: tier.barColor,
            }}
          />
        </div>
      </div>

      {/* Summary */}
      {result.summary && (
        <div className="border-t border-[#EAE7DF] bg-[#FAF9F6] px-6 py-5 sm:px-9">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#A17B56]">
            MATCH SUMMARY
          </p>

          <p className="max-w-5xl text-sm leading-7 text-[#625F56] sm:text-base">
            {result.summary}
          </p>
        </div>
      )}

    </section>
  )
}
