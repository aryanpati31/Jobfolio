
import { FileSearch, ChartNoAxesCombined, Target } from 'lucide-react'

export function ResultsEmptyState() {
  return (
    <section className="mt-10 rounded-2xl border border-[#E1DFD7] bg-[#FFFDFC] p-6 sm:p-9">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A17B56]">
            WHAT YOU'LL GET
          </p>

          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#252720] sm:text-3xl">
            Your match report starts here.
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-7 text-[#77766F]">
            Upload your resume and add a job description to see how closely
            your experience aligns with the role.
          </p>
        </div>

        <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#EDEAE2] sm:flex">
          <FileSearch size={27} strokeWidth={1.5} className="text-[#766B59]" />
        </div>
      </div>

      <div className="mt-8 grid gap-3 md:grid-cols-3">
        <div className="rounded-xl border border-[#EAE7DF] bg-[#FAF9F6] p-5">
          <Target size={21} strokeWidth={1.7} className="text-[#A17B56]" />
          <h3 className="mt-4 text-sm font-semibold text-[#252720]">
            Match score
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#77766F]">
            Understand how well your resume aligns with the job requirements.
          </p>
        </div>

        <div className="rounded-xl border border-[#EAE7DF] bg-[#FAF9F6] p-5">
          <ChartNoAxesCombined size={21} strokeWidth={1.7} className="text-[#A17B56]" />
          <h3 className="mt-4 text-sm font-semibold text-[#252720]">
            Skills breakdown
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#77766F]">
            See which required and preferred skills match your experience.
          </p>
        </div>

        <div className="rounded-xl border border-[#EAE7DF] bg-[#FAF9F6] p-5">
          <FileSearch size={21} strokeWidth={1.7} className="text-[#A17B56]" />
          <h3 className="mt-4 text-sm font-semibold text-[#252720]">
            Improvement insights
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#77766F]">
            Identify skill gaps and get practical suggestions for improvement.
          </p>
        </div>
      </div>
    </section>
  )
}
