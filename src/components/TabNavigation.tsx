interface TabNavigationProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

const tabs = [
  { id: 'hazard', en: 'Hazard & Sprinklers', ar: 'الخطورة والرشاشات', n: '01' },
  { id: 'hydraulics', en: 'Hydraulics & Pipes', ar: 'الهيدروليك والمواسير', n: '02' },
  { id: 'summary', en: 'Pump & Tank Summary', ar: 'المضخة والخزان', n: '03' },
]

export default function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  return (
    <div className="mx-auto max-w-[1320px] px-4 md:px-6 pt-5">
      <div className="flex p-1 rounded-[14px] bg-[#141417] border border-zinc-800 w-full md:w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex-1 md:flex-none px-4 py-2 rounded-[10px] mono text-[11px] font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-orange-500 text-black'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <span className="text-zinc-600 mr-1">{tab.n}</span>
            {tab.en}
            <span className="arabic ml-1 text-zinc-500">{tab.ar}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
