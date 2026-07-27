import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import Hero from './components/Hero'
import SiteFooter from './site/SiteFooter'
import AccessibilityMenu from './site/AccessibilityMenu'
import CookieConsent from './site/CookieConsent'
import LegalModal from './site/LegalModal'

export default function App() {
  const [legalDoc, setLegalDoc] = useState(null)
  const [cookieSignal, setCookieSignal] = useState(0)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    let rafId
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <a href="#main" className="skip-link">דילוג לתוכן</a>

      <Hero />

      <main id="main">
        {/* Placeholder editorial section — real sections (manifesto, services, process) come next. */}
        <section className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 text-center text-ink">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.4em] text-brass">
            הסיפור מתחיל כאן
          </p>
          <h2 className="max-w-3xl font-serif-he text-4xl leading-tight md:text-6xl">
            כל פרויקט נבנה כמו יצירת אמנות — מדויק עד הפיקסל האחרון.
          </h2>
          <p className="mt-6 max-w-xl text-lg text-ink/70">
            סקשן זמני. בשלב הבא נבנה כאן את המניפסט, השירותים והתהליך.
          </p>
        </section>
      </main>

      <SiteFooter onLegal={setLegalDoc} onCookies={() => setCookieSignal((n) => n + 1)} />

      <AccessibilityMenu />
      <CookieConsent openSignal={cookieSignal} />
      <LegalModal docKey={legalDoc} onClose={() => setLegalDoc(null)} />
    </>
  )
}
