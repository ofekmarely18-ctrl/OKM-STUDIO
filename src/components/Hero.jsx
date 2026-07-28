import { useEffect, useRef } from 'react'

export default function Hero() {
  const videoRef = useRef(null)

  // Accessibility: pause the background video for reduced-motion OR when the
  // accessibility menu's "stop animations" toggle is on (poster shows instead).
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const apply = () => {
      const stop = reduce || document.documentElement.classList.contains('a11y-nomotion')
      if (stop) v.pause()
      else v.play?.().catch(() => {})
    }
    apply()
    const obs = new MutationObserver(apply)
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => obs.disconnect()
  }, [])

  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden bg-espresso">
      {/* Cinematic background video */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="/hero-poster.jpg"
        aria-hidden="true"
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* Grade / legibility overlays */}
      <div className="absolute inset-0 bg-espresso/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-espresso/80 via-espresso/20 to-espresso" />
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(120%_90%_at_50%_40%,transparent_40%,rgba(12,10,9,0.55)_100%)]" />

      {/* Top navigation */}
      <header className="absolute inset-x-0 top-0 z-20">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10 md:py-7">
          <a href="#hero" className="font-display text-xl font-semibold tracking-[0.14em] text-brass-soft sm:text-2xl md:text-3xl">
            OKM <span className="text-xs font-normal tracking-[0.3em] text-brass/70 sm:text-sm sm:tracking-[0.5em]">STUDIO</span>
          </a>
          <div className="flex items-center gap-8">
            <ul className="hidden items-center gap-8 text-sm text-brass-soft/80 md:flex">
              <li><a href="#main" className="transition-colors hover:text-brass-soft">אודות</a></li>
              <li><a href="#main" className="transition-colors hover:text-brass-soft">שירותים</a></li>
              <li><a href="#main" className="transition-colors hover:text-brass-soft">תהליך</a></li>
            </ul>
            <a
              href="https://wa.me/972528935111"
              className="rounded-full border border-brass/50 px-5 py-2 text-sm font-medium text-brass-soft transition-all hover:border-brass hover:bg-brass/10"
            >
              בואו נדבר
            </a>
          </div>
        </nav>
      </header>

      {/* Hero content */}
      <div
        id="hero"
        className="relative z-10 mx-auto flex min-h-[100dvh] max-w-5xl flex-col items-center justify-center px-6 text-center"
      >
        <p className="hero-rise mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-brass sm:tracking-[0.55em] md:text-sm" style={{ animationDelay: '0.25s' }}>
          סטודיו לאתרי יוקרה
        </p>

        <h1
          className="hero-rise font-serif-he text-[1.75rem] font-medium leading-[1.2] text-[#f4ecdd] sm:text-5xl md:text-7xl"
          style={{ animationDelay: '0.4s' }}
        >
          נוכחות דיגיטלית ברמה
          <br />
          <span className="text-brass-soft">שלא רואים כל יום</span>
        </h1>

        <p className="hero-rise mt-7 w-full max-w-xl text-base leading-relaxed text-brass-soft/80 md:text-xl" style={{ animationDelay: '0.6s' }}>
          למלונות, נדל״ן ומותגי יוקרה — חוויה דיגיטלית קולנועית שנבנית בדיוק כמו
          שהמותג שלכם ראוי לה.
        </p>

        <div className="hero-rise mt-10 flex flex-col items-center gap-4 sm:flex-row" style={{ animationDelay: '0.8s' }}>
          <a
            href="https://wa.me/972528935111"
            className="rounded-full bg-brass px-8 py-3.5 text-base font-semibold text-espresso-2 transition-transform hover:scale-[1.03]"
          >
            לפגישת אפיון בזום
          </a>
          <a
            href="tel:0528935111"
            className="rounded-full border border-brass-soft/30 px-8 py-3.5 text-base font-medium text-brass-soft transition-colors hover:border-brass-soft/70"
          >
            052-893-5111
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2" aria-hidden="true">
        <div className="hero-rise" style={{ animationDelay: '1.4s' }}>
          <div className="flex h-10 w-6 items-start justify-center rounded-full border border-brass-soft/40 p-1.5">
            <span className="scroll-bob block h-2 w-1 rounded-full bg-brass-soft/80" />
          </div>
        </div>
      </div>
    </section>
  )
}
