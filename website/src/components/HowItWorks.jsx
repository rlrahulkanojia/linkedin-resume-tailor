import AnimatedSection from './AnimatedSection'

const STEPS = [
  { num: '1', title: 'Open a LinkedIn job', desc: 'Land on any job posting and the extension auto-detects it, pulling the full description — even for external-apply listings.' },
  { num: '2', title: 'Hit Generate', desc: 'One click sends your base resume and the job description to your configured model. Watch the tailored version stream in live.' },
  { num: '3', title: 'Download the PDF', desc: 'Preview the compiled PDF inline, tweak the LaTeX if you want, and download — with your formatting preserved exactly.' },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28">
      <div className="max-w-[1160px] mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-3.5 py-1.5 rounded-full text-[13px] font-semibold bg-accent-soft text-accent mb-4">How It Works</span>
          <h2 className="text-[clamp(30px,4.5vw,48px)] font-extrabold leading-[1.1] tracking-[-1px]">
            Three steps to a <span className="accent-text">sharper resume.</span>
          </h2>
        </AnimatedSection>

        <div className="max-w-[640px] mx-auto flex flex-col items-center">
          {STEPS.map((s, i) => (
            <div key={s.num} className="contents">
              {i > 0 && (
                <AnimatedSection delay={i * 0.1 + 0.05}>
                  <div className="w-0.5 h-8 rounded-full bg-gradient-to-b from-accent to-transparent" />
                </AnimatedSection>
              )}
              <AnimatedSection delay={i * 0.1} className="w-full">
                <div className="glass rounded-2xl p-7 flex gap-5 items-start transition-all duration-300 hover:border-border-hover hover:shadow-[0_12px_36px_rgba(23,21,15,0.10)] hover:-translate-y-0.5">
                  <div className="shrink-0 w-[50px] h-[50px] rounded-[14px] bg-ink text-[#f8f6f0] flex items-center justify-center text-[22px] font-black">
                    {s.num}
                  </div>
                  <div>
                    <h3 className="text-[17px] font-bold mb-1.5 tracking-tight">{s.title}</h3>
                    <p className="text-sm text-text-secondary leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
