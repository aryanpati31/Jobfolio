
import type { SkillGapDimension } from '../../types/matching'

interface SkillGapChartProps {
  dimensions: SkillGapDimension[]
}

export function SkillGapChart({ dimensions }: SkillGapChartProps) {
  if (dimensions.length === 0) return null

  return (
    <section className="border-t border-[#E5E5E0] pt-7">
      <h3 className="text-base font-semibold text-[#18181B]">
        Skill area comparison
      </h3>

      <p className="mt-1 text-sm text-[#71717A]">
        How your identified skills compare with the job requirements.
      </p>

      <div className="mt-6 space-y-6">
        {dimensions.map((item) => (
          <div key={item.dimension}>
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-[#18181B]">
                {item.dimension}
              </span>

              <span className="shrink-0 text-sm tabular-nums text-[#52525B]">
                {Math.round(item.candidateScore)}% /{' '}
                {Math.round(item.roleRequirement)}%
              </span>
            </div>

            <div className="relative h-2.5 overflow-hidden rounded-full bg-[#E5E5E0]">
              <div
                className="h-full rounded-full bg-[#C65D36] transition-all duration-500"
                style={{
                  width: `${Math.max(
                    0,
                    Math.min(100, item.candidateScore),
                  )}%`,
                }}
              />
            </div>

            <div className="mt-2 flex flex-col items-start gap-1.5 text-xs text-[#71717A]">
              <span>
                Your resume: {Math.round(item.candidateScore)}%
              </span>
              <span>
                Role target: {Math.round(item.roleRequirement)}%
              </span>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-[#71717A]">
        Coverage is based on skills identified by the matching engine, not
        a complete assessment of your actual abilities.
      </p>
    </section>
  )
}
