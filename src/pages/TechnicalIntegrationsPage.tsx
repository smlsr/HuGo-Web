import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { CodeBlock } from '../components/CodeBlock'
import { INFRA_INTEGRATIONS, LLM_ENGINES } from '../data/integrations'

const MODEL_ROLES = [
  { role: 'Primary Brain', purpose: 'Everyday conversation, planning & tool execution', example: 'Grok-4, Claude Sonnet, or Adaptive Profile' },
  { role: 'Visual Screen', purpose: 'Understanding screenshots and guiding live browser work', example: 'Grok Vision, Claude Sonnet, Gemini Pro' },
  { role: 'Safety Reviewer', purpose: 'Double-checking automated actions against your rules', example: 'Fast reasoning model' },
  { role: 'Background Upkeep', purpose: 'Memory summaries, compaction & skill drafting', example: 'Gemini Flash or Claude Haiku' },
  { role: 'Smart Router', purpose: 'Sub-50ms decisioning for plain-English model profiles', example: 'HuGo Fast Router' },
]

export function TechnicalIntegrationsPage() {
  const [engineCat, setEngineCat] = useState('All')
  const [infraGroup, setInfraGroup] = useState('All')

  const engineCats = ['All', 'Managed Cloud', 'Bring Your Own Key', 'Local & Air-Gapped', 'Subscription CLIs']
  const infraGroups = ['All', 'Companion Compute', 'Browser Backends', 'Cloud & Data', 'Identity & Observability']

  const filteredEngines =
    engineCat === 'All' ? LLM_ENGINES : LLM_ENGINES.filter((e) => e.category === engineCat)
  const filteredInfra =
    infraGroup === 'All' ? INFRA_INTEGRATIONS : INFRA_INTEGRATIONS.filter((i) => i.group === infraGroup)

  return (
    <div>
      <PageHero
        indexLabel="Integrations · AI Models & Infrastructure"
        title="Bring Any Model."
        italicAccent="Own Your Stack."
        description="Use keyless HuGo Managed Inference, connect your own xAI Grok, Anthropic, OpenAI, or Google Gemini keys, run 100% private local weights with Ollama, vLLM, or MLX, or bring your existing developer coding CLIs."
        metrics={[
          { value: '7+', label: 'LLM Engines' },
          { value: '100% Local', label: 'Offline Weights Ready' },
          { value: 'Docker · Fly · E2B', label: 'Companion Hosts' },
          { value: 'Zero Lock-In', label: 'Switch Per Prompt' },
        ]}
      />

      {/* BONE-WHITE CHAPTER: LLM ENGINES */}
      <section className="surface-paper border-b border-black/15 py-20 sm:py-26">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-black/15 pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
                Supported AI Model Providers
              </div>
              <h2 className="mt-3 text-4xl font-bold leading-none text-[#0A0A0D] sm:text-5xl">
                Every major frontier &amp;{' '}
                <span className="font-serif-editorial italic font-normal text-[#008F42]">local model.</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {engineCats.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setEngineCat(cat)}
                  className={`px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider transition ${
                    engineCat === cat
                      ? 'bg-[#0A0A0D] text-[#F4F4EF]'
                      : 'border border-black/20 text-neutral-700 hover:border-black'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-px border border-black/15 bg-black/15 lg:grid-cols-2">
            {filteredEngines.map((eng) => (
              <div key={eng.id} className="bg-white p-7 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="bg-[#0A0A0D] px-2.5 py-0.5 font-bold uppercase text-[#00C85E]">{eng.badge}</span>
                  <span className="text-neutral-500">{eng.namespace}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-[#0A0A0D]">{eng.name}</h3>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {eng.models.map((m) => (
                    <span
                      key={m}
                      className="border border-black/15 bg-[#F4F4EF] px-2.5 py-1 font-mono text-[11px] text-neutral-800"
                    >
                      {m}
                    </span>
                  ))}
                </div>

                <ul className="mt-5 space-y-2 border-t border-black/10 pt-4 text-xs leading-relaxed text-neutral-700">
                  {eng.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#008F42]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* 5 Model Roles Per Bot */}
          <div className="mt-12 border border-black/15 bg-[#0A0A0D] p-7 text-[#F4F4EF] sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-6 sm:flex-row sm:items-end">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00C85E]">
                  Precision Model Assignment
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  Assign Different Models to Different Jobs
                </h3>
              </div>
              <Link
                to="/features/models-inference"
                className="font-mono text-xs uppercase tracking-wider text-[#00DFC4] hover:underline"
              >
                Explore Smart Model Routing →
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-px border border-white/12 bg-white/12 md:grid-cols-5">
              {MODEL_ROLES.map((r) => (
                <div key={r.role} className="bg-[#0F1117] p-5">
                  <div className="font-mono text-xs font-bold uppercase text-[#00C85E]">{r.role}</div>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-300">{r.purpose}</p>
                  <div className="mt-4 border-t border-white/10 pt-3 font-mono text-[10px] text-neutral-400">
                    {r.example}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OBSIDIAN CHAPTER: COMPUTE, BROWSERS & CLOUD INFRASTRUCTURE */}
      <section className="bg-[#050507] py-20 sm:py-26">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#00C85E]">
                Pluggable Compute, Browsers &amp; Cloud
              </div>
              <h2 className="mt-3 text-4xl font-bold leading-none text-white sm:text-5xl">
                Infrastructure that scales{' '}
                <span className="font-serif-editorial italic font-normal text-[#00DFC4]">with you.</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {infraGroups.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setInfraGroup(g)}
                  className={`px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider transition ${
                    infraGroup === g
                      ? 'bg-[#F4F4EF] text-[#050507]'
                      : 'border border-white/15 text-neutral-400 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-px border border-white/15 bg-white/15 md:grid-cols-2 lg:grid-cols-4">
            {filteredInfra.map((item) => (
              <div key={item.name} className="bg-[#090A0E] p-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00C85E]">{item.group}</div>
                <h3 className="mt-3 font-display text-lg font-bold text-white">{item.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-neutral-400">{item.summary}</p>
                <ul className="mt-5 space-y-1.5 border-t border-white/10 pt-3 font-mono text-[11px] text-neutral-300">
                  {item.specs.map((s) => (
                    <li key={s}>— {s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00C85E]">
                Zero Plaintext Keys
              </div>
              <h3 className="mt-3 font-display text-3xl font-bold text-white">
                Add local Ollama or xAI Grok in one command.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                Your API keys stay safely locked inside your operating system Keychain locally or KMS-encrypted cloud
                vaults — never exposed to AI models or printed in logs.
              </p>
              <Link
                to="/integrations/digital"
                className="btn-solid-light mt-6 inline-flex items-center gap-2 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider"
              >
                Next: 20 Built-In Apps &amp; MCP
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="lg:col-span-7">
              <CodeBlock
                title="Connect Local & Cloud Models via CLI"
                language="bash"
                code={`# View all available cloud:* and local:* models
hugo models list

# Connect a 100% local Ollama server (no API key needed)
hugo models engine add --kind openaicompat --name local-ollama \\
  --base-url http://127.0.0.1:11434/v1

# Connect your own xAI Grok key stored securely in OS Keychain
hugo models engine add --kind xai --key-ref keychain:hugo/xai_api_key`}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
