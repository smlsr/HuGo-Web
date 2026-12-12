import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { CodeBlock } from '../components/CodeBlock'
import { FEATURE_GROUPS, getFeatureGroup } from '../data/features'

export function FeatureDetailPage() {
  const { group: slug } = useParams()
  const group = getFeatureGroup(slug) || FEATURE_GROUPS[0]
  const currentIdx = FEATURE_GROUPS.findIndex((g) => g.slug === group.slug)
  const prevGroup = FEATURE_GROUPS[(currentIdx - 1 + FEATURE_GROUPS.length) % FEATURE_GROUPS.length]
  const nextGroup = FEATURE_GROUPS[(currentIdx + 1) % FEATURE_GROUPS.length]

  return (
    <div>
      <PageHero
        indexLabel={`Suite ${group.indexNum} · ${group.eyebrow}`}
        title={group.title}
        italicAccent={group.italicWord}
        description={group.description}
        metrics={group.stats}
      >
        <div className="flex flex-wrap gap-1.5 border-t border-white/12 pt-6">
          {FEATURE_GROUPS.map((g) => (
            <Link
              key={g.slug}
              to={`/features/${g.slug}`}
              className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider transition ${
                g.slug === group.slug
                  ? 'bg-[#F4F4EF] font-bold text-[#050507]'
                  : 'border border-white/15 text-neutral-400 hover:border-white/40 hover:text-white'
              }`}
            >
              {g.indexNum} · {g.shortTitle}
            </Link>
          ))}
        </div>
      </PageHero>

      {/* BONE-WHITE CHAPTER: CAPABILITY BREAKDOWN */}
      <section className="surface-paper border-b border-black/15 py-20 sm:py-26">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-px border border-black/15 bg-black/15 lg:grid-cols-2">
            {group.capabilities.map((cap, idx) => (
              <div key={cap.title} className="bg-white p-7 sm:p-10">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
                  <span className="font-bold text-[#008F42]">{cap.categoryLabel}</span>
                  <span className="text-neutral-400">0{idx + 1}</span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold text-[#0A0A0D]">{cap.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-700">{cap.summary}</p>
                <ul className="mt-6 space-y-2.5 border-t border-black/10 pt-5 text-sm text-neutral-800">
                  {cap.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#008F42]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OBSIDIAN CHAPTER: REAL CONFIGURATION BLUEPRINT + NEXT SUITE */}
      <section className="bg-[#050507] py-20 sm:py-26">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#00C85E]">
                Clean &amp; Transparent Under The Hood
              </div>
              <h3 className="mt-3 font-display text-3xl font-bold text-white">
                Human-readable blueprints you own.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                Everything you configure in the HuGo desktop, mobile, or web interface is backed by clean, portable,
                secret-free files you can inspect, share with teammates, or version control.
              </p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {group.workflows.map((wf) => (
                  <span
                    key={wf}
                    className="border border-white/15 bg-[#090A0E] px-2.5 py-1 font-mono text-[11px] text-neutral-300"
                  >
                    {wf}
                  </span>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  to="/how-to"
                  className="btn-outline-dark inline-flex items-center gap-2 px-5 py-3 font-mono text-xs uppercase tracking-wider"
                >
                  See Step-by-Step Playbooks
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <CodeBlock title={group.codeTitle} language={group.codeLang} code={group.codeSnippet} />
            </div>
          </div>

          {/* Prev / Next Navigation */}
          <div className="mt-16 grid grid-cols-1 gap-px border border-white/15 bg-white/15 sm:grid-cols-2">
            <Link to={`/features/${prevGroup.slug}`} className="group flex items-center gap-4 bg-[#090A0E] p-7 transition hover:bg-[#12141C]">
              <ArrowLeft className="h-5 w-5 text-[#00C85E] transition-transform group-hover:-translate-x-1" />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">Previous Suite</div>
                <div className="mt-1 font-display text-xl font-bold text-white">{prevGroup.shortTitle}</div>
              </div>
            </Link>
            <Link to={`/features/${nextGroup.slug}`} className="group flex items-center justify-end gap-4 bg-[#090A0E] p-7 text-right transition hover:bg-[#12141C]">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">Next Suite</div>
                <div className="mt-1 font-display text-xl font-bold text-white">{nextGroup.shortTitle}</div>
              </div>
              <ArrowRight className="h-5 w-5 text-[#00C85E] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
