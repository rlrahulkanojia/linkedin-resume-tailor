import Seo from './components/Seo'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Stats from './components/Stats'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import Gallery from './components/Gallery'
import ProductHunt from './components/ProductHunt'
import Faq from './components/Faq'
import Privacy from './components/Privacy'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Seo
        title="LinkedIn Resume Tailor — Tailor Your Resume to Any Job with AI"
        description="Free Chrome extension that reads any LinkedIn job and rewrites your LaTeX resume to match — using your own LLM key. Streaming output, live PDF preview, and 100% local: nothing ever leaves your browser."
        path="/"
      />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Features />
        <HowItWorks />
        <Gallery />
        <ProductHunt />
        <Faq />
        <Privacy />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
