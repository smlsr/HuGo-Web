import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, X } from 'lucide-react'

/**
 * Floating HuGo Bot Avatar "Early Access" overlay badge.
 * Sits cleanly in the bottom-right viewport corner across pages (hidden on /signup).
 */
export function EarlyAccessBadge() {
  const [dismissed, setDismissed] = useState(false)
  const location = useLocation()

  if (dismissed || location.pathname === '/signup') return null

  return (
    <div className="fixed right-5 top-20 z-30 flex items-center sm:right-6 sm:top-22">
      <div className="group relative flex items-center border border-white/20 bg-[#090A0E]/95 shadow-[0_18px_50px_rgba(0,0,0,0.75)] backdrop-blur-md transition duration-200 hover:border-[#00C85E]">
        {/* Dismiss button */}
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Hide Early Access badge"
          className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center border border-white/25 bg-[#050507] text-neutral-400 opacity-0 transition group-hover:opacity-100 hover:border-white hover:text-white"
        >
          <X className="h-3 w-3" />
        </button>

        <Link to="/signup" className="flex items-center gap-3.5 py-2.5 pl-3 pr-4">
          {/* HuGo Bot Avatar Medallion */}
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center border border-[#00C85E]/60 bg-gradient-to-br from-[#11143F] via-[#0E2942] to-[#083A2E]">
            <img src="/brand/hugo-mark.svg" alt="HuGo Bot" className="h-7 w-7" />
            <span className="absolute -bottom-1 -right-1 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00C85E] opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full border border-[#050507] bg-[#00C85E]" />
            </span>
          </div>

          {/* Label */}
          <div className="text-left">
            <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00C85E]">
              <span>Early Access</span>
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <div className="mt-0.5 font-display text-sm font-bold text-white group-hover:text-[#00DFC4]">
              Get HuGo Now
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}
