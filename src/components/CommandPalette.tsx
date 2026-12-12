import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'

interface PaletteItem {
  id: string
  title: string
  subtitle: string
  category: string
  to?: string
  href?: string
}

const PALETTE_ITEMS: PaletteItem[] = [
  { id: 'home', title: 'Home', subtitle: '3D spatial canvas, live workspace preview & platform tour', category: 'Main', to: '/' },
  { id: 'overview', title: 'Overview & Operating Modes', subtitle: 'Local-only, Local + Companion, Always-On & multi-device control', category: 'Main', to: '/overview' },
  { id: 'features', title: 'All Capabilities', subtitle: 'Six functional capability suites', category: 'Capabilities', to: '/features' },
  { id: 'f-agents', title: 'Autonomous Teams & Deep Research', subtitle: 'Named teammates, shared channels, handoffs & cited Gatherer', category: 'Capabilities', to: '/features/agents-roster' },
  { id: 'f-teach', title: 'Show-Once Teaching & Routines', subtitle: 'Browser demonstration recording, scripts & morning briefings', category: 'Capabilities', to: '/features/teach-routines' },
  { id: 'f-comp', title: 'Cloud Computers & Smart Browsing', subtitle: 'Always-on companions, live takeover & 3-tier browser routing', category: 'Capabilities', to: '/features/companions-browser' },
  { id: 'f-sec', title: 'Approvals, Vault & Enterprise Safety', subtitle: 'Fail-closed rules, taint defense, 4-layer MFA & SSO', category: 'Capabilities', to: '/features/security-governance' },
  { id: 'f-mod', title: 'Any LLM & Smart Model Routing', subtitle: 'Plain-English routing profiles, Auto Lockdown & cost tracking', category: 'Capabilities', to: '/features/models-inference' },
  { id: 'f-cli', title: 'Native Apps Everywhere', subtitle: 'macOS, Windows, Linux, iOS, Android, Web & Browser Extension', category: 'Capabilities', to: '/features/clients-storage' },
  { id: 'tech-int', title: 'AI Models & Infrastructure', subtitle: 'Grok, Claude, OpenAI, Gemini, Ollama, vLLM, Docker, Fly & E2B', category: 'Integrations', to: '/integrations/technical' },
  { id: 'dig-int', title: '20 Built-In Apps & MCP Discovery', subtitle: 'Mail, Slack, Teams, GitHub, Jira, Stripe, automatic discovery & browser fallback', category: 'Integrations', to: '/integrations/digital' },
  { id: 'plugins', title: 'Plugins & Skills Library', subtitle: 'Verified extensions, repeatable skills & creator CLI', category: 'Ecosystem', to: '/plugins' },
  { id: 'howto', title: 'How-To Playbooks', subtitle: 'Step-by-step guides for teaching, routines, routing & failover', category: 'Guides', to: '/how-to' },
  { id: 'install', title: 'Install & Current Versions', subtitle: 'Desktop, mobile, extension, local stack & cloud turnkey installs', category: 'Install', to: '/install' },
  { id: 'health', title: 'System Status & Versions', subtitle: 'Live fleet health and version parity', category: 'Operations', to: '/health' },
  { id: 'signup', title: 'Sign Up & Early Access', subtitle: 'Choose a track and request access', category: 'Account', to: '/signup' },
  { id: 'login', title: `Open ${SITE_CONFIG.appDomain}`, subtitle: 'Launch the live HuGo app and sign in', category: 'Account', href: SITE_CONFIG.loginUrl },
]

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const navigate = useNavigate()

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return PALETTE_ITEMS
    return PALETTE_ITEMS.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.subtitle.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q),
    )
  }, [query])

  useEffect(() => {
    setSelected(0)
  }, [query, open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelected((s) => (filtered.length ? (s + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelected((s) => (filtered.length ? (s - 1 + filtered.length) % filtered.length : 0))
      } else if (e.key === 'Enter' && filtered[selected]) {
        e.preventDefault()
        const item = filtered[selected]
        if (item.href) window.open(item.href, '_blank', 'noopener,noreferrer')
        else if (item.to) navigate(item.to)
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, filtered, selected, navigate, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl border border-white/20 bg-[#090A0E] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/12 px-4 py-3.5">
          <Search className="h-4 w-4 text-[#00C85E]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to capabilities, AI models, integrations, plugins, install..."
            className="w-full bg-transparent text-sm text-white placeholder-neutral-500 focus:outline-none"
          />
          <button type="button" onClick={onClose} className="p-1 text-neutral-400 hover:text-white" aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[58vh] divide-y divide-white/5 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="px-5 py-10 text-center text-sm text-neutral-500">No matches for "{query}".</div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setSelected(idx)}
                onClick={() => {
                  if (item.href) window.open(item.href, '_blank', 'noopener,noreferrer')
                  else if (item.to) navigate(item.to)
                  onClose()
                }}
                className={`flex w-full items-center justify-between px-5 py-3.5 text-left transition ${
                  idx === selected ? 'bg-[#F4F4EF] text-[#050507]' : 'text-neutral-200 hover:bg-white/5'
                }`}
              >
                <div>
                  <div className="flex items-center gap-1.5 text-sm font-semibold">
                    {item.title}
                    {item.href && <ArrowUpRight className="h-3.5 w-3.5" />}
                  </div>
                  <div className={`text-xs ${idx === selected ? 'text-neutral-600' : 'text-neutral-500'}`}>
                    {item.subtitle}
                  </div>
                </div>
                <span
                  className={`font-mono text-[10px] uppercase tracking-wider ${
                    idx === selected ? 'text-neutral-700' : 'text-neutral-500'
                  }`}
                >
                  {item.category}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
