import { SummaryData } from '@/lib/types'

interface SummaryTabProps {
  summary: SummaryData
}

export default function SummaryTab({ summary }: SummaryTabProps) {
  return (
    <div className="rounded-[18px] bg-[#111113] border border-zinc-800 overflow-hidden">
      <div className="p-5 border-b border-zinc-800/70">
        <h2 className="mono text-[12px] font-bold tracking-widest text-zinc-200">
          DEMAND SUMMARY • الملخص
        </h2>
      </div>
      <div className="p-5 space-y-3">
        <div className="grid grid-cols-2 gap-2 mono text-[11px]">
          <div className="rounded-[10px] bg-[#18181b] border border-zinc-800 p-3">
            <div className="text-zinc-500">AREA</div>
            <div className="text-[16px] font-bold text-white mt-1">
              {summary.totalArea.toLocaleString()} ft²
            </div>
            <div className="arabic text-[10px] text-zinc-500 mt-1">المساحة الكلية</div>
          </div>
          <div className="rounded-[10px] bg-[#18181b] border border-zinc-800 p-3">
            <div className="text-zinc-500">DURATION</div>
            <div className="text-[16px] font-bold text-white mt-1">
              {summary.duration} min
            </div>
            <div className="arabic text-[10px] text-zinc-500 mt-1">مدة التشغيل</div>
          </div>
        </div>

        <div className="rounded-[12px] bg-orange-500 text-black p-4 mono">
          <div className="text-[11px] font-bold tracking-widest">READY FOR CLIENT</div>
          <div className="text-[13px] leading-[1.4] mt-2 font-medium">
            System demand {summary.totalDemand.toFixed(0)} GPM @{' '}
            {summary.totalPressure.toFixed(1)} PSI — Pump {summary.pumpHP.toFixed(1)} HP — Tank{' '}
            {summary.tankSize.toLocaleString()} gal
          </div>
          <div className="arabic text-[12px] mt-2 leading-[1.5]">
            الطلب الكلي {summary.totalDemand.toFixed(0)} جالون/دقيقة عند{' '}
            {summary.totalPressure.toFixed(1)} رطل/بوصة²
          </div>
        </div>

        <div className="mono text-[10px] text-zinc-500 leading-[1.6] px-1">
          * Calculations per NFPA 13 2022. Hose allowance included. Apply safety factor 10% for final
          selection. التأكد من موافقة الدفاع المدني.
        </div>
      </div>
    </div>
  )
}
