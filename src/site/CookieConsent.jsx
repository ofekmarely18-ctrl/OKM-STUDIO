import { useEffect, useState } from 'react'
import { Cookie, Lock, TrendingUp, Check } from 'lucide-react'
import { T } from './tokens'
import { GA_MEASUREMENT_ID } from './config'

/* ==================================================================
   הסכמת קוקיז — תיקון 13 לחוק הגנת הפרטיות
   1. אין סימון מראש של קטגוריה לא-הכרחית
   2. "דחיית הכל" באותה בולטות כמו "אישור הכל"
   3. ניתן לחזור ולשנות דרך קישור קבוע בפוטר
================================================================== */
const CONSENT_KEY = 'okm_consent_v1'

function loadConsent() {
  try {
    const raw = localStorage.getItem(CONSENT_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function loadAnalytics() {
  if (!GA_MEASUREMENT_ID || window.__gaLoaded) return
  window.__gaLoaded = true
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  document.head.appendChild(s)
  window.dataLayer = window.dataLayer || []
  function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag = gtag
  gtag('js', new Date())
  gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true })
}

export default function CookieConsent({ openSignal }) {
  const [visible, setVisible] = useState(false)
  const [details, setDetails] = useState(false)
  const [analytics, setAnalytics] = useState(false) // לא מסומן מראש, כדרישת החוק

  useEffect(() => {
    const saved = loadConsent()
    if (!saved) setVisible(true)
    else if (saved.analytics) loadAnalytics()
  }, [])

  useEffect(() => {
    if (openSignal > 0) {
      const saved = loadConsent()
      setAnalytics(!!saved?.analytics)
      setDetails(true)
      setVisible(true)
    }
  }, [openSignal])

  const save = (choice) => {
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({ ...choice, at: new Date().toISOString() }))
    } catch {
      /* מצב פרטי */
    }
    if (choice.analytics) loadAnalytics()
    setVisible(false)
    setDetails(false)
  }

  if (!visible) return null

  return (
    <div role="dialog" aria-modal="false" aria-label="הגדרות קוקיז" className="pointer-events-none fixed inset-x-0 bottom-0 z-[65] px-4 pb-4 sm:px-6 sm:pb-6">
      <div className="pointer-events-auto mx-auto w-full max-w-3xl rounded-2xl p-5 sm:p-6"
        style={{ background: T.panel, border: `1px solid ${T.line}`, boxShadow: '0 -10px 60px -20px rgba(0,0,0,0.9)' }}>
        <div className="flex items-start gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg" style={{ background: T.brassDim, border: `1px solid ${T.brassLine}` }}>
            <Cookie size={16} style={{ color: T.brass }} aria-hidden="true" />
          </span>
          <div className="flex-1">
            <h2 className="text-sm font-bold sm:text-base" style={{ color: T.bone }}>האתר משתמש בקוקיז</h2>
            <p className="mt-1.5 text-xs sm:text-sm" style={{ color: T.fog, lineHeight: 1.8 }}>
              קוקיז הכרחיים מפעילים את האתר ופועלים תמיד. קוקיז אנליטיים עוזרים לנו להבין איך משתמשים באתר, ונטענים רק אם תאשרו.
            </p>
          </div>
        </div>

        {details && (
          <div className="mt-4 flex flex-col gap-2">
            <div className="flex items-center gap-3 rounded-xl px-4 py-3" style={{ background: 'rgba(255,255,255,0.02)', border: `1px solid ${T.lineSoft}` }}>
              <Lock size={15} style={{ color: T.fog }} aria-hidden="true" />
              <div className="flex-1">
                <div className="text-sm font-medium" style={{ color: T.bone }}>קוקיז הכרחיים</div>
                <div className="text-xs" style={{ color: T.faint }}>שמירת העדפות נגישות והסכמת הקוקיז שלכם</div>
              </div>
              <span className="text-xs font-semibold" style={{ color: T.faint }}>תמיד פעיל</span>
            </div>

            <button type="button" onClick={() => setAnalytics((v) => !v)} aria-pressed={analytics}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-right"
              style={{ background: analytics ? T.brassDim : 'rgba(255,255,255,0.02)', border: `1px solid ${analytics ? T.brassLine : T.lineSoft}` }}>
              <TrendingUp size={15} style={{ color: analytics ? T.brass : T.fog }} aria-hidden="true" />
              <div className="flex-1">
                <div className="text-sm font-medium" style={{ color: T.bone }}>קוקיז אנליטיים</div>
                <div className="text-xs" style={{ color: T.faint }}>מדידת שימוש באתר באמצעות Google Analytics</div>
              </div>
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md" aria-hidden="true"
                style={{ background: analytics ? T.brass : 'transparent', border: `1px solid ${analytics ? T.brass : T.line}` }}>
                {analytics && <Check size={12} style={{ color: T.ink }} strokeWidth={3} />}
              </span>
            </button>
          </div>
        )}

        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
          <button type="button" onClick={() => save({ necessary: true, analytics: true })}
            className="w-full rounded-full px-5 py-3 text-sm font-semibold sm:w-auto" style={{ background: T.brass, color: T.ink }}>
            אישור הכל
          </button>
          <button type="button" onClick={() => save({ necessary: true, analytics: false })}
            className="w-full rounded-full px-5 py-3 text-sm font-semibold sm:w-auto" style={{ background: T.glass, border: `1px solid ${T.line}`, color: T.bone }}>
            דחיית הכל
          </button>
          {details ? (
            <button type="button" onClick={() => save({ necessary: true, analytics })}
              className="w-full rounded-full px-5 py-3 text-sm font-medium sm:w-auto" style={{ background: T.glass, border: `1px solid ${T.line}`, color: T.bone }}>
              שמירת הבחירה שלי
            </button>
          ) : (
            <button type="button" onClick={() => setDetails(true)}
              className="w-full py-3 text-sm underline sm:w-auto sm:px-2" style={{ color: T.fog }}>
              הגדרות
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
