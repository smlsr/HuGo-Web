import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { FEATURE_GROUPS } from '../data/features'

export function FeaturesHubPage() {
  return (
    <div>
      <PageHero
        indexLabel="Capabilities · Six Functional Suites"
        title="Built for Real Work."
        italicAccent="Not Just Chat."
        description="HuGo brings together autonomous teams, show-once browser teaching, always-on cloud computers, fail-closed safety, smart multi-model routing, and native apps across every screen. Choose any capability suite below to explore how it works."
        metrics={[
          { value: '6 Suites', label: 'Deep Dive Pages' },
          { value: '20 Apps', label: 'Built-In Integrations' },
          { value: 'Any LLM', label: 'Cloud or Local' },
          { value: 'Fail-Closed', label: 'Safety by Design' },
        ]}
      />

      <section className="surface-paper py-20 sm:py-26">
        <div className="mx-auto max-w-[1440px] space-y-10 px-4 sm:px-6 lg:px-10">
          {FEATURE_GROUPS.map((group) => (
            <div
              key={group.slug}
              className="grid grid-cols-1 gap-px border border-black/15 bg-black/15 lg:grid-cols-12"
            >
              {/* Editorial Left Column */}
              <div className="bg-white p-7 sm:p-10 lg:col-span-7">
                <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
                  <span className="bg-[#0A0A0D] px-2 py-0.5 font-bold text-[#00C85E]">{group.indexNum}</span>
                  <span className="text-neutral-500">{group.eyebrow}</span>
                </div>

                <h2 className="mt-4 font-display text-3xl font-bold text-[#0A0A0D] sm:text-4xl">
                  {group.title}{' '}
                  <span className="font-serif-editorial italic font-normal text-[#008F42]">{group.italicWord}</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base">{group.description}</p>

                <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {group.capabilities.map((cap) => (
                    <div key={cap.title} className="flex items-start gap-2 text-xs font-medium text-[#0A0A0D]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#008F42]" />
                      <span>{cap.title}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <Link
                    to={`/features/${group.slug}`}
                    className="btn-solid-dark inline-flex items-center gap-2 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider"
                  >
                    Explore {group.shortTitle}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Obsidian Stats & Workflows Right Column */}
              <div className="flex flex-col justify-between bg-[#0A0A0D] p-7 text-[#F4F4EF] sm:p-10 lg:col-span-5">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00C85E]">
                    At A Glance
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-px border border-white/12 bg-white/12">
                    {group.stats.map((st) => (
                      <div key={st.label} className="bg-[#0F1117] p-4">
                        <div className="font-display text-base font-bold text-white">{st.value}</div>
                        <div className="mt-1 font-mono text-[10px] uppercase text-neutral-500">{st.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                    Included Workflows
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {group.workflows.map((wf) => (
                      <span
                        key={wf}
                        className="border border-white/15 bg-[#050507] px-2.5 py-1 font-mono text-[11px] text-neutral-300"
                      >
                        {wf}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
