import AnimatedSection from './AnimatedSection'

const FEATURES = [
  { emoji: '📄', title: 'LaTeX in, LaTeX out', desc: 'Your base resume is LaTeX and so is the result — same preamble, same packages, same layout. No conversion, no formatting drift.' },
  { emoji: '⚡', title: 'Streaming generation', desc: 'Tokens land in the editor as the model writes. Cancel anytime with the abort button; a 120-second timeout keeps it snappy.' },
  { emoji: '📊', title: 'Live PDF preview', desc: 'The Rendered tab compiles your LaTeX with xelatex and shows the finished PDF inline. Download it in a single click.' },
  { emoji: '🔍', title: 'Reliable JD extraction', desc: "Three tiers of detection — LinkedIn's voyager API, then the description heading, then a heuristic text block. It reads every job type." },
  { emoji: '🛡️', title: 'Yours, and only yours', desc: 'Resume, API key, and instructions live in chrome.storage.local. No backend, no accounts, no analytics, no tracking — full stop.' },
  { emoji: '🔧', title: 'Any model you like', desc: 'Point it at any OpenAI-compatible endpoint — OpenAI, OpenRouter, Anthropic, or a self-hosted model. You pick the brain.' },
]

export default function Features() {
  return (
    <section id="features" className="py-28 bg-bg-2 border-y border-border">
      <div className="max-w-[1160px] mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-3.5 py-1.5 rounded-full text-[13px] font-semibold bg-accent-soft text-accent mb-4">Features</span>
          <h2 className="text-[clamp(30px,4.5vw,48px)] font-extrabold leading-[1.1] tracking-[-1px] mb-3.5">
            Everything you need.<br /><span className="coral-text">Nothing you don't.</span>
          </h2>
          <p className="text-[17px] text-text-secondary max-w-[520px] mx-auto">A focused tool that does one job — and does it exceptionally well.</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f, i) => (
            <AnimatedSection key={f.title} delay={(i % 3) * 0.1}>
              <div className="glass rounded-2xl p-8 transition-all duration-300 group hover:border-border-hover hover:-translate-y-1.5 hover:shadow-[0_16px_40px_rgba(23,21,15,0.10)] h-full">
                <div className="w-[52px] h-[52px] rounded-[14px] bg-accent-soft flex items-center justify-center mb-5 text-2xl">{f.emoji}</div>
                <h3 className="text-[17px] font-bold mb-2 tracking-tight">{f.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{f.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
