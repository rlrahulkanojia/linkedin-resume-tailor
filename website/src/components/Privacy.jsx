import AnimatedSection from './AnimatedSection'

const BADGES = ['No backend', 'No analytics', 'No tracking', 'Local only']

export default function Privacy() {
  return (
    <section id="privacy" className="py-24">
      <div className="max-w-[1160px] mx-auto px-6">
        <AnimatedSection>
          <div className="glass rounded-3xl p-14 text-center max-w-[720px] mx-auto shadow-[0_16px_48px_rgba(23,21,15,0.08)] relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(14,146,128,0.07)_0%,transparent_60%)] pointer-events-none" />
            <div className="relative z-10">
              <div className="text-5xl mb-5">🛡️</div>
              <h2 className="text-[32px] font-extrabold mb-4 tracking-[-1px]">
                Privacy first. <span className="accent-text">Always.</span>
              </h2>
              <p className="text-[15px] text-text-secondary leading-relaxed max-w-[540px] mx-auto">
                Your resume, API key, and instructions live in <code className="text-xs bg-accent-soft text-accent px-2 py-0.5 rounded">chrome.storage.local</code> — never on a server of ours. The only requests that ever leave are the ones <em>you</em> trigger: to the model endpoint you configure, and to a LaTeX compiler for the PDF preview. No analytics. No tracking. No backend. Period.
              </p>
              <div className="flex gap-2 justify-center mt-7 flex-wrap">
                {BADGES.map((b) => (
                  <span key={b} className="px-3.5 py-1.5 rounded-full text-xs font-semibold border border-border bg-surface text-text-secondary">{b}</span>
                ))}
              </div>
              <a href="/privacy-policy" className="inline-block mt-6 text-sm text-accent hover:text-accent-dark transition-colors font-semibold">
                Read the full privacy policy →
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
