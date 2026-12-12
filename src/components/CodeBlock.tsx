import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

interface CodeBlockProps {
  code: string
  language?: string
  title?: string
  className?: string
}

export function CodeBlock({ code, language = 'bash', title, className = '' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className={`overflow-hidden border border-white/15 bg-[#090A0E] ${className}`}>
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0E1016] px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 bg-[#00C85E]" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-400">
            {title || language}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 border border-white/15 px-2.5 py-1 font-mono text-[11px] text-neutral-300 transition hover:border-[#00C85E] hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#00C85E]" />
              COPIED
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              COPY
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-[#E7EAE5]">
        <code>{code}</code>
      </pre>
    </div>
  )
}
