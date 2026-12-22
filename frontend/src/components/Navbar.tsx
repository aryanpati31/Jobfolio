
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E1DFD7] bg-[#F7F6F2]/95 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12 xl:px-16">

        <a
          href="#top"
          className="group inline-flex items-center gap-3"
          aria-label="Jobfolio home"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#252720] text-lg font-bold tracking-tight text-[#F7F6F2]">
            J
          </div>

          <span className="text-2xl font-bold tracking-[-0.055em] text-[#252720] sm:text-[26px]">
            jobfolio<span className="text-[#A17B56]">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-2 sm:flex">
          <span className="h-2 w-2 rounded-full bg-[#78916C]" />
          <span className="text-sm font-medium text-[#77766F]">
            Resume &amp; role analysis
          </span>
        </div>

      </div>
    </header>
  )
}
