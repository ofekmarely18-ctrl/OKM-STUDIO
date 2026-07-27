import { useEffect, useRef, useState } from 'react'
import {
  Accessibility, X, Minus, Plus, Check, RotateCcw,
  Contrast, Underline, Type, Pause,
} from 'lucide-react'
import { T } from './tokens'
import { CONTACT } from './config'

/* ת"י 5568 — תפריט הנגישות הוא שכבת נוחות. העמידה בתקן נובעת מהמבנה
   עצמו (כותרות, ניגודיות, מקלדת, aria), לא מהתפריט. */
const A11Y_KEY = 'okm_a11y_v1'
const A11Y_DEFAULTS = { zoom: 1, contrast: false, links: false, readable: false, motion: false }

function loadA11y() {
  try {
    const raw = localStorage.getItem(A11Y_KEY)
    return raw ? { ...A11Y_DEFAULTS, ...JSON.parse(raw) } : { ...A11Y_DEFAULTS }
  } catch {
    return { ...A11Y_DEFAULTS }
  }
}

export default function AccessibilityMenu() {
  const [open, setOpen] = useState(false)
  const [s, setS] = useState(A11Y_DEFAULTS)
  const btnRef = useRef(null)

  useEffect(() => setS(loadA11y()), [])

  useEffect(() => {
    const root = document.documentElement
    root.style.zoom = s.zoom === 1 ? '' : String(s.zoom)
    root.classList.toggle('a11y-contrast', s.contrast)
    root.classList.toggle('a11y-links', s.links)
    root.classList.toggle('a11y-readable', s.readable)
    root.classList.toggle('a11y-nomotion', s.motion)
    try {
      localStorage.setItem(A11Y_KEY, JSON.stringify(s))
    } catch {
      /* גלישה פרטית */
    }
  }, [s])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btnRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const set = (k, v) => setS((p) => ({ ...p, [k]: v }))
  const step = (d) =>
    setS((p) => ({ ...p, zoom: Math.min(1.6, Math.max(0.9, +(p.zoom + d).toFixed(2))) }))

  const toggles = [
    { k: 'contrast', label: 'ניגודיות גבוהה', icon: Contrast },
    { k: 'links', label: 'הדגשת קישורים', icon: Underline },
    { k: 'readable', label: 'גופן קריא', icon: Type },
    { k: 'motion', label: 'עצירת אנימציות', icon: Pause },
  ]

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="תפריט נגישות"
        className="fixed bottom-5 right-5 z-[60] grid h-14 w-14 place-items-center rounded-full"
        style={{ background: T.brass, color: T.ink, boxShadow: '0 10px 34px -10px rgba(0,0,0,0.7)' }}
      >
        <Accessibility size={26} strokeWidth={2} aria-hidden="true" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="הגדרות נגישות"
          className="fixed bottom-24 right-5 z-[60] w-[min(320px,calc(100vw-40px))] rounded-2xl p-5"
          style={{ background: T.panel, border: `1px solid ${T.line}`, boxShadow: '0 24px 60px -20px rgba(0,0,0,0.85)' }}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold" style={{ color: T.bone }}>הגדרות נגישות</h2>
            <button
              type="button"
              onClick={() => { setOpen(false); btnRef.current?.focus() }}
              aria-label="סגירת תפריט הנגישות"
              className="grid h-8 w-8 place-items-center rounded-lg"
              style={{ background: T.glass, border: `1px solid ${T.line}`, color: T.bone }}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5">
            <div className="text-xs font-semibold" style={{ color: T.brass, letterSpacing: '0.14em' }}>גודל תצוגה</div>
            <div className="mt-2.5 flex items-center gap-2">
              <button type="button" onClick={() => step(-0.1)} aria-label="הקטנת גודל התצוגה"
                className="grid h-10 w-10 place-items-center rounded-lg"
                style={{ background: T.glass, border: `1px solid ${T.line}`, color: T.bone }}>
                <Minus size={16} aria-hidden="true" />
              </button>
              <div className="flex-1 rounded-lg py-2.5 text-center text-sm font-bold" aria-live="polite"
                style={{ background: T.glass, border: `1px solid ${T.line}`, color: T.bone }}>
                {Math.round(s.zoom * 100)}%
              </div>
              <button type="button" onClick={() => step(0.1)} aria-label="הגדלת גודל התצוגה"
                className="grid h-10 w-10 place-items-center rounded-lg"
                style={{ background: T.glass, border: `1px solid ${T.line}`, color: T.bone }}>
                <Plus size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            {toggles.map((t) => {
              const Icon = t.icon
              const on = s[t.k]
              return (
                <button key={t.k} type="button" onClick={() => set(t.k, !on)} aria-pressed={on}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-right"
                  style={{ background: on ? T.brassDim : 'rgba(255,255,255,0.03)', border: `1px solid ${on ? T.brassLine : T.line}`, color: T.bone }}>
                  <Icon size={16} style={{ color: on ? T.brass : T.fog }} aria-hidden="true" />
                  <span className="flex-1 text-sm font-medium">{t.label}</span>
                  <span className="grid h-5 w-5 place-items-center rounded-md" aria-hidden="true"
                    style={{ background: on ? T.brass : 'transparent', border: `1px solid ${on ? T.brass : T.line}` }}>
                    {on && <Check size={12} style={{ color: T.ink }} strokeWidth={3} />}
                  </span>
                </button>
              )
            })}
          </div>

          <button type="button" onClick={() => setS({ ...A11Y_DEFAULTS })}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium"
            style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${T.line}`, color: T.fog }}>
            <RotateCcw size={14} aria-hidden="true" />
            איפוס ההגדרות
          </button>

          <p className="mt-4 text-xs" style={{ color: T.fog, lineHeight: 1.7 }}>
            נתקלתם בבעיית נגישות?{' '}
            <a href={`mailto:${CONTACT.email}`} className="underline" style={{ color: T.brass }}>כתבו לנו</a>{' '}
            ונטפל בה.
          </p>
        </div>
      )}
    </>
  )
}
