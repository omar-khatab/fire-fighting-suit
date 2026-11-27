import { PipeData } from '@/lib/types'

interface HydraulicsTabProps {
  pipeData: PipeData
  setPipeData: (data: PipeData) => void
}

const diameterOptions = [1, 1.25, 1.5, 2, 2.5, 3, 4, 6]

export default function HydraulicsTab({ pipeData, setPipeData }: HydraulicsTabProps) {
  const updatePipe = (section: 'branch' | 'crossMain' | 'feedMain', field: 'diameter' | 'length', value: number) => {
    setPipeData({
      ...pipeData,
      [section]: {
        ...pipeData[section],
        [field]: value,
      },
    })
  }

  const updateElevation = (value: number) => {
    setPipeData({ ...pipeData, elevation: value })
  }

  const pipeSections = [
    {
      key: 'branch' as const,
      label: 'BRANCH Ø inch',
      ar: 'فرعي',
      value: pipeData.branch.diameter,
      length: pipeData.branch.length,
    },
    {
      key: 'crossMain' as const,
      label: 'CROSS MAIN Ø inch',
      ar: 'رئيسي عرضي',
      value: pipeData.crossMain.diameter,
      length: pipeData.crossMain.length,
    },
    {
      key: 'feedMain' as const,
      label: 'FEED MAIN Ø inch',
      ar: 'رئيسي تغذية',
      value: pipeData.feedMain.diameter,
      length: pipeData.feedMain.length,
    },
  ]

  return (
    <div className="rounded-[18px] bg-[#111113] border border-zinc-800 overflow-hidden">
      <div className="p-5 border-b border-zinc-800/70">
        <h2 className="mono text-[12px] font-bold tracking-widest text-zinc-200">
          PIPE INPUTS • المواسير
        </h2>
        <p className="mono text-[11px] text-zinc-500 mt-1">
          Hazen-Williams C=120 • Steel Sch.40
        </p>
      </div>
      <div className="p-5 space-y-5">
        {pipeSections.map((section) => (
          <div
            key={section.key}
            className="rounded-[12px] bg-[#18181b] border border-zinc-800 p-3"
          >
            <div className="flex justify-between items-center mb-3">
              <span className="mono text-[11px] text-zinc-300 font-bold">
                {section.label}
              </span>
              <span className="arabic text-[11px] text-zinc-500">{section.ar}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mono text-[10px] text-zinc-500">DIAMETER</label>
                <select
                  value={section.value}
                  onChange={(e) => updatePipe(section.key, 'diameter', parseFloat(e.target.value))}
                  className="mt-1 w-full h-[36px] rounded-[9px] bg-[#101012] border border-zinc-800 mono text-[13px] px-2"
                >
                  {diameterOptions.map((d) => (
                    <option key={d} value={d}>
                      {d}"
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mono text-[10px] text-zinc-500">LENGTH ft</label>
                <input
                  type="number"
                  value={section.length}
                  onChange={(e) => updatePipe(section.key, 'length', parseFloat(e.target.value) || 0)}
                  className="mt-1 w-full h-[36px] rounded-[9px] bg-[#101012] border border-zinc-800 mono text-[13px] px-2"
                />
              </div>
            </div>
          </div>
        ))}

        <div className="rounded-[12px] bg-[#18181b] border border-zinc-800 p-3">
          <div className="flex justify-between items-center mb-3">
            <span className="mono text-[11px] text-zinc-300 font-bold">ELEVATION</span>
            <span className="arabic text-[11px] text-zinc-500">الارتفاع</span>
          </div>
          <div>
            <label className="mono text-[10px] text-zinc-500">HEIGHT ft</label>
            <input
              type="number"
              value={pipeData.elevation}
              onChange={(e) => updateElevation(parseFloat(e.target.value) || 0)}
              className="mt-1 w-full h-[36px] rounded-[9px] bg-[#101012] border border-zinc-800 mono text-[13px] px-2"
            />
          </div>
        </div>

        <div className="rounded-[12px] bg-[#18181b] border border-zinc-800 p-4">
          <div className="mono text-[10px] text-zinc-500 mb-2">FRICTION LOSS FORMULA</div>
          <div className="mono text-[11px] text-zinc-300 leading-relaxed">
            Pf_total = Σ(p_i × L_i) + 0.433 × h<br />
            P_req = P_sprink + Pf + elev
          </div>
        </div>
      </div>
    </div>
  )
}
