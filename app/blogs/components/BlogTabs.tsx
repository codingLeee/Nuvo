'use client'


export default function BlogTabs({
  activeTab,
  onChange,
}: {
  activeTab: string
  onChange: (tab: string) => void
}) {
  const tabs = [
    {
      label: 'All',
      value: 'all',
    },
    {
      label: 'Market Analysis',
      value: 'market',
    },
    {
      label: 'Insights',
      value: 'insights',
    },
  ]

  return (
    <div
      className="relative px-3 rounded-sm flex items-center bg-[#fff] border-[1px] border-[rgb(236,236,236)] h-[56px] text-[#000] w-[fit-content] mx-auto"
      style={{
        boxShadow: '0px 4px 10px 0px rgba(17, 17, 17, 0.02)',
      }}
    >
      {tabs.map((t, i) => (
        <div
          key={i}
          onClick={() => onChange(t.value)}
          className={`${activeTab == t.value ? 'bg-[#000] text-[#fff]' : ''} px-3 py-2 rounded-sm cursor-pointer`}
        >
          {t.label}
        </div>
      ))}
    </div>
  )
}
