import AnimatedSection from './AnimatedSection'

const FAQS = [
  {
    q: 'Is LinkedIn Resume Tailor free?',
    a: 'Yes. The extension is completely free and open source. You only pay your own LLM provider for the API calls you make — you bring your own key.',
  },
  {
    q: 'Does it send my resume or data to a server?',
    a: 'No. Your resume, instructions, and API key are stored in chrome.storage.local on your device. The only network requests are ones you trigger: to the LLM endpoint you configure and to a LaTeX compiler for the PDF preview. There is no backend, no analytics, and no tracking.',
  },
  {
    q: 'Which AI models does it work with?',
    a: 'Any OpenAI-compatible chat/completions endpoint — OpenAI, OpenRouter, Anthropic via a compatible gateway, or a self-hosted model. You choose the endpoint, model, and key.',
  },
  {
    q: 'Do I need to know LaTeX?',
    a: 'You provide your resume as LaTeX source once, and the tailored output comes back as LaTeX using the same layout. You can preview and download the compiled PDF without editing anything, or tweak the LaTeX if you want.',
  },
  {
    q: 'Which browsers are supported?',
    a: 'Chrome, Edge, Brave, and any other Chromium-based browser that supports Chrome extensions.',
  },
]

export default function Faq() {
  return (
    <section id="faq" className="py-28">
      <div className="max-w-[760px] mx-auto px-6">
        <AnimatedSection className="text-center mb-14">
          <span className="inline-block px-3.5 py-1.5 rounded-full text-[13px] font-semibold bg-accent-soft text-accent mb-4">FAQ</span>
          <h2 className="text-[clamp(30px,4.5vw,48px)] font-extrabold leading-[1.1] tracking-[-1px]">
            Questions, <span className="accent-text">answered.</span>
          </h2>
        </AnimatedSection>

        <div className="flex flex-col gap-3">
          {FAQS.map((f, i) => (
            <AnimatedSection key={f.q} delay={i * 0.06}>
              <details className="glass rounded-2xl px-6 py-5 group transition-all hover:border-border-hover">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-[16px] tracking-tight">
                  {f.q}
                  <span className="shrink-0 w-6 h-6 rounded-full bg-accent-soft text-accent flex items-center justify-center text-lg leading-none transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="text-[15px] text-text-secondary leading-relaxed mt-3">{f.a}</p>
              </details>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
