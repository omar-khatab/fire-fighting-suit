import { HazardData } from '@/lib/types'

interface HazardTabProps {
  hazard: HazardData
  setHazard: (hazard: HazardData) => void
}

const hazardOptions = [
  { id: 'light', density: 0.1, coverage: 130, opArea: 1500, K: 5.6 },
  { id: 'ordinary1', density: 0.15, coverage: 130, opArea: 1500, K: 5.6 },
  { id: 'ordinary2', density: 0.2, coverage: 130, opArea: 1500, K: 5.6 },
  { id: 'extra1', density: 0.25, coverage: 130, opArea: 2000, K: 8.0 },
  { id: 'extra2', density: 0.3, coverage: 130, opArea: 2500, K: 8.0 },
]

export default function HazardTab({ hazard, setHazard }: HazardTabProps) {
  const updateHazard = (field: keyof HazardData, value: number | string) => {
    setHazard({ ...hazard, [field]: value })
  }

  return (
    <div className="rounded-[18px] bg-[#111113] border border-zinc-800 overflow-hidden">
      <div className="p-5 border-b border-zinc-800/70">
        <h2 className="mono text-[12px] font-bold tracking-widest text-zinc-200">
          HAZARD CLASSIFICATION • تصنيف الخطورة
        </h2>
        <p className="mono text-[11px] text-zinc-500 mt-1">
          NFPA 13 Table 4.2.1.1 • K-factor sprinklers
        </p>
      </div>
      <div className="p-5 space-y-5">
        <div>
          <label className="mono text-[10px] text-zinc-500 block mb-2">HAZARD TYPE</label>
          <select
            value={hazard.hazard}
            onChange={(e) => {
              const selected = hazardOptions.find((h) => h.id === e.target.value)
              if (selected) {
                setHazard({
                  hazard: selected.id,
                  density: selected.density,
                  coverage: selected.coverage,
                  opArea: selected.opArea,
                  K: selected.K,
                })
              }
            }}
            className="w-full h-[36px] rounded-[9px] bg-[#101012] border border-zinc-800 mono text-[13px] px-2"
          >
            <option value="light">Light Hazard (0.10 gpm/ft²)</option>
            <option value="ordinary1">Ordinary Hazard Group 1 (0.15 gpm/ft²)</option>
            <option value="ordinary2">Ordinary Hazard Group 2 (0.20 gpm/ft²)</option>
            <option value="extra1">Extra Hazard Group 1 (0.25 gpm/ft²)</option>
            <option value="extra2">Extra Hazard Group 2 (0.30 gpm/ft²)</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mono text-[10px] text-zinc-500 block mb-2">DENSITY (gpm/ft²)</label>
            <input
              type="number"
              step="0.01"
              value={hazard.density}
              onChange={(e) => updateHazard('density', parseFloat(e.target.value) || 0)}
              className="w-full h-[36px] rounded-[9px] bg-[#101012] border border-zinc-800 mono text-[13px] px-2"
            />
          </div>
          <div>
            <label className="mono text-[10px] text-zinc-500 block mb-2">COVERAGE (ft²)</label>
            <input
              type="number"
              value={hazard.coverage}
              onChange={(e) => updateHazard('coverage', parseFloat(e.target.value) || 0)}
              className="w-full h-[36px] rounded-[9px] bg-[#101012] border border-zinc-800 mono text-[13px] px-2"
            />
          </div>
          <div>
            <label className="mono text-[10px] text-zinc-500 block mb-2">OPERATING AREA (ft²)</label>
            <input
              type="number"
              value={hazard.opArea}
              onChange={(e) => updateHazard('opArea', parseFloat(e.target.value) || 0)}
              className="w-full h-[36px] rounded-[9px] bg-[#101012] border border-zinc-800 mono text-[13px] px-2"
            />
          </div>
          <div>
            <label className="mono text-[10px] text-zinc-500 block mb-2">K-FACTOR</label>
            <input
              type="number"
              step="0.1"
              value={hazard.K}
              onChange={(e) => updateHazard('K', parseFloat(e.target.value) || 0)}
              className="w-full h-[36px] rounded-[9px] bg-[#101012] border border-zinc-800 mono text-[13px] px-2"
            />
          </div>
        </div>

        <div className="rounded-[12px] bg-[#18181b] border border-zinc-800 p-4">
          <div className="mono text-[10px] text-zinc-500 mb-2">CALCULATION</div>
          <div className="mono text-[11px] text-zinc-300 leading-relaxed">
            Q = density × coverage<br />
            P = (Q / K)²
          </div>
        </div>
      </div>
    </div>
  )
}
