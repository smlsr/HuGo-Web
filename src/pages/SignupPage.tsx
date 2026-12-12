import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, Cloud, Cpu, KeyRound } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { usePlatformStatus } from '../context/PlatformStatusContext'
import { MatrixRain } from '../components/MatrixRain'

const MODEL_OPTIONS = [
  {
    id: 'local',
    icon: Cpu,
    title: 'Run LLMs Locally',
    detail: '100% private on-device with Ollama, vLLM, LM Studio, or MLX — zero cloud upload.',
  },
  {
    id: 'byok',
    icon: KeyRound,
    title: 'BYOK for Cloud LLMs',
    detail: 'Plug in your own xAI Grok, Claude, OpenAI, or Gemini keys ($0 HuGo Cloud fee).',
  },
  {
    id: 'direct',
    icon: Cloud,
    title: 'Direct from HuGo Cloud',
    detail: 'Zero-key managed frontier models ready out of the box with transparent usage receipts.',
  },
]

const TRACKS = [
  {
    id: 'personal',
    num: '01',
    name: 'Personal · Local-First',
    badge: 'Home & Private Use',
    desc: 'Run HuGo on your own Mac, Windows, or Linux machine — with full freedom to run local LLMs, BYOK cloud keys, or Direct HuGo Cloud LLMs.',
    bullets: [
      'Local LLMs, BYOK Cloud keys & Direct HuGo Cloud',
      'Unlimited local teammates & show-once teaching',
      '20 built-in integrations + automatic MCP discovery',
      'iPhone (TestFlight), Android, Chrome Extension & Web',
    ],
  },
  {
    id: 'pro',
    num: '02',
    name: 'Pro · Always-On Companions',
    badge: 'Recommended',
    desc: 'Add cloud companions that take over when your laptop closes — mixing Local LLMs, BYOK cloud keys, and Direct HuGo Cloud LLMs per prompt.',
    bullets: [
      'Local LLMs, BYOK Cloud keys & Direct HuGo Cloud',
      '24/7 Morning Briefings & sub-60s close-lid failover',
      'Plain-English smart model routing profiles',
      'Cloud stealth browser tier & Deep Research PDFs',
    ],
  },
  {
    id: 'team',
    num: '03',
    name: 'Teams & Enterprise',
    badge: 'SSO + Governance',
    desc: 'Multi-tenant workspaces supporting Local LLMs, BYOK cloud keys, and Direct HuGo Cloud — plus optional Org Auto Lockdown, SSO, and self-hosted GCP.',
    bullets: [
      'Local LLMs, BYOK & Direct HuGo Cloud (with optional policy lock)',
      'OIDC SSO, SCIM provisioning & role permissions',
      'Private signed plugin registry & audit exports',
      '1-command GCP turnkey cloud deployment',
    ],
  },
]

export function SignupPage() {
  const { data } = usePlatformStatus()
  const [track, setTrack] = useState('pro')
  const [modelPref, setModelPref] = useState('Hybrid — Mix Local, BYOK & Direct HuGo Cloud')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [goal, setGoal] = useState('At Home & Personal Productivity')
  const [submitted, setSubmitted] = useState(false)

  const liveSignupUrl = data.links.signupUrl || SITE_CONFIG.signupExternalUrl
  const liveLoginUrl = data.links.loginUrl || SITE_CONFIG.loginUrl

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (liveSignupUrl) {
      window.open(liveSignupUrl, '_blank', 'noopener,noreferrer')
      return
    }
    setSubmitted(true)
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#050507]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* Left Bone-White Editorial Pitch, All-3-LLM Banner & Track Picker */}
        <div className="surface-paper border-b border-black/15 px-4 py-14 sm:px-8 lg:col-span-7 lg:border-b-0 lg:border-r lg:px-12 lg:py-20">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
            <span className="h-2 w-2 bg-[#00C85E]" />
            Start With HuGo
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.0] text-[#0A0A0D] sm:text-6xl">
            Put your AI teammates{' '}
            <span className="font-serif-editorial italic font-normal text-[#008F42]">to work today.</span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-700">
            Every HuGo option lets you mix <strong>Local LLMs</strong>, <strong>BYOK Cloud LLMs</strong>, and{' '}
            <strong>Direct LLMs from HuGo Cloud</strong> — switching seamlessly per bot or per prompt. Already invited?
            Sign straight into <strong className="font-mono">{SITE_CONFIG.appDomain}</strong>.
          </p>

          {/* All 3 AI Model Modes Included Across Every Track */}
          <div className="mt-8 border border-black/15 bg-white">
            <div className="border-b border-black/12 bg-[#0A0A0D] px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00C85E]">
              Included Across Every Option — Choose Your AI Models Freely
            </div>
            <div className="grid grid-cols-1 divide-y divide-black/12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {MODEL_OPTIONS.map((m) => {
                const Icon = m.icon
                return (
                  <div key={m.id} className="p-4">
                    <div className="flex items-center gap-2 font-display text-sm font-bold text-[#0A0A0D]">
                      <Icon className="h-4 w-4 shrink-0 text-[#008F42]" />
                      {m.title}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">{m.detail}</p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* 3 Track Cards */}
          <div className="mt-7 space-y-px border border-black/15 bg-black/15">
            {TRACKS.map((t) => {
              const active = track === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTrack(t.id)}
                  className={`block w-full p-6 text-left transition ${
                    active ? 'bg-[#0A0A0D] text-[#F4F4EF]' : 'bg-white text-[#0A0A0D] hover:bg-[#EAEAE3]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className={active ? 'font-bold text-[#00C85E]' : 'text-neutral-500'}>
                      {t.num} · {t.badge}
                    </span>
                    <span className={active ? 'font-bold text-white' : 'text-neutral-400'}>
                      {active ? 'SELECTED' : 'SELECT'}
                    </span>
                  </div>
                  <div className="mt-2 font-display text-xl font-bold">{t.name}</div>
                  <p className={`mt-1 text-xs leading-relaxed ${active ? 'text-neutral-300' : 'text-neutral-600'}`}>
                    {t.desc}
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-1.5 border-t border-current/10 pt-3 sm:grid-cols-2">
                    {t.bullets.map((b) => (
                      <div key={b} className="flex items-center gap-2 text-xs">
                        <Check className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-[#00C85E]' : 'text-[#008F42]'}`} />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right Obsidian Form + Subtle Matrix Strip */}
        <div className="relative flex flex-col justify-center overflow-hidden bg-[#050507] px-4 py-14 sm:px-8 lg:col-span-5 lg:px-12 lg:py-20">
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 opacity-35">
            <MatrixRain opacity={0.5} density={0.9} interactive={false} />
          </div>

          <div className="relative z-10 border border-white/15 bg-[#090A0E] p-7 sm:p-9">
            <div className="flex items-center justify-between border-b border-white/12 pb-5">
              <img src="/brand/hugo-lockup-dark.svg" alt="HuGo" className="h-7 w-auto" />
              <a
                href={liveLoginUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#00C85E] hover:underline"
              >
                Sign In <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {submitted ? (
              <div className="py-8">
                <div className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#00C85E]">
                  Access Request Received
                </div>
                <h2 className="mt-3 font-display text-3xl font-bold text-white">
                  Welcome to HuGo, {name || 'Builder'}.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                  We recorded your interest for the{' '}
                  <strong className="text-white">{TRACKS.find((t) => t.id === track)?.name}</strong> track with{' '}
                  <strong className="text-[#00DFC4]">{modelPref}</strong>.
                </p>
                <div className="mt-7 space-y-3">
                  <a
                    href={liveLoginUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-solid-light flex w-full items-center justify-center gap-2 py-3.5 font-mono text-xs font-bold uppercase tracking-wider"
                  >
                    Open {SITE_CONFIG.appDomain}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Link
                    to="/install"
                    className="btn-outline-dark flex w-full items-center justify-center py-3.5 font-mono text-xs uppercase tracking-wider"
                  >
                    Download Apps &amp; Updates
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <h2 className="font-display text-2xl font-bold text-white">Request Access</h2>
                  <p className="mt-1 font-mono text-xs text-neutral-400">
                    Track: <span className="text-[#00C85E]">{TRACKS.find((t) => t.id === track)?.name}</span>
                  </p>
                </div>

                <div>
                  <label htmlFor="s-name" className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                    Your Name
                  </label>
                  <input
                    id="s-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="mt-1.5 w-full border border-white/15 bg-[#050507] px-3.5 py-3 text-sm text-white placeholder-neutral-600 focus:border-[#00C85E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="s-email" className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                    Email Address
                  </label>
                  <input
                    id="s-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="mt-1.5 w-full border border-white/15 bg-[#050507] px-3.5 py-3 text-sm text-white placeholder-neutral-600 focus:border-[#00C85E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="s-model" className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                    How Do You Want to Run AI Models?
                  </label>
                  <select
                    id="s-model"
                    value={modelPref}
                    onChange={(e) => setModelPref(e.target.value)}
                    className="mt-1.5 w-full border border-white/15 bg-[#050507] px-3.5 py-3 text-sm text-white focus:border-[#00C85E] focus:outline-none"
                  >
                    <option>Hybrid — Mix Local, BYOK &amp; Direct HuGo Cloud</option>
                    <option>Direct LLM from HuGo Cloud (Zero API Keys)</option>
                    <option>BYOK for Cloud LLMs (Grok, Claude, OpenAI, Gemini)</option>
                    <option>Run LLMs Locally (Ollama, vLLM, MLX, LM Studio)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="s-goal" className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                    What Do You Want HuGo To Do First?
                  </label>
                  <select
                    id="s-goal"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="mt-1.5 w-full border border-white/15 bg-[#050507] px-3.5 py-3 text-sm text-white focus:border-[#00C85E] focus:outline-none"
                  >
                    <option>At Home &amp; Personal Productivity</option>
                    <option>Morning Briefings &amp; Always-On Companions</option>
                    <option>Deep Research &amp; Work Automation</option>
                    <option>Engineering Squads &amp; Self-Hosted Team</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="btn-solid-light mt-2 flex w-full items-center justify-center gap-2 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em]"
                >
                  {liveSignupUrl ? 'Continue to Sign Up' : 'Request Early Access'}
                  <ArrowRight className="h-4 w-4" />
                </button>

                <div className="border-t border-white/12 pt-4">
                  <a
                    href={liveLoginUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-dark flex w-full items-center justify-center gap-2 py-3.5 font-mono text-xs uppercase tracking-wider"
                  >
                    Sign In on {SITE_CONFIG.appDomain}
                    <ArrowUpRight className="h-4 w-4 text-[#00C85E]" />
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
