import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { CodeBlock } from '../components/CodeBlock'
import { HOWTO_GUIDES } from '../data/howto'

export function HowToPage() {
  const [selectedId, setSelectedId] = useState(HOWTO_GUIDES[0].id)
  const guide = HOWTO_GUIDES.find((g) => g.id === selectedId) || HOWTO_GUIDES[0]
  const currentIdx = HOWTO_GUIDES.findIndex((g) => g.id === guide.id)

  return (
    <div>
      <PageHero
        indexLabel="Guides · Practical Playbooks"
        title="Learn HuGo"
        italicAccent="in Minutes."
        description="Straightforward, real-world walkthroughs for pairing your laptop, teaching a bot your browser tasks in 60 seconds, wiring morning briefings, routing models in plain English, and publishing signed plugins."
        metrics={[
          { value: '8 Guides', label: 'Step-by-Step' },
          { value: '3–6 Min', label: 'Per Walkthrough' },
          { value: 'Copy-Ready', label: 'CLI & YAML' },
          { value: 'Home & Work', label: 'Real Workflows' },
        ]}
      />

      <section className="surface-paper py-20 sm:py-26">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          {/* Playbook Index */}
          <aside className="border border-black/15 bg-black/15 lg:col-span-4">
            <div className="divide-y divide-black/12">
              {HOWTO_GUIDES.map((item, idx) => {
                const active = item.id === guide.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`block w-full p-5 text-left transition ${
                      active ? 'bg-[#0A0A0D] text-[#F4F4EF]' : 'bg-white text-[#0A0A0D] hover:bg-[#EAEAE3]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
                      <span className={active ? 'text-[#00C85E] font-bold' : 'text-neutral-500'}>
                        0{idx + 1} · {item.category}
                      </span>
                      <span className="inline-flex items-center gap-1 opacity-70">
                        <Clock className="h-3 w-3" />
                        {item.duration}
                      </span>
                    </div>
                    <div className="mt-1.5 font-display text-base font-bold">{item.title}</div>
                  </button>
                )
              })}
            </div>
          </aside>

          {/* Active Guide Reader */}
          <div className="border border-black/15 bg-white p-7 sm:p-10 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 border-b border-black/12 pb-5 font-mono text-[11px] uppercase tracking-wider">
              <span className="bg-[#0A0A0D] px-2.5 py-1 font-bold text-[#00C85E]">{guide.category}</span>
              <span className="border border-black/15 px-2.5 py-1 text-neutral-700">{guide.difficulty}</span>
              <span className="text-neutral-500">{guide.duration}</span>
            </div>

            <h2 className="mt-6 font-display text-3xl font-bold text-[#0A0A0D] sm:text-4xl">{guide.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-700">{guide.summary}</p>

            <div className="mt-8 space-y-6">
              {guide.steps.map((step) => (
                <div key={step.stepTitle} className="border-l-2 border-[#00C85E] bg-[#F4F4EF] p-6">
                  <h3 className="font-display text-lg font-bold text-[#0A0A0D]">{step.stepTitle}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700">{step.detail}</p>
                  {step.code && (
                    <div className="mt-4">
                      <CodeBlock code={step.code} language={step.lang || 'bash'} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-black/12 pt-6">
              <Link
                to="/install"
                className="font-mono text-xs uppercase tracking-wider text-neutral-600 hover:text-black"
              >
                Need HuGo installed first? Open Install Guide →
              </Link>
              <button
                type="button"
                onClick={() => setSelectedId(HOWTO_GUIDES[(currentIdx + 1) % HOWTO_GUIDES.length].id)}
                className="btn-solid-dark inline-flex items-center gap-2 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider"
              >
                Next Playbook
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
