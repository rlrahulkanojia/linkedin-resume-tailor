import { ArrowRight } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import { STORE_URL } from '../constants'

export default function CTA() {
  return (
    <section id="install" className="relative py-28 text-center overflow-hidden bg-bg-2 border-t border-border">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[420px] bg-[radial-gradient(ellipse,rgba(14,146,128,0.10)_0%,rgba(217,119,87,0.05)_42%,transparent_66%)] pointer-events-none" />
      <div className="relative z-10 max-w-[1160px] mx-auto px-6">
        <AnimatedSection>
          <h2 className="text-[clamp(30px,4.5vw,48px)] font-extrabold leading-[1.12] tracking-[-1px] mb-4">
            Stop rewriting your resume<br /><span className="accent-text">from scratch.</span>
          </h2>
          <p className="text-[17px] text-text-secondary mb-8 max-w-[520px] mx-auto">
            Install the extension, paste your LaTeX resume once, and tailor it to any job in seconds.
          </p>
          <a href={STORE_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-ink text-[#f8f6f0] text-base font-semibold hover:bg-[#000] transition-all hover:-translate-y-0.5 shadow-[0_8px_24px_rgba(23,21,15,0.16)]">
            Add to Chrome — it's free <ArrowRight size={18} />
          </a>
          <p className="text-[13px] text-text-muted mt-5">Works with Chrome, Edge, Brave, and any Chromium browser.</p>
        </AnimatedSection>
      </div>
    </section>
  )
}
