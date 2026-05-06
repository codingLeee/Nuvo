export default function BlogTag({ type }: { type: 'market' | 'insights' }) {
  const tag =
    type === 'market' ? 'Market analysis by Caria Wei' : 'Insights by Caria Wei'

  return (
    <div className="inline-flex text-[#fff] items-center gap-2 rounded-sm px-2 md:px-4 h-[28px] bg-[rgba(69,68,70,1)]">
      <p className="text-[11px] md:text-[12px] font-medium">{tag}</p>
    </div>
  )
}
