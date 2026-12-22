
export function Footer() {
  return (
    <footer className="mt-12 border-t border-[#E1DFD7] bg-[#F7F6F2]">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-3 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12 xl:px-16">

        <a
          href="#top"
          className="text-lg font-bold tracking-[-0.045em] text-[#252720]"
        >
          jobfolio<span className="text-[#A17B56]">.</span>
        </a>

        <p className="text-xs leading-5 text-[#898477]">
          Make your next application count.
        </p>

        <p className="text-xs text-[#898477]">
          Resume &amp; job description analysis
        </p>

      </div>
    </footer>
  )
}
