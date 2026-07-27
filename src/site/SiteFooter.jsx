import { Accessibility, Lock, FileText, RotateCcw, Cookie, Phone, Mail } from 'lucide-react'
import { T } from './tokens'
import { CONTACT, BUSINESS, businessLine, wa } from './config'

export default function SiteFooter({ onLegal, onCookies }) {
  const year = new Date().getFullYear()

  return (
    <footer id="contact" className="px-5 sm:px-8" style={{ background: T.ink, paddingTop: 'clamp(72px, 9vw, 120px)' }}>
      <div className="mx-auto w-full max-w-6xl">
        {/* CTA */}
        <div className="relative overflow-hidden rounded-3xl px-7 py-12 text-center sm:px-12"
          style={{ background: T.glass, border: `1px solid ${T.line}`, backdropFilter: 'blur(14px)' }}>
          <div className="pointer-events-none absolute left-1/2 top-0 h-64 -translate-x-1/2"
            style={{ width: 'min(640px, 120vw)', background: 'radial-gradient(closest-side, rgba(198,161,91,0.16), transparent 72%)' }} />
          <h2 className="relative font-serif-he font-medium" style={{ color: T.bone, fontSize: 'clamp(1.7rem, 3.6vw, 2.6rem)', lineHeight: 1.25 }}>
            שיחה אחת קצרה,
            <br className="sm:hidden" /> ותדעו אם זה מתאים לעסק שלכם.
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg text-sm" style={{ color: T.fog, lineHeight: 1.85 }}>
            מסתכלים יחד על איך העסק שלכם נראה היום ברשת, ואומרים בכנות אם יש כאן מה לשפר. בלי מצגת ובלי התחייבות.
          </p>
          <div className="relative mt-8 flex justify-center">
            <a href={wa('היי, אשמח לתאם שיחת התאמה קצרה לגבי אתר לעסק שלי.')}
              className="rounded-full px-8 py-3.5 text-sm font-semibold" style={{ background: T.brass, color: T.ink }}>
              תיאום שיחת התאמה בוואטסאפ
            </a>
          </div>
        </div>

        {/* Columns */}
        <div className="mt-14 grid gap-8 pb-10 sm:grid-cols-2 lg:grid-cols-4" style={{ borderTop: `1px solid ${T.lineSoft}`, paddingTop: '40px' }}>
          <div>
            <div className="font-display text-2xl font-semibold tracking-[0.14em]" style={{ color: T.brassSoft }}>
              OKM <span className="text-sm font-normal tracking-[0.5em]" style={{ color: 'rgba(198,161,91,0.7)' }}>STUDIO</span>
            </div>
            <p className="mt-4 max-w-xs text-sm" style={{ color: T.faint, lineHeight: 1.8 }}>
              סטודיו לבניית אתרי יוקרה למלונות, נדל״ן ומותגי פרימיום — נוכחות דיגיטלית ברמה בינלאומית.
            </p>
          </div>

          <div>
            <div className="text-xs font-semibold" style={{ color: T.brass, letterSpacing: '0.2em' }}>יצירת קשר</div>
            <div className="mt-4 flex flex-col gap-2.5 text-sm" style={{ color: T.fog }}>
              <a href={`tel:${CONTACT.phoneRaw}`} className="inline-flex items-center gap-2">
                <Phone size={14} style={{ color: T.faint }} aria-hidden="true" />
                <span dir="ltr">{CONTACT.phone}</span>
              </a>
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2">
                <Mail size={14} style={{ color: T.faint }} aria-hidden="true" />
                <span dir="ltr">{CONTACT.email}</span>
              </a>
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold" style={{ color: T.brass, letterSpacing: '0.2em' }}>אזור שירות</div>
            <p className="mt-4 text-sm" style={{ color: T.fog, lineHeight: 1.8 }}>{CONTACT.area}</p>
          </div>

          <div>
            <div className="text-xs font-semibold" style={{ color: T.brass, letterSpacing: '0.2em' }}>ניווט</div>
            <div className="mt-4 flex flex-col gap-2.5 text-sm" style={{ color: T.fog }}>
              <a href="#hero">בית</a>
              <a href="#main">אודות</a>
              <a href={wa('היי, אשמח לתאם שיחת אפיון.')}>יצירת קשר</a>
            </div>
          </div>
        </div>

        {/* Legal nav — הצהרת נגישות חובה, "הגדרות קוקיז" תמיד זמין לחזרה מהסכמה */}
        <nav aria-label="מידע משפטי ונגישות" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 py-6 text-xs sm:justify-start" style={{ borderTop: `1px solid ${T.lineSoft}` }}>
          <button type="button" onClick={() => onLegal('accessibility')} className="inline-flex items-center gap-2" style={{ color: T.fog }}>
            <Accessibility size={13} aria-hidden="true" /> הצהרת נגישות
          </button>
          <button type="button" onClick={() => onLegal('privacy')} className="inline-flex items-center gap-2" style={{ color: T.fog }}>
            <Lock size={13} aria-hidden="true" /> מדיניות פרטיות
          </button>
          <button type="button" onClick={() => onLegal('terms')} className="inline-flex items-center gap-2" style={{ color: T.fog }}>
            <FileText size={13} aria-hidden="true" /> תנאי שימוש
          </button>
          <button type="button" onClick={() => onLegal('cancellation')} className="inline-flex items-center gap-2" style={{ color: T.fog }}>
            <RotateCcw size={13} aria-hidden="true" /> ביטול עסקה
          </button>
          <button type="button" onClick={onCookies} className="inline-flex items-center gap-2" style={{ color: T.fog }}>
            <Cookie size={13} aria-hidden="true" /> הגדרות קוקיז
          </button>
        </nav>

        {/* פרטי העוסק — חובה בעסקת מכר מרחוק. שדות ריקים נשמטים עד שימולאו. */}
        <div className="pb-2 text-xs" style={{ color: T.faint }}>{businessLine()}</div>

        <div className="flex flex-col items-center justify-between gap-3 py-7 text-xs sm:flex-row" style={{ borderTop: `1px solid ${T.lineSoft}`, color: T.faint }}>
          <span>© {year} {BUSINESS.name}. כל הזכויות שמורות.</span>
          <span>האתר הזה נבנה באותה שפה שבה אנחנו בונים ללקוחות.</span>
        </div>
      </div>
    </footer>
  )
}
