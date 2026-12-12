import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Search } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { CodeBlock } from '../components/CodeBlock'
import { DISCOVERY_PROTOCOLS, TOP20_INTEGRATIONS } from '../data/integrations'

const ROUTING_POLICIES = [
  {
    name: 'Digital First (Default)',
    desc: 'Uses fast, clean API/MCP integrations whenever approved — asking once whenever a new service is discovered.',
  },
  {
    name: 'Ask Before Connecting',
    desc: 'Presents a clear consent prompt whenever a bot discovers a new digital connector on any website.',
  },
  {
    name: 'Force Browser Override',
    desc: 'Skip broken, paywalled, or incomplete vendor APIs — force HuGo straight into its smart browser engine for that site.',
  },
  {
    name: 'API Only',
    desc: 'Allow only verified digital connectors on sensitive business domains and disable browser automation.',
  },
]

export function DigitalIntegrationsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const categories = ['All', 'Communication', 'Engineering', 'Productivity', 'Revenue & Support', 'Security & Web']

  const filtered = useMemo(() => {
    return TOP20_INTEGRATIONS.filter((item) => {
      const catOk = category === 'All' || item.category === category
      const q = search.trim().toLowerCase()
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.providers.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      return catOk && qOk
    })
  }, [search, category])

  return (
    <div>
      <PageHero
        indexLabel="Integrations · Apps, Services & MCP"
        title="20 Built-In Apps."
        italicAccent="Auto-Discover The Rest."
        description="Connect Email, Calendar, Slack, Teams, GitHub, Jira, Notion, Google Workspace, Microsoft 365, CRM, Stripe, and 9 more right out of the box — or paste any MCP server and let HuGo discover digital tools automatically while keeping browser fallback one click away."
        metrics={[
          { value: '20 Apps', label: '1-Click Built-In' },
          { value: 'Any MCP', label: 'Paste-to-Add' },
          { value: '3 Layers', label: 'Auto-Discovery' },
          { value: 'Force Browser', label: 'Instant Escape Hatch' },
        ]}
      />

      {/* BONE-WHITE CHAPTER: TOP 20 INTEGRATIONS */}
      <section className="surface-paper border-b border-black/15 py-20 sm:py-26">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-black/15 pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
                Ready On Day One
              </div>
              <h2 className="mt-3 text-4xl font-bold leading-none text-[#0A0A0D] sm:text-5xl">
                HuGo Top-20{' '}
                <span className="font-serif-editorial italic font-normal text-[#008F42]">Built-In Integrations.</span>
              </h2>
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search apps (Slack, Jira, Stripe, CRM...)"
                className="w-full border border-black/25 bg-white py-2.5 pl-10 pr-4 text-xs text-[#0A0A0D] placeholder-neutral-500 focus:border-black focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider transition ${
                  category === cat
                    ? 'bg-[#0A0A0D] text-[#F4F4EF]'
                    : 'border border-black/20 text-neutral-700 hover:border-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-px border border-black/15 bg-black/15 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((item) => (
              <div key={item.id} className="flex flex-col justify-between bg-white p-6">
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="font-bold text-[#008F42]">#{String(item.rank).padStart(2, '0')}</span>
                    <span className="uppercase text-neutral-500">{item.category}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-lg font-bold text-[#0A0A0D]">{item.name}</h3>
                  <div className="mt-1 font-mono text-[11px] text-neutral-600">{item.providers}</div>
                  <p className="mt-2.5 text-xs leading-relaxed text-neutral-700">{item.description}</p>
                </div>

                <div className="mt-5 border-t border-black/10 pt-3 font-mono text-[10px]">
                  <div className="text-neutral-500">Auth: {item.auth}</div>
                  <div className="mt-1 font-semibold text-[#008F42]">{item.safetyDefault}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OBSIDIAN CHAPTER: AUTO-DISCOVERY & PASTE-TO-ADD + HUGO AS MCP SERVER */}
      <section className="bg-[#050507] py-20 sm:py-26">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#00C85E]">
              Smart Discovery &amp; Escape Hatches
            </div>
            <h2 className="mt-3 text-4xl font-bold leading-none text-white sm:text-5xl">
              Discover MCP automatically — or{' '}
              <span className="font-serif-editorial italic font-normal text-[#00DFC4]">force the browser.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400">
              When a bot visits any domain, HuGo checks three verified discovery layers automatically. Nothing ever
              installs silently — and if a vendor’s API is paywalled or incomplete, pin that domain to Force Browser in
              one click.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px border border-white/15 bg-white/15 md:grid-cols-3">
            {DISCOVERY_PROTOCOLS.map((p, i) => (
              <div key={p.name} className="bg-[#090A0E] p-7">
                <div className="font-mono text-xs font-bold text-[#00C85E]">LAYER 0{i + 1}</div>
                <h3 className="mt-3 font-display text-xl font-bold text-white">{p.name}</h3>
                <p className="mt-2 font-mono text-xs leading-relaxed text-neutral-300">{p.mechanism}</p>
                <p className="mt-4 border-t border-white/10 pt-3 text-xs text-neutral-400">{p.security}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {ROUTING_POLICIES.map((rp) => (
              <div key={rp.name} className="bg-[#0D0F15] p-5">
                <div className="font-display text-sm font-bold text-white">{rp.name}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">{rp.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00C85E]">
                Two-Way MCP Ecosystem
              </div>
              <h3 className="mt-3 font-display text-3xl font-bold text-white">
                Use HuGo inside Cursor, Claude Desktop, or your own tools.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                Not only can HuGo connect to any MCP server by pasting a snippet or URL — you can also run{' '}
                <code className="text-[#00DFC4]">hugo mcp serve</code> to expose your HuGo bots and routines safely to
                external AI editors, while keeping approvals, deletions, and secrets strictly off-limits.
              </p>
              <Link
                to="/plugins"
                className="btn-solid-light mt-6 inline-flex items-center gap-2 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider"
              >
                Explore Plugins &amp; Skills Library
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="lg:col-span-7">
              <CodeBlock
                title="Expose HuGo Safely as an MCP Server"
                language="bash"
                code={`# Start HuGo's built-in MCP server for Cursor, Claude Desktop, or custom apps
hugo mcp serve

# Safely exposes strictly 5 non-destructive actions:
#   • list_bots        — view your teammate roster
#   • send_message     — message any bot
#   • read_transcript  — read secret-scrubbed outputs
#   • list_routines    — inspect scheduled workflows
#   • run_routine      — trigger a routine on demand`}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
