import { motion } from 'framer-motion'
import { ArrowRight, Shield, Zap, Cpu } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import { STORE_URL } from '../constants'

export default function Hero() {
  return (
    <section className="relative pt-40 pb-24 text-center overflow-hidden">
      {/* Soft warm glow orbs */}
      <div className="absolute -top-[280px] left-1/2 -translate-x-1/2 w-[900px] h-[680px] bg-[radial-gradient(ellipse,rgba(14,146,128,0.10)_0%,rgba(217,119,87,0.06)_38%,transparent_66%)] pointer-events-none" />
      <div className="absolute top-[80px] -right-[220px] w-[520px] h-[520px] bg-[radial-gradient(circle,rgba(217,119,87,0.08)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-[1160px] mx-auto px-6">
        {/* Pills */}
        <AnimatedSection delay={0.05} direction="down">
          <div className="flex gap-2 justify-center mb-8 flex-wrap">
            <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-accent-soft text-accent">Chrome Extension</span>
            <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold border border-border text-text-secondary bg-surface">Free &amp; open source</span>
            <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-coral-soft text-coral">Bring your own LLM</span>
          </div>
        </AnimatedSection>

        {/* Headline */}
        <AnimatedSection delay={0.15}>
          <h1 className="text-[clamp(40px,7vw,74px)] font-black leading-[1.03] tracking-[-2.5px] mb-6">
            A resume tailored to<br />
            <span className="accent-text">every LinkedIn job</span>,<br />
            in one click.
          </h1>
        </AnimatedSection>

        {/* Subheadline */}
        <AnimatedSection delay={0.25}>
          <p className="text-lg text-text-secondary max-w-[600px] mx-auto mb-10 leading-relaxed">
            Open a job, hit Generate, and watch your LaTeX resume rewrite itself around the
            role — powered by your own LLM key.
            <strong className="text-text-primary"> Nothing ever leaves your browser.</strong>
          </p>
        </AnimatedSection>

        {/* CTAs */}
        <AnimatedSection delay={0.35}>
          <div className="flex gap-3.5 justify-center flex-wrap">
            <a href={STORE_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-ink text-[#f8f6f0] text-base font-semibold hover:bg-[#000] transition-all hover:-translate-y-0.5 shadow-[0_8px_24px_rgba(23,21,15,0.16)]">
              Add to Chrome — it's free <ArrowRight size={18} />
            </a>
            <a href="#how-it-works" className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold border border-border bg-surface text-text-primary hover:border-border-hover hover:bg-surface-hover transition-all hover:-translate-y-0.5">
              See how it works
            </a>
          </div>
        </AnimatedSection>

        {/* Trust */}
        <AnimatedSection delay={0.45}>
          <div className="flex gap-6 justify-center mt-9 flex-wrap">
            {[
              { icon: <Shield size={16} />, label: '100% local storage' },
              { icon: <Zap size={16} />, label: 'Real-time streaming' },
              { icon: <Cpu size={16} />, label: 'Any OpenAI-compatible model' },
            ].map((t) => (
              <div key={t.label} className="flex items-center gap-1.5 text-[13px] text-text-muted font-medium">
                <span className="text-accent">{t.icon}</span> {t.label}
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Browser mockup */}
        <AnimatedSection delay={0.5} className="mt-[72px] relative max-w-[900px] mx-auto">
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="rounded-[18px] overflow-hidden border border-border bg-surface shadow-[0_30px_80px_rgba(23,21,15,0.14)]">
              <div className="flex items-center gap-3.5 px-5 py-3.5 bg-[#f6f4ee] border-b border-border">
                <div className="flex gap-[7px]">
                  <span className="w-[11px] h-[11px] rounded-full bg-[#ef6f6c]" />
                  <span className="w-[11px] h-[11px] rounded-full bg-[#f4a261]" />
                  <span className="w-[11px] h-[11px] rounded-full bg-[#4ade80]" />
                </div>
                <div className="flex-1 px-3.5 py-1.5 bg-surface rounded-lg text-xs text-text-muted border border-border">
                  chrome-extension://resume-tailor
                </div>
              </div>
              <img src="/screenshots/a.png" alt="LinkedIn Resume Tailor Chrome extension tailoring a LaTeX resume to a LinkedIn job posting" width="1280" height="800" fetchpriority="high" className="w-full block" />
            </div>
          </motion.div>

          {/* Floating cards */}
          <div className="absolute top-[20%] -right-10 animate-float hidden lg:flex items-center gap-2.5 px-[18px] py-3.5 rounded-xl bg-surface border border-border shadow-[0_12px_36px_rgba(23,21,15,0.12)] text-[13px] z-10">
            <span className="text-[22px]">⚡</span>
            <div><strong>Streaming</strong><br /><span className="text-text-muted text-[11px]">Tokens in real time</span></div>
          </div>
          <div className="absolute bottom-[25%] -left-10 animate-float-delayed hidden lg:flex items-center gap-2.5 px-[18px] py-3.5 rounded-xl bg-surface border border-border shadow-[0_12px_36px_rgba(23,21,15,0.12)] text-[13px] z-10">
            <span className="text-[22px]">🛡️</span>
            <div><strong>Private</strong><br /><span className="text-text-muted text-[11px]">Local storage only</span></div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
