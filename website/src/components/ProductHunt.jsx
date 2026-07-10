import { ArrowRight } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import { PRODUCT_HUNT_URL } from '../constants'

// Product Hunt "cat" wordmark
const PhLogo = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="20" fill="#ff6154" />
    <path
      fill="#fff"
      d="M22.667 20H17v-6h5.667a3 3 0 0 1 0 6zM17 10h5.667a7 7 0 0 1 0 14H17v6h-4V10h4z"
    />
  </svg>
)

export default function ProductHunt() {
  return (
    <section className="py-10">
      <div className="max-w-[1160px] mx-auto px-6">
        <AnimatedSection className="max-w-[520px] mx-auto">
          <a
            href={PRODUCT_HUNT_URL}
            target="_blank"
            rel="noopener"
            className="glass rounded-2xl p-5 flex items-center gap-4 transition-all hover:border-border-hover hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(23,21,15,0.10)]"
          >
            <img
              src="/favicon.png"
              alt="LinkedIn Resume Tailor logo"
              width="56"
              height="56"
              className="w-14 h-14 rounded-xl object-cover shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-coral uppercase tracking-wide mb-1">
                <PhLogo size={14} /> Featured on Product Hunt
              </div>
              <h3 className="text-[15px] font-bold text-text-primary truncate">LinkedIn Resume Tailor</h3>
              <p className="text-[13px] text-text-secondary truncate">Tailor your resume for any job description</p>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#ff6154] text-white text-[13px] font-semibold shrink-0">
              Check it out <ArrowRight size={14} />
            </span>
          </a>
        </AnimatedSection>
      </div>
    </section>
  )
}
