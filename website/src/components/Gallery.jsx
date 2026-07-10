import AnimatedSection from './AnimatedSection'

const ITEMS = [
  { src: '/screenshots/b.png', alt: 'LinkedIn Resume Tailor detecting a job posting and extracting its description', label: 'Job detection & extraction' },
  { src: '/screenshots/c.png', alt: 'Syntax-highlighted LaTeX resume editor inside the Chrome side panel', label: 'Syntax-highlighted LaTeX editor' },
  { src: '/screenshots/d.png', alt: 'Live compiled PDF preview of the tailored resume', label: 'Live compiled PDF preview' },
  { src: '/screenshots/e.png', alt: 'Bring-your-own-LLM settings with endpoint, model, and API key fields', label: 'Bring-your-own-LLM settings' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-28 bg-bg-2 border-y border-border">
      <div className="max-w-[1160px] mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-3.5 py-1.5 rounded-full text-[13px] font-semibold bg-accent-soft text-accent mb-4">Gallery</span>
          <h2 className="text-[clamp(30px,4.5vw,48px)] font-extrabold leading-[1.1] tracking-[-1px]">
            See it <span className="coral-text">in action.</span>
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ITEMS.map((item, i) => (
            <AnimatedSection key={item.alt} delay={i * 0.1}>
              <div className="glass rounded-2xl overflow-hidden transition-all duration-300 hover:border-border-hover hover:-translate-y-1.5 hover:shadow-[0_16px_40px_rgba(23,21,15,0.12)]">
                <img src={item.src} alt={item.alt} loading="lazy" className="w-full block border-b border-border" />
                <div className="px-5 py-4 text-[13px] text-text-secondary font-semibold">{item.label}</div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
