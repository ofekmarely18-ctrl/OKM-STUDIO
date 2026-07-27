import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { T } from './tokens'
import { LEGAL } from './legalDocs'

export default function LegalModal({ docKey, onClose }) {
  const boxRef = useRef(null)
  const doc = docKey ? LEGAL[docKey] : null

  useEffect(() => {
    if (!doc) return
    const prev = document.activeElement
    boxRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      // מלכודת פוקוס — הטאב לא יוצא מהחלון כל עוד הוא פתוח
      if (e.key === 'Tab') {
        const f = boxRef.current?.querySelectorAll('a[href], button, [tabindex]:not([tabindex="-1"])')
        if (!f || !f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      if (prev && prev.focus) prev.focus()
    }
  }, [doc, onClose])

  if (!doc) return null
  const Icon = doc.icon

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center"
      style={{ background: 'rgba(4,3,2,0.84)', backdropFilter: 'blur(6px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        ref={boxRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-title"
        tabIndex={-1}
        className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl"
        style={{ background: T.panel, border: `1px solid ${T.line}` }}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-5 sm:px-8" style={{ borderBottom: `1px solid ${T.lineSoft}` }}>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl" style={{ background: T.brassDim, border: `1px solid ${T.brassLine}` }}>
              <Icon size={17} style={{ color: T.brass }} aria-hidden="true" />
            </span>
            <h2 id="legal-title" className="text-lg font-bold" style={{ color: T.bone }}>{doc.title}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label={`סגירת ${doc.title}`}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg"
            style={{ background: T.glass, border: `1px solid ${T.line}`, color: T.bone }}>
            <X size={17} aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          {doc.body.map(([heading, text], i) => (
            <div key={i} className={i ? 'mt-6' : ''}>
              {heading && <h3 className="text-sm font-bold" style={{ color: T.brass }}>{heading}</h3>}
              <p className={heading ? 'mt-2 text-sm' : 'text-sm'} style={{ color: T.fog, lineHeight: 1.9, whiteSpace: 'pre-line' }}>
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
