import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, ShieldCheck } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { NeuralCore3D } from '../components/NeuralCore3D'
import { MatrixRain } from '../components/MatrixRain'
import { CommandSimulator } from '../components/CommandSimulator'
import { REAL_WORLD_SCENARIOS, type RealWorldScenario } from '../data/scenarios'
import { FEATURE_GROUPS } from '../data/features'
import { TOP20_INTEGRATIONS } from '../data/integrations'

const HERO_MODES = [
  {
    id: 'local' as const,
    num: '01',
    label: 'At Home · Private',
    caption: 'Organize finances, track family calendars & travel drops, or run 100% offline on your own Mac or PC.',
  },
  {
    id: 'companion' as const,
    num: '02',
    label: 'Always-On Companion',
    caption: 'Close your laptop lid — your bots hand off to dedicated cloud computers and keep executing 24/7.',
  },
  {
    id: 'mobile' as const,
    num: '03',
    label: 'iPhone, Android & Web',
    caption: 'Approve real actions with one tap from your Lock Screen or watch your bot’s live browser from anywhere.',
  },
  {
    id: 'teams' as const,
    num: '04',
    label: 'At Work · AI Squads',
    caption: 'Put specialist bots in shared channels to research, review code, prep client dossiers, and run routines.',
  },
]

const COMPARISON = [
  {
    topic: 'Where It Runs',
    others: 'Vendor cloud only — stops or locks you into one platform',
    hugo: 'Runs locally on your machine, on always-on Docker/Fly/E2B companions, or on your own cloud',
  },
  {
    topic: 'AI Models',
    others: 'Locked into one vendor’s models and pricing',
    hugo: 'Mix HuGo Cloud, xAI Grok, Claude, OpenAI, Gemini, or 100% private local Ollama & vLLM per prompt',
  },
  {
    topic: 'Real-World Actions',
    others: 'Fragile macros or tiny closed lists of integrations',
    hugo: '20 built-in apps + automatic MCP discovery + Show-Once browser teaching + Python/Bash scripts',
  },
  {
    topic: 'Safety & Passwords',
    others: 'Prompt-level wishes; bots see raw secrets',
    hugo: 'Fail-closed approval gate, prompt-injection defense, encrypted password vault & 4-layer MFA',
  },
]

export function HomePage() {
  const [heroMode, setHeroMode] = useState<'local' | 'companion' | 'mobile' | 'teams'>('companion')
  const [activeRealm, setActiveRealm] = useState<RealWorldScenario['realm']>('At Home')
  const [activeScenarioId, setActiveScenarioId] = useState<string>(REAL_WORLD_SCENARIOS[0].id)

  const currentHero = HERO_MODES.find((m) => m.id === heroMode) || HERO_MODES[1]
  const realmScenarios = REAL_WORLD_SCENARIOS.filter((s) => s.realm === activeRealm)
  const selectedScenario =
    realmScenarios.find((s) => s.id === activeScenarioId) || realmScenarios[0]

  const switchRealm = (realm: RealWorldScenario['realm']) => {
    setActiveRealm(realm)
    const first = REAL_WORLD_SCENARIOS.find((s) => s.realm === realm)
    if (first) setActiveScenarioId(first.id)
  }

  return (
    <div>
      {/* =====================================================================
          ACT I — FULL-VIEWPORT OBSIDIAN SPATIAL HERO + MATRIX APERTURE SLIT
      ====================================================================== */}
      <section className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden border-b border-white/12 bg-[#050507]">
        {/* Full-bleed 3D Spatial Sculpture Backdrop */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 right-0 lg:left-[26%]">
            <NeuralCore3D activeMode={heroMode} className="h-full w-full opacity-90" />
          </div>
          {/* Architectural vertical Matrix Digital Rain Slit on right edge */}
          <div className="absolute inset-y-0 right-0 hidden w-44 border-l border-white/10 bg-[#050507]/70 xl:block">
            <MatrixRain opacity={0.55} density={1.15} />
            <div className="absolute inset-x-0 bottom-6 px-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#00C85E]">
              LIVE STREAM // HUGO.OS
            </div>
          </div>
          {/* Subtle readability vignette on left typography side */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/75 to-transparent lg:w-[68%]" />
        </div>

        {/* Top Editorial Masthead Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] flex-1 px-4 pt-14 pb-10 sm:px-6 lg:px-10 lg:pt-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-neutral-400">
              <span className="h-2 w-2 bg-[#00C85E]" />
              <span>GrokBot · Muse · Dots — Re-Imagined &amp; Unchained</span>
            </div>

            <h1 className="mt-7 text-5xl font-bold leading-[0.98] tracking-tight text-white sm:text-7xl lg:text-[84px]">
              AI teammates that{' '}
              <span className="font-serif-editorial italic font-normal text-[#00C85E]">actually</span> do the work.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              HuGo puts autonomous AI teammates on your computer and in the cloud. Show them a task once, connect your
              real apps, pick any AI model, and approve important actions with one tap from your phone — even while your
              laptop is closed.
            </p>

            {/* Fast Discovery CTAs — Features, Integrations, AI Models & Plugins right in the hero */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                to="/features"
                className="btn-solid-light inline-flex items-center gap-2.5 px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em]"
              >
                Explore Features
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/integrations/digital"
                className="btn-outline-dark inline-flex items-center gap-2 px-6 py-4 font-mono text-xs font-medium uppercase tracking-[0.14em]"
              >
                20+ Integrations &amp; MCP
              </Link>

              <Link
                to="/integrations/technical"
                className="btn-outline-dark inline-flex items-center gap-2 px-5 py-4 font-mono text-xs font-medium uppercase tracking-[0.14em]"
              >
                AI Models
              </Link>

              <Link
                to="/plugins"
                className="px-3 py-4 font-mono text-xs uppercase tracking-[0.14em] text-neutral-300 transition hover:text-[#00C85E]"
              >
                Plugins &amp; Skills →
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-neutral-500">
              <span>macOS (OS X) · Windows · Linux · iOS (TestFlight) · Android · Chrome Extension</span>
              <a href="#scenarios" className="text-[#00C85E] hover:underline">
                See At Home &amp; At Work examples ↓
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Docked OS Control Strip */}
        <div className="relative z-10 border-t border-white/12 bg-[#050507]/90 backdrop-blur-md">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
            <div className="grid grid-cols-2 divide-x divide-white/10 border-b border-white/10 sm:grid-cols-4 lg:col-span-8 lg:border-b-0 lg:border-r">
              {HERO_MODES.map((m) => {
                const active = heroMode === m.id
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setHeroMode(m.id)}
                    className={`px-4 py-4 text-left transition sm:px-6 ${
                      active ? 'bg-[#F4F4EF] text-[#050507]' : 'text-neutral-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <div className={`font-mono text-[10px] ${active ? 'text-[#009947] font-bold' : 'text-neutral-500'}`}>
                      {m.num}
                    </div>
                    <div className="mt-1 font-display text-xs font-bold sm:text-sm">{m.label}</div>
                  </button>
                )
              })}
            </div>
            <div className="flex items-center px-5 py-4 text-xs leading-relaxed text-neutral-300 lg:col-span-4 lg:px-7">
              {currentHero.caption}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT II — BONE-WHITE EDITORIAL CONTRAST: REAL-WORLD SCENARIOS
          "WHAT COULD HUGO ACTUALLY DO FOR ME AT HOME & AT WORK?"
      ====================================================================== */}
      <section id="scenarios" className="surface-paper border-b border-black/15 py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-600">
                <span className="h-2 w-2 bg-[#00C85E]" />
                Real Life, Not Tech Demos
              </div>
              <h2 className="mt-4 text-4xl font-bold leading-[1.02] tracking-tight text-[#0A0A0D] sm:text-6xl">
                What HuGo does{' '}
                <span className="font-serif-editorial italic font-normal">while you live your life.</span>
              </h2>
            </div>

            {/* Realm Switcher */}
            <div className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
              {(['At Home', 'At Work', 'For Builders', 'For Founders'] as const).map((realm) => (
                <button
                  key={realm}
                  type="button"
                  onClick={() => switchRealm(realm)}
                  className={`px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition ${
                    activeRealm === realm
                      ? 'bg-[#0A0A0D] text-[#F4F4EF]'
                      : 'border border-black/20 bg-transparent text-neutral-700 hover:border-black hover:text-black'
                  }`}
                >
                  {realm}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Scenario Storyboard Spread */}
          <div className="mt-12 grid grid-cols-1 gap-px border border-black/15 bg-black/15 lg:grid-cols-12">
            {/* Left Scenario Picker Column */}
            <div className="divide-y divide-black/12 bg-[#EAEAE3] lg:col-span-4">
              {realmScenarios.map((sc, idx) => {
                const active = selectedScenario.id === sc.id
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setActiveScenarioId(sc.id)}
                    className={`block w-full p-6 text-left transition ${
                      active ? 'bg-[#0A0A0D] text-[#F4F4EF]' : 'bg-[#EAEAE3] text-[#0A0A0D] hover:bg-[#DFDFD6]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest">
                      <span className={active ? 'text-[#00C85E]' : 'text-neutral-500'}>
                        SCENARIO 0{idx + 1}
                      </span>
                      <span className={active ? 'text-neutral-400' : 'text-neutral-500'}>{sc.timeTag}</span>
                    </div>
                    <div className="mt-2 font-display text-xl font-bold">{sc.headline}</div>
                    <p className={`mt-2 line-clamp-2 text-xs leading-relaxed ${active ? 'text-neutral-300' : 'text-neutral-600'}`}>
                      {sc.ask}
                    </p>
                  </button>
                )
              })}

              <div className="bg-[#F4F4EF] p-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                  Want More Ideas?
                </div>
                <p className="mt-2 text-xs leading-relaxed text-neutral-700">
                  Switch between <strong>At Home</strong>, <strong>At Work</strong>, <strong>For Builders</strong>, and{' '}
                  <strong>For Founders</strong> above — or build your own in plain English.
                </p>
              </div>
            </div>

            {/* Right Active Story Canvas */}
            <div className="flex flex-col justify-between bg-[#F4F4EF] p-7 sm:p-10 lg:col-span-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/12 pb-5">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#008F42]">
                    {selectedScenario.realm} · {selectedScenario.timeTag}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedScenario.toolsUsed.map((tool) => (
                      <span
                        key={tool}
                        className="border border-black/15 bg-white px-2.5 py-0.5 font-mono text-[10px] uppercase text-neutral-700"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="mt-6 font-display text-3xl font-bold text-[#0A0A0D] sm:text-4xl">
                  {selectedScenario.headline}
                </h3>

                {/* Plain-English User Ask Quote */}
                <blockquote className="mt-5 border-l-4 border-[#00C85E] bg-white p-5 font-serif-editorial text-xl italic leading-snug text-[#0A0A0D] sm:text-2xl">
                  {selectedScenario.ask}
                </blockquote>

                {/* Step-by-Step Execution */}
                <div className="mt-7">
                  <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-500">
                    What HuGo Does Automatically
                  </div>
                  <div className="mt-4 space-y-3">
                    {selectedScenario.whatHugoDoes.map((step, i) => (
                      <div key={step} className="flex items-start gap-3.5 text-sm leading-relaxed text-neutral-800">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-[#0A0A0D] font-mono text-[11px] font-bold text-[#00C85E]">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Control + Outcome Footer */}
              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-black/12 pt-6 sm:grid-cols-2">
                <div className="border border-black/12 bg-white p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#008F42]">
                    <ShieldCheck className="h-4 w-4" />
                    How You Stay In Control
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-700">{selectedScenario.humanControl}</p>
                </div>
                <div className="bg-[#0A0A0D] p-4 text-[#F4F4EF]">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#00C85E]">
                    The Result
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-200">{selectedScenario.outcome}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT III — OBSIDIAN INTERACTIVE LIVE WORKSPACE PREVIEW
      ====================================================================== */}
      <section className="border-b border-white/12 bg-[#050507] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#00C85E]">
                <span className="h-2 w-2 bg-[#00C85E]" />
                Hands-On Simulation
              </div>
              <h2 className="mt-4 text-4xl font-bold leading-[1.03] text-white sm:text-5xl">
                Test-drive HuGo{' '}
                <span className="font-serif-editorial italic font-normal text-[#00DFC4]">right here.</span>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-neutral-400 lg:col-span-5">
              Click through a delivered 6:45 AM morning briefing, block a live prompt-injection attack, watch plain-English
              model routing in action, or simulate closing your laptop lid.
            </p>
          </div>

          <CommandSimulator />
        </div>
      </section>

      {/* =====================================================================
          ACT IV — BONE-WHITE ARCHITECTURAL CAPABILITY INDEX (6 SUITES)
      ====================================================================== */}
      <section className="surface-paper border-b border-black/15 py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-black/15 pb-8 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
                Six Deep Capability Suites
              </div>
              <h2 className="mt-3 text-4xl font-bold leading-none text-[#0A0A0D] sm:text-6xl">
                Built for real{' '}
                <span className="font-serif-editorial italic font-normal">autonomy.</span>
              </h2>
            </div>
            <Link
              to="/features"
              className="btn-outline-light inline-flex items-center gap-2 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider"
            >
              Explore All 6 Suites
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Swiss Horizontal Architectural Rows — NO cookie-cutter 3-column neon boxes */}
          <div className="divide-y divide-black/15">
            {FEATURE_GROUPS.map((group) => (
              <Link
                key={group.slug}
                to={`/features/${group.slug}`}
                className="group grid grid-cols-1 gap-4 py-8 transition hover:bg-[#EAEAE3] sm:px-4 lg:grid-cols-12 lg:items-center"
              >
                <div className="font-mono text-xs font-bold text-[#008F42] lg:col-span-1">{group.indexNum}</div>
                <div className="lg:col-span-4">
                  <div className="font-display text-2xl font-bold text-[#0A0A0D] group-hover:text-[#008F42] sm:text-3xl">
                    {group.shortTitle}
                  </div>
                </div>
                <div className="text-sm leading-relaxed text-neutral-700 lg:col-span-5">{group.tagline}</div>
                <div className="flex items-center justify-between lg:col-span-2 lg:justify-end">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0A0A0D] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1.5">
                    Deep Dive <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Beyond GrokBot / Muse / Dots Editorial Table */}
          <div className="mt-20 border border-black/15 bg-white">
            <div className="grid grid-cols-12 border-b border-black/15 bg-[#0A0A0D] px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F4F4EF]">
              <div className="col-span-12 md:col-span-3">Why Switch to HuGo</div>
              <div className="hidden text-neutral-400 md:col-span-4 md:block">Closed AI Bots (GrokBot &amp; Peers)</div>
              <div className="hidden text-[#00C85E] md:col-span-5 md:block">HuGo Platform</div>
            </div>
            <div className="divide-y divide-black/12">
              {COMPARISON.map((row) => (
                <div key={row.topic} className="grid grid-cols-12 gap-3 px-6 py-5 text-sm">
                  <div className="col-span-12 font-display font-bold text-[#0A0A0D] md:col-span-3">{row.topic}</div>
                  <div className="col-span-12 text-neutral-500 md:col-span-4">{row.others}</div>
                  <div className="col-span-12 flex items-start gap-2 font-medium text-[#0A0A0D] md:col-span-5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#009947]" />
                    <span>{row.hugo}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT V — OBSIDIAN MATRIX MONOLITH: INTEGRATIONS, MODELS & PLUGINS
      ====================================================================== */}
      <section className="relative overflow-hidden border-b border-white/12 bg-[#050507] py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 opacity-35">
          <MatrixRain opacity={0.45} density={0.85} interactive={false} />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050507] via-[#050507]/70 to-[#050507]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#00C85E]">
                Connected To Your Digital World
              </div>
              <h2 className="mt-4 text-4xl font-bold leading-[1.02] text-white sm:text-6xl">
                20 Built-In Apps. Any LLM.{' '}
                <span className="font-serif-editorial italic font-normal text-[#00DFC4]">Infinite Plugins.</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-2.5 lg:col-span-5 lg:justify-end">
              <Link to="/integrations/digital" className="btn-solid-light px-4 py-2.5 font-mono text-xs font-semibold uppercase">
                20 Apps &amp; MCP
              </Link>
              <Link to="/integrations/technical" className="btn-outline-dark px-4 py-2.5 font-mono text-xs uppercase">
                AI Models
              </Link>
              <Link to="/plugins" className="btn-outline-dark px-4 py-2.5 font-mono text-xs uppercase">
                Plugins &amp; Skills
              </Link>
            </div>
          </div>

          {/* Crisp Monochrome-Emerald Marquee of all 20 Built-In Integrations */}
          <div className="relative mt-12 overflow-hidden border-y border-white/15 bg-[#050507]/85 py-6">
            <div className="flex w-max animate-marquee-strip gap-4">
              {[...TOP20_INTEGRATIONS, ...TOP20_INTEGRATIONS].map((item, i) => (
                <Link
                  key={`${item.id}-${i}`}
                  to="/integrations/digital"
                  className="flex w-60 shrink-0 flex-col justify-between border border-white/12 bg-[#0A0B10] p-4 transition hover:border-[#00C85E]"
                >
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-[#00C85E]">#{String(item.rank).padStart(2, '0')}</span>
                    <span className="text-neutral-500">{item.category}</span>
                  </div>
                  <div className="mt-2 font-display text-base font-bold text-white">{item.name}</div>
                  <div className="mt-1 line-clamp-1 text-xs text-neutral-400">{item.providers}</div>
                </Link>
              ))}
            </div>
          </div>

          {/* 3-Column Ecosystem Navigation Strip */}
          <div className="mt-10 grid grid-cols-1 gap-px border border-white/15 bg-white/15 md:grid-cols-3">
            {[
              {
                to: '/integrations/technical',
                eyebrow: 'Models & Compute',
                title: 'Grok, Claude, OpenAI, Gemini, Ollama & vLLM',
                desc: 'Use managed zero-key cloud inference, bring your own keys, or run 100% offline local weights.',
              },
              {
                to: '/plugins',
                eyebrow: 'Extensible Library',
                title: 'Signed Plugins & Portable Multi-File Skills',
                desc: 'Install verified bundles with full permission previews or publish your own with the HuGo CLI.',
              },
              {
                to: '/how-to',
                eyebrow: 'Practical Guides',
                title: 'Step-by-Step Playbooks for Home & Work',
                desc: 'Learn how to teach a browser task in 60 seconds, wire morning pipelines, and set up failover.',
              },
            ].map((box) => (
              <Link key={box.to} to={box.to} className="group bg-[#08090D]/95 p-8 transition hover:bg-[#11131B]">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00C85E]">{box.eyebrow}</div>
                <h3 className="mt-3 font-display text-xl font-bold text-white group-hover:text-[#00DFC4]">
                  {box.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">{box.desc}</p>
                <div className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-white">
                  Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT VI — HIGH-CONTRAST BONE-WHITE FINAL CALL TO ACTION
      ====================================================================== */}
      <section className="surface-paper py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <img src="/brand/hugo-mark.svg" alt="HuGo" className="h-14 w-14" />
              <h2 className="mt-6 text-4xl font-bold leading-[0.98] text-[#0A0A0D] sm:text-6xl lg:text-7xl">
                Ready for AI that{' '}
                <span className="font-serif-editorial italic font-normal text-[#008F42]">shows up</span> every day?
              </h2>
              <p className="mt-5 max-w-xl text-base text-neutral-700">
                Start locally on your Mac, Windows, or Linux machine, connect your always-on companion, or sign straight
                into <strong className="font-mono">{SITE_CONFIG.appDomain}</strong>.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
              <Link
                to="/signup"
                className="btn-solid-dark flex items-center justify-center gap-2 px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em]"
              >
                Get Early Access
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE_CONFIG.loginUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light flex items-center justify-center gap-2 px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Open {SITE_CONFIG.appDomain}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                to="/install"
                className="py-2 text-center font-mono text-xs uppercase tracking-wider text-neutral-600 hover:text-black"
              >
                Download Desktop &amp; Mobile Apps →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
