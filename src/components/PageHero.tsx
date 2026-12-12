import type { ReactNode } from 'react'

interface PageHeroProps {
  indexLabel: string
  title: string
  italicAccent?: string
  description: string
  metrics?: { label: string; value: string }[]
  children?: ReactNode
  theme?: 'dark' | 'paper'
}

export function PageHero({
  indexLabel,
  title,
  italicAccent,
  description,
  metrics = [],
  children,
  theme = 'dark',
}: PageHeroProps) {
  const isPaper = theme === 'paper'

  return (
    <section
      className={`relative border-b pt-14 pb-16 sm:pt-20 sm:pb-22 ${
        isPaper
          ? 'border-black/15 bg-[#F4F4EF] text-[#0A0A0D]'
          : 'border-white/12 bg-[#050507] text-[#F2F2EE]'
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]">
              <span className="h-2 w-2 bg-[#00C85E]" />
              <span className={isPaper ? 'text-neutral-600' : 'text-neutral-400'}>{indexLabel}</span>
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[72px]">
              {title}{' '}
              {italicAccent && (
                <span className="font-serif-editorial italic font-normal text-[#00C85E]">{italicAccent}</span>
              )}
            </h1>

            <p
              className={`mt-6 max-w-2xl text-base leading-relaxed sm:text-lg ${
                isPaper ? 'text-neutral-700' : 'text-neutral-400'
              }`}
            >
              {description}
            </p>
          </div>

          {metrics.length > 0 && (
            <div
              className={`grid grid-cols-2 gap-px border lg:col-span-4 ${
                isPaper ? 'border-black/15 bg-black/15' : 'border-white/12 bg-white/12'
              }`}
            >
              {metrics.map((m) => (
                <div key={m.label} className={`p-4 ${isPaper ? 'bg-[#F4F4EF]' : 'bg-[#090A0E]'}`}>
                  <div className="font-display text-lg font-bold sm:text-xl">{m.value}</div>
                  <div
                    className={`mt-1 font-mono text-[10px] uppercase tracking-wider ${
                      isPaper ? 'text-neutral-600' : 'text-neutral-500'
                    }`}
                  >
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  )
}
