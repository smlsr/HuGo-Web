import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Cloud, Globe, Laptop, Server, Smartphone, Terminal, WifiOff } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { SITE_CONFIG } from '../config/site'

const OPERATING_MODES = [
  {
    id: 'local-only',
    num: '01',
    title: 'Local Only',
    tag: 'Maximum Privacy · Runs Offline',
    icon: Laptop,
    bestFor: 'Private household finances, sensitive source code, corporate VPN apps, and zero cloud AI fees.',
    whereBotRuns: 'Directly on your Mac, Windows, or Linux machine via the bundled local daemon.',
    whereToolsRun: 'Your own computer (with your consent) or isolated local Docker containers.',
    bullets: [
      'Works 100% offline with local Ollama, vLLM, or MLX models — or your own encrypted API keys',
      'Zero prompts, passwords, or private files ever leave your computer',
      'Direct access to local folders, spreadsheets, and internal corporate networks',
    ],
    pipeline: ['Desktop App or CLI', 'Local Machine Daemon', 'Local Models / Own Keys', 'Local Files & Docker'],
  },
  {
    id: 'local-companion',
    num: '02',
    title: 'Local + Companion',
    tag: 'Recommended · Never Stops',
    icon: Server,
    bestFor: 'Everyday life & work: keep your laptop clean while bots run 24/7 even after you close the lid.',
    whereBotRuns: 'Leads on your laptop while open; automatically promotes your cloud companion when you close the lid.',
    whereToolsRun: 'Dedicated Linux companion VM (Docker, Fly Machines, or E2B) with its own persistent Chrome.',
    bullets: [
      'Close your MacBook and board a flight — your companion takes over in under 60 seconds with full memory',
      'Watch your bot’s live screen or step in for a login/2FA prompt right from your iPhone or browser',
      'Companion sleeps automatically when idle so compute stays fast and inexpensive',
    ],
    pipeline: ['iPhone / Android / Web / Desktop', 'Encrypted Cloud Gateway', 'Outbound Tunnel (0 open ports)', 'Laptop ↔ Cloud Companion'],
  },
  {
    id: 'always-on',
    num: '03',
    title: 'Always-On Cloud',
    tag: '24/7 Autonomous Operations',
    icon: Cloud,
    bestFor: '6:45 AM morning briefings, overnight PR reviews, customer ticket triage, and webhook automations.',
    whereBotRuns: 'Headless inside a Fly Machine, private VPS, or your organization’s Google Cloud cluster.',
    whereToolsRun: 'Managed companion workspace + 20 built-in integrations + managed HuGo Inference.',
    bullets: [
      'Morning pipelines, email triggers, and website watchers run reliably whether you own a laptop or not',
      'Start immediately with keyless HuGo Cloud models and per-bot monthly budget guardrails',
      'Zero inbound ports required — every companion dials out over cryptographically verified tunnels',
    ],
    pipeline: ['Schedule / Webhook / Mobile', 'Cloud Routine Scheduler', 'Always-On Companion Bot', 'Apps, Browsers & AI Models'],
  },
  {
    id: 'offline-sync',
    num: '04',
    title: 'Offline & Seamless Sync',
    tag: 'Travel-Proof Continuity',
    icon: WifiOff,
    bestFor: 'Working on flights, patchy hotel Wi-Fi, or switching seamlessly between home and office.',
    whereBotRuns: 'Continues running locally without interruption even when internet drops completely.',
    whereToolsRun: 'Local workspace, cached skills, and local AI weights until connectivity returns.',
    bullets: [
      'Browse conversation history and queue new instructions from your phone even while your laptop is offline',
      'Pending actions and edits apply in exact order the second your machine reconnects',
      'Smart conflict notices ensure human edits never get silently clobbered',
    ],
    pipeline: ['Detached Local Machine', 'Local Queue & Cache', 'Automatic Reconnect', 'Ordered Cloud Sync'],
  },
]

const FUNCTIONAL_CAPABILITY_MAP = [
  {
    area: 'Conversations & Teams',
    items: [
      'Named Bot Roster with live presence',
      'Streaming chat with inline file uploads',
      'Shared multi-bot team channels & Room Lead',
      'Agent-to-agent task handoffs & delegation tree',
      'Editable bot memory with instant undo',
      'Three-tier self-learning Knowledge Hub',
      'Off-context Deep Research Mode & PDF exports',
    ],
  },
  {
    area: 'Hands-Free Automation',
    items: [
      'Show-Once Browser Teach recorder',
      'Multi-file portable skills (Markdown + replay)',
      'Sandboxed Python & Bash script execution',
      'Automatic skill proposals from repeated work',
      'Pinned GitHub skill imports with rollback',
      '12+ step Morning Briefing Routine Pipelines',
      'Cron, webhook, file, URL & inbound email triggers',
    ],
  },
  {
    area: 'Computers & Smart Browsing',
    items: [
      'Dedicated Linux companion per bot (Docker, Fly, E2B)',
      'Persistent isolated Chrome login profile per bot',
      'Live Computer screen stream & human takeover',
      'Remote interactive terminal, file browser & processes',
      '3-Tier Browser routing (fast, local, cloud stealth)',
      'VPN-safe domain rules that never leak local sites',
      'Smart local cache caps & cloud storage tiering',
    ],
  },
  {
    area: 'Safety, Vault & Approvals',
    items: [
      'Plain-English inline Approval & Question Cards',
      'Central Approvals Inbox + 1-tap mobile push',
      'Custom deterministic safety rules (payments, sends, deletes)',
      'Prompt-injection defense across pages, tools & email',
      'Encrypted Password & Login Vault (hidden from AI)',
      '4-Layer MFA & 2FA broker with 1-tap Quick-Entry',
      'Tamper-evident Activity & Audit export',
    ],
  },
  {
    area: 'AI Models & Cost Control',
    items: [
      'In-chat switcher: Cloud Auto, Profile, or Manual',
      'Plain-English natural-language routing profiles',
      'Managed HuGo Cloud + Grok, Claude, OpenAI, Gemini',
      '100% local Ollama, vLLM, MLX & OpenRouter',
      'Per-run token & cost receipts (cached vs. uncached)',
      'Clear separation of Cloud spend vs. BYOK ($0 fee)',
      'Monthly account & per-bot budget alerts and caps',
    ],
  },
  {
    area: 'Apps, Devices & Org Admin',
    items: [
      'Native macOS, Windows, Linux, iOS & Android apps',
      'Zero-install Web Portal at hugoai.smldev.net',
      'Optional "Work In My Tab" Browser Extension',
      'QR code device pairing & instant device revoke',
      'Enterprise OIDC SSO, SCIM provisioning & roles',
      'Organization Auto Lockdown & curated allowlists',
      'Private signed plugin registry & fleet status',
    ],
  },
]

const ATTENTION_STATES = [
  { label: 'Idle & Connected', color: '#00DFC4', desc: 'All devices and companions healthy. Zero pending actions.' },
  { label: 'Working Autonomously', color: '#00C85E', desc: 'A teammate is actively running a morning brief or research job.' },
  { label: 'Needs Your Approval', color: '#F59E0B', desc: 'Paused before a send, publish, or payment — tap once to confirm.' },
  { label: 'Sign-In / 2FA Handoff', color: '#2366EE', desc: 'Companion browser is ready for your 1-tap verification or takeover.' },
]

export function OverviewPage() {
  const [selectedMode, setSelectedMode] = useState(OPERATING_MODES[1].id)
  const [attentionIdx, setAttentionIdx] = useState(1)

  const activeMode = OPERATING_MODES.find((m) => m.id === selectedMode) || OPERATING_MODES[1]
  const activeAttention = ATTENTION_STATES[attentionIdx]

  return (
    <div>
      <PageHero
        indexLabel="Overview · Architecture & Everyday Control"
        title="One Platform."
        italicAccent="Every Way You Work."
        description="Run HuGo strictly on your own laptop for total privacy, pair it with always-on cloud companions so work never pauses when you close the lid, and control every teammate effortlessly from desktop, iPhone, Android, or the web."
        metrics={[
          { value: '4 Modes', label: 'Local to Always-On' },
          { value: '5 OS + Web', label: 'Native Everywhere' },
          { value: '< 60s', label: 'Close-Lid Failover' },
          { value: '0 Ports', label: 'Zero Firewall Setup' },
        ]}
      />

      {/* BONE-WHITE CHAPTER: OPERATING MODES */}
      <section className="surface-paper border-b border-black/15 py-20 sm:py-26">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
              Flexible Operating Modes
            </div>
            <h2 className="mt-3 text-4xl font-bold leading-none text-[#0A0A0D] sm:text-5xl">
              Choose where your bots{' '}
              <span className="font-serif-editorial italic font-normal text-[#008F42]">live and run.</span>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px border border-black/15 bg-black/15 sm:grid-cols-2 lg:grid-cols-4">
            {OPERATING_MODES.map((m) => {
              const Icon = m.icon
              const active = m.id === selectedMode
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMode(m.id)}
                  className={`p-6 text-left transition ${
                    active ? 'bg-[#0A0A0D] text-[#F4F4EF]' : 'bg-[#F4F4EF] text-[#0A0A0D] hover:bg-[#EAEAE3]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-xs font-bold ${active ? 'text-[#00C85E]' : 'text-neutral-500'}`}>
                      {m.num}
                    </span>
                    <Icon className={`h-5 w-5 ${active ? 'text-[#00C85E]' : 'text-neutral-600'}`} />
                  </div>
                  <div className="mt-4 font-display text-xl font-bold">{m.title}</div>
                  <div className={`mt-1 font-mono text-[11px] ${active ? 'text-neutral-400' : 'text-neutral-600'}`}>
                    {m.tag}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Active Mode Detail Spread */}
          <div className="mt-8 grid grid-cols-1 gap-px border border-black/15 bg-black/15 lg:grid-cols-12">
            <div className="bg-white p-7 sm:p-10 lg:col-span-7">
              <div className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#008F42]">
                {activeMode.tag}
              </div>
              <h3 className="mt-3 font-display text-3xl font-bold text-[#0A0A0D]">{activeMode.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                <strong className="text-[#0A0A0D]">Best for: </strong>
                {activeMode.bestFor}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 border-y border-black/12 py-5 sm:grid-cols-2">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">Where the brain runs</div>
                  <div className="mt-1.5 text-xs leading-relaxed text-neutral-800">{activeMode.whereBotRuns}</div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">Where tools &amp; browsers run</div>
                  <div className="mt-1.5 text-xs leading-relaxed text-neutral-800">{activeMode.whereToolsRun}</div>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5 text-sm text-neutral-800">
                {activeMode.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#008F42]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between bg-[#0A0A0D] p-7 text-[#F4F4EF] sm:p-10 lg:col-span-5">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00C85E]">
                  Live Data &amp; Control Flow
                </div>
                <div className="mt-6 space-y-3">
                  {activeMode.pipeline.map((step, i) => (
                    <div key={step}>
                      <div className="flex items-center justify-between border border-white/15 bg-[#12141B] px-4 py-3.5 font-mono text-xs">
                        <span className="text-white">{step}</span>
                        <span className="text-[#00C85E]">0{i + 1}</span>
                      </div>
                      {i < activeMode.pipeline.length - 1 && (
                        <div className="ml-6 h-4 border-l border-dashed border-[#00C85E]/55" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-8 border-t border-white/12 pt-4 font-mono text-[11px] text-neutral-400">
                Switch modes per bot anytime — no reinstall or migration needed.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OBSIDIAN CHAPTER: EVERY DEVICE + ATTENTION RIM */}
      <section className="border-b border-white/12 bg-[#050507] py-20 sm:py-26">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-10">
          <div className="lg:col-span-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#00C85E]">
              Universal Remote &amp; Local Control
            </div>
            <h2 className="mt-4 text-4xl font-bold leading-[1.03] text-white sm:text-5xl">
              Control every teammate from{' '}
              <span className="font-serif-editorial italic font-normal text-[#00DFC4]">every device you own.</span>
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-px border border-white/15 bg-white/15 sm:grid-cols-2">
              {[
                { icon: Laptop, title: 'Desktop Apps (macOS · Windows · Linux)', desc: 'Native GPU-rendered apps that supervise your local daemon automatically — zero browser wrapper sluggishness.' },
                { icon: Smartphone, title: 'iPhone & Android Mobile Control', desc: 'Approve actions with one tap from your Lock Screen, enter MFA codes, or watch a companion screen live.' },
                { icon: Globe, title: `Web Portal (${SITE_CONFIG.appDomain})`, desc: 'Instant browser access to every bot plus team billing, SSO, safety policies, and plugin publishing.' },
                { icon: Terminal, title: 'Browser Extension & CLI', desc: 'Invite a bot into your active Chrome tab on demand, or automate everything from your terminal.' },
              ].map((card) => {
                const Icon = card.icon
                return (
                  <div key={card.title} className="bg-[#090A0E] p-6">
                    <Icon className="h-5 w-5 text-[#00C85E]" />
                    <h3 className="mt-3 font-display text-base font-bold text-white">{card.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-400">{card.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Interactive Attention Rim Hardware Module */}
          <div className="border border-white/15 bg-[#090A0E] p-8 lg:col-span-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
              Ambient Hardware Feedback · Attention Rim
            </div>
            <div className="mt-8 flex flex-col items-center text-center">
              <div
                style={{
                  borderColor: activeAttention.color,
                  boxShadow: `0 0 42px -8px ${activeAttention.color}`,
                }}
                className="flex h-32 w-32 items-center justify-center rounded-3xl border-2 bg-[#0B0D14] transition-all duration-300"
              >
                <img src="/brand/hugo-mark.svg" alt="HuGo Icon" className="h-20 w-20" />
              </div>
              <div className="mt-5 font-display text-xl font-bold text-white">{activeAttention.label}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">{activeAttention.desc}</p>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-2">
              {ATTENTION_STATES.map((st, idx) => (
                <button
                  key={st.label}
                  type="button"
                  onClick={() => setAttentionIdx(idx)}
                  className={`flex items-center gap-2 border px-3 py-2.5 text-left font-mono text-[11px] transition ${
                    attentionIdx === idx
                      ? 'border-white bg-white text-[#050507] font-bold'
                      : 'border-white/12 bg-[#050507] text-neutral-400 hover:text-white'
                  }`}
                >
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: st.color }} />
                  <span className="truncate">{st.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BONE-WHITE CHAPTER: EVERYTHING INCLUDED — GROUPED PURELY BY FUNCTIONALITY */}
      <section className="surface-paper py-20 sm:py-26">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-black/15 pb-8 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
                Complete Functional Map
              </div>
              <h2 className="mt-3 text-4xl font-bold leading-none text-[#0A0A0D] sm:text-5xl">
                Everything inside HuGo,{' '}
                <span className="font-serif-editorial italic font-normal text-[#008F42]">organized by what it does.</span>
              </h2>
            </div>
            <Link
              to="/features"
              className="btn-solid-dark inline-flex items-center gap-2 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider"
            >
              Dive Into All 6 Suites
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px border border-black/15 bg-black/15 md:grid-cols-2 lg:grid-cols-3">
            {FUNCTIONAL_CAPABILITY_MAP.map((group, idx) => (
              <div key={group.area} className="bg-[#F4F4EF] p-7">
                <div className="font-mono text-[11px] font-bold text-[#008F42]">0{idx + 1}</div>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0A0A0D]">{group.area}</h3>
                <ul className="mt-5 space-y-2.5 text-sm text-neutral-700">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0A0A0D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
