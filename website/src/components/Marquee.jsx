const ITEMS = [
  'LaTeX-native pipeline', 'Voyager API extraction', 'SSE streaming',
  'Live PDF preview', 'Syntax highlighting', 'Generation history',
  'Bring your own LLM', 'Zero analytics',
]

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS]

  return (
    <section className="bg-bg-2 py-5 overflow-hidden border-y border-border">
      <div className="overflow-hidden">
        <div className="flex items-center gap-7 whitespace-nowrap animate-marquee w-max">
          {doubled.map((item, i) => (
            <span key={i} className="contents">
              <span className="text-sm font-semibold text-text-secondary uppercase tracking-wide">{item}</span>
              <span className="text-accent text-[10px]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
