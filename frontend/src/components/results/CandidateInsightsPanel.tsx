
import type { CandidateInsight } from '../../types/matching'

interface CandidateInsightsPanelProps {
  insights: CandidateInsight[]
}

export function CandidateInsightsPanel({
  insights,
}: CandidateInsightsPanelProps) {
  if (insights.length === 0) return null

  return (
    <section className="rounded-2xl border border-[#E1DFD7] bg-[#FFFDFC] p-5 sm:p-7">

      <div className="flex flex-col gap-2 border-b border-[#EAE7DF] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A17B56]">
            CAREER DEVELOPMENT
          </p>

          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#252720]">
            Your next steps
          </h3>

          <p className="mt-2 text-sm leading-6 text-[#77766F]">
            Practical suggestions based on the comparison of your resume
            and the job requirements.
          </p>
        </div>

        <span className="w-fit rounded-lg bg-[#EDEAE2] px-3 py-2 text-xs font-semibold text-[#625F56]">
          {insights.length} insights
        </span>
      </div>

      <div className="mt-5 space-y-3">
        {insights.map((insight, index) => (
          <article
            key={insight.id}
            className="flex gap-4 rounded-xl border border-[#EAE7DF] bg-[#FAF9F6] p-4 transition-colors hover:border-[#CFC9BA] sm:p-5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EDEAE2] text-sm font-semibold text-[#766B59]">
              {String(index + 1).padStart(2, '0')}
            </div>

            <div className="min-w-0 flex-1">
              <h4 className="text-base font-semibold leading-6 text-[#252720]">
                {insight.title}
              </h4>

              <p className="mt-2 text-sm leading-7 text-[#77766F]">
                {insight.detail}
              </p>
            </div>
          </article>
        ))}
      </div>

    </section>
  )
}
