'use client'

interface HighlightTextProps {
  text: string
  highlights?: string[]
}

export const HighlightText = ({
  text,
  highlights = [],
}: HighlightTextProps) => {
  if (!highlights || highlights.length === 0) {
    return <span>{text}</span>
  }

  const escapedHighlights = highlights.map((h) =>
    h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
  )
  const regex = new RegExp(`(${escapedHighlights.join('|')})`, 'gi')
  const parts = text.split(regex)

  return (
    <>
      {parts.map((part, index) => {
        const isHighlight = highlights.some(
          (highlight) => highlight.toLowerCase() === part.toLowerCase(),
        )

        return isHighlight ? (
          <span key={index} className="text-[#000] font-bold">
            {part}
          </span>
        ) : (
          <span key={index}>{part}</span>
        )
      })}
    </>
  )
}
