import AnimatedSection from './AnimatedSection'

const STATS = [
  { num: '0', label: 'Bytes sent to our servers' },
  { num: '100%', label: 'Stored on your device' },
  { num: '~15s', label: 'From job to tailored draft' },
  { num: 'LaTeX', label: 'In, and LaTeX out' },
]

export default function Stats() {
  return (
    <section className="py-20">
      <div className="max-w-[1160px] mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {STATS.map((s, i) => (
          <AnimatedSection key={s.label} delay={i * 0.1}>
            <div className="glass rounded-2xl text-center py-8 px-5 transition-all hover:border-border-hover hover:-translate-y-1">
              <span className="block text-4xl font-black tracking-tight text-accent">{s.num}</span>
              <span className="block text-[13px] text-text-muted mt-1.5 font-medium">{s.label}</span>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  )
}
