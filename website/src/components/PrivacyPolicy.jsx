import AnimatedSection from './AnimatedSection'
import Seo from './Seo'
import {
  PRIVACY_TITLE,
  PRIVACY_DESCRIPTION,
  PRIVACY_LAST_UPDATED,
  PRIVACY_TLDR,
  PRIVACY_SECTIONS as SECTIONS,
} from '../privacyContent'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-bg pt-32 pb-20">
      <Seo title={PRIVACY_TITLE} description={PRIVACY_DESCRIPTION} path="/privacy-policy" />
      <div className="max-w-[760px] mx-auto px-6">
        <AnimatedSection>
          <a href="/" className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors mb-8">
            ← Back to home
          </a>
          <h1 className="text-[clamp(30px,5vw,48px)] font-extrabold tracking-tight mb-2">Privacy Policy</h1>
          <p className="text-text-secondary text-sm mb-12">Last updated: {PRIVACY_LAST_UPDATED}</p>

          <div className="glass rounded-2xl p-8 mb-8">
            <p className="text-text-secondary leading-relaxed">
              <strong className="text-text-primary">TL;DR</strong> — {PRIVACY_TLDR}
            </p>
          </div>
        </AnimatedSection>

        <div className="space-y-10">
          {SECTIONS.map((section, i) => (
            <AnimatedSection key={section.title} delay={i * 0.05}>
              <div>
                <h2 className="text-xl font-bold mb-3">{section.title}</h2>
                {section.content && !section.html && (
                  <p className="text-text-secondary leading-relaxed whitespace-pre-line">{section.content}</p>
                )}
                {section.content && section.html && (
                  <p className="text-text-secondary leading-relaxed" dangerouslySetInnerHTML={{ __html: section.content }} />
                )}
                {section.items && (
                  <ul className="space-y-2 mt-1">
                    {section.items.map((item, j) => (
                      <li key={j} className="flex gap-3 text-text-secondary leading-relaxed">
                        <span className="text-accent mt-1 shrink-0">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  )
}
