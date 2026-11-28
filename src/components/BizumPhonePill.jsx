import { useState } from 'react'
import { BIZUM_PHONE } from '../config'

export default function BizumPhonePill({ copyLabel, copiedLabel, className = '' }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BIZUM_PHONE.replace(/\s+/g, ''))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* si el navegador bloquea el portapapeles, no pasa nada */
    }
  }

  return (
    <div className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#05C3C9]/40 bg-ink/90 px-4 py-3 ${className}`}>
      <div className="flex items-center gap-3">
        <span className="inline-flex shrink-0 items-center rounded-lg bg-[#05C3C9] px-2.5 py-1 text-xs font-extrabold tracking-tight text-white">
          bizum
        </span>
        <span className="font-display text-2xl tracking-wider tabular-nums text-white sm:text-3xl">
          {BIZUM_PHONE}
        </span>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider transition-all duration-200 active:scale-95 ${
          copied
            ? 'border-emerald-400/60 bg-emerald-400/15 text-emerald-300'
            : 'border-white/15 bg-white/5 text-white/80 hover:border-[#05C3C9] hover:text-[#05C3C9]'
        }`}
      >
        {copied ? (
          <>
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {copiedLabel}
          </>
        ) : (
          <>
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <rect x="9" y="9" width="11" height="11" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            {copyLabel}
          </>
        )}
      </button>
    </div>
  )
}
