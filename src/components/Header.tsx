export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-zinc-800/80 bg-[#08080a]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-[1320px] px-4 md:px-6 h-[64px] flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-9 w-9 rounded-[10px] bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mono font-bold text-black text-[13px]">
            FF
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="mono font-bold tracking-[0.14em] text-[13px] md:text-[14px]">
                FIRE FIGHTING SUITE — NFPA 13
              </h1>
              <span className="hidden md:inline-flex text-[10px] mono px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">
                Next.js 15 + TypeScript
              </span>
            </div>
            <div className="flex items-center gap-2 -mt-0.5">
              <p className="text-[11px] text-zinc-500 mono">
                v2.1 • hazen-williams • hydraulic calc
              </p>
              <p className="arabic text-[11px] text-zinc-500">
                نظام مكافحة الحريق
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-1.5 px-3 h-8 rounded-full bg-zinc-900 border border-zinc-800">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="mono text-[11px] text-zinc-300">
              CALCULATING • LIVE
            </span>
          </div>
          <div className="mono text-[11px] px-2.5 py-1 rounded bg-orange-500 text-black font-bold">
            NFPA 13 • 2022
          </div>
        </div>
      </div>
    </header>
  )
}
