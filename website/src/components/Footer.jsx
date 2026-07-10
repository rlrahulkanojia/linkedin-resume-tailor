import { STORE_URL, GITHUB_URL, PRODUCT_HUNT_URL } from '../constants'

export default function Footer() {
  return (
    <footer className="py-9 border-t border-border bg-bg">
      <div className="max-w-[1160px] mx-auto px-6 flex items-center justify-between flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2.5 font-semibold">
          <img src="/icon48.png" alt="Logo" width="24" height="24" />
          <span>LinkedIn Resume Tailor</span>
        </div>
        <div className="flex gap-7 text-[13px]">
          <a href={STORE_URL} target="_blank" rel="noopener" className="text-text-muted hover:text-text-primary transition-colors">Chrome Web Store</a>
          <a href={PRODUCT_HUNT_URL} target="_blank" rel="noopener" className="text-text-muted hover:text-text-primary transition-colors">Product Hunt</a>
          <a href={GITHUB_URL} target="_blank" rel="noopener" className="text-text-muted hover:text-text-primary transition-colors">GitHub</a>
          <a href="/privacy-policy" className="text-text-muted hover:text-text-primary transition-colors">Privacy Policy</a>
          <a href="#features" className="text-text-muted hover:text-text-primary transition-colors">Features</a>
        </div>
        <p className="text-xs text-text-muted">&copy; 2026 Rahul Kanojia. MIT License.</p>
      </div>
    </footer>
  )
}
