import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { usePlatformStatus } from '../context/PlatformStatusContext'

interface NavbarProps {
  onOpenPalette: () => void
}

const FEATURE_NAV = [
  { num: '01', to: '/features/agents-roster', label: 'Autonomous Teams & Research', desc: 'Named teammates, shared channels, handoffs & cited Gatherer' },
  { num: '02', to: '/features/teach-routines', label: 'Show-Once Teaching & Routines', desc: 'Record a workflow once, run scripts & 12-step morning briefings' },
  { num: '03', to: '/features/companions-browser', label: 'Cloud Computers & Browsers', desc: 'Always-on companions, live takeover & smart 3-tier browsing' },
  { num: '04', to: '/features/security-governance', label: 'Approvals, Vault & Enterprise', desc: 'Fail-closed rules, prompt-injection defense, MFA & SSO' },
  { num: '05', to: '/features/models-inference', label: 'Any LLM & Smart Routing', desc: 'Plain-English model profiles, local weights & cost tracking' },
  { num: '06', to: '/features/clients-storage', label: 'Native Apps Everywhere', desc: 'macOS, Windows, Linux, iOS, Android, Web & Browser Extension' },
]

const ECOSYSTEM_NAV = [
  { num: 'A', to: '/integrations/technical', label: 'AI Models & Infrastructure', desc: 'Grok, Claude, OpenAI, Gemini, Ollama, vLLM, Docker, Fly & E2B' },
  { num: 'B', to: '/integrations/digital', label: 'Apps, Tools & MCP', desc: '20 built-in connectors, automatic discovery & browser fallback' },
  { num: 'C', to: '/plugins', label: 'Plugins & Skills Library', desc: 'Verified extensions, repeatable skills & creator CLI' },
]

export function Navbar({ onOpenPalette }: NavbarProps) {
  const [openMenu, setOpenMenu] = useState<'features' | 'ecosystem' | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const ref = useRef<HTMLElement | null>(null)
  const { data } = usePlatformStatus()

  const statusDotColor =
    data.cloud.status === 'operational'
      ? 'bg-[#00C85E]'
      : data.cloud.status === 'degraded'
        ? 'bg-amber-400'
        : data.cloud.status === 'outage'
          ? 'bg-rose-500'
          : 'bg-neutral-500'

  useEffect(() => {
    setOpenMenu(null)
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpenMenu(null)
    }
    document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [])

  return (
    <header ref={ref} className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#050507]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Brand */}
        <div className="flex items-center gap-5">
          <Link to="/" className="flex items-center gap-2.5 focus:outline-none">
            <img src="/brand/hugo-lockup-dark.svg" alt="HuGo" className="h-8 w-auto" />
          </Link>
          <span className="hidden h-4 w-px bg-white/15 md:block" />
          <span className="hidden font-mono text-[11px] uppercase tracking-widest text-neutral-500 xl:block">
            {SITE_CONFIG.landingDomain}
          </span>
        </div>

        {/* Center Architectural Navigation */}
        <nav className="hidden items-center gap-4 xl:gap-6 lg:flex" aria-label="Main navigation">
          <NavLink
            to="/overview"
            className={({ isActive }) =>
              `whitespace-nowrap text-xs font-medium uppercase tracking-[0.12em] transition ${
                isActive ? 'text-[#00C85E]' : 'text-neutral-300 hover:text-white'
              }`
            }
          >
            Overview
          </NavLink>

          <button
            type="button"
            onClick={() => setOpenMenu(openMenu === 'features' ? null : 'features')}
            className={`inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium uppercase tracking-[0.12em] transition ${
              location.pathname.startsWith('/features') || openMenu === 'features'
                ? 'text-[#00C85E]'
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            Features
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openMenu === 'features' ? 'rotate-180' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => setOpenMenu(openMenu === 'ecosystem' ? null : 'ecosystem')}
            className={`inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium uppercase tracking-[0.12em] transition ${
              location.pathname.startsWith('/integrations') ||
              location.pathname.startsWith('/plugins') ||
              openMenu === 'ecosystem'
                ? 'text-[#00C85E]'
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            Integrations
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openMenu === 'ecosystem' ? 'rotate-180' : ''}`} />
          </button>

          <NavLink
            to="/how-to"
            className={({ isActive }) =>
              `whitespace-nowrap text-xs font-medium uppercase tracking-[0.12em] transition ${
                isActive ? 'text-[#00C85E]' : 'text-neutral-400 hover:text-white'
              }`
            }
          >
            How To
          </NavLink>

          <NavLink
            to="/health"
            className={({ isActive }) =>
              `inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium uppercase tracking-[0.12em] transition ${
                isActive ? 'text-[#00C85E]' : 'text-neutral-400 hover:text-white'
              }`
            }
          >
            <span className={`h-1.5 w-1.5 rounded-full ${statusDotColor}`} />
            Status
          </NavLink>
        </nav>

        {/* Right Controls — Installs & Portal front-and-center in top bar */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden items-center gap-2 whitespace-nowrap border border-white/15 px-3 py-1.5 font-mono text-[11px] text-neutral-400 transition hover:border-white/40 hover:text-white xl:inline-flex"
            aria-label="Open quick jump search"
          >
            <Search className="h-3.5 w-3.5" />
            <span>⌘K</span>
          </button>

          <NavLink
            to="/install"
            className={({ isActive }) =>
              `hidden items-center gap-1.5 whitespace-nowrap border px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider transition sm:inline-flex ${
                isActive
                  ? 'border-[#00C85E] bg-[#00C85E]/15 text-[#00C85E]'
                  : 'border-white/25 text-white hover:border-[#00C85E] hover:text-[#00C85E]'
              }`
            }
          >
            Installs
            <span className="font-mono text-[9px] text-[#00C85E]">v{data.cloud.baseVersion}</span>
          </NavLink>

          <a
            href={data.links.loginUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-solid-light inline-flex items-center gap-1 whitespace-nowrap px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider"
          >
            Portal
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex border border-white/15 p-2 text-neutral-200 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Full-Width Architectural Mega Drawer (Desktop) */}
      {openMenu && (
        <div className="hidden border-t border-white/10 bg-[#07080B] lg:block">
          <div className="mx-auto max-w-[1440px] px-10 py-8">
            {openMenu === 'features' ? (
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                    Capability Suites — Grouped by Workflow
                  </span>
                  <Link
                    to="/features"
                    className="font-mono text-[11px] uppercase tracking-wider text-[#00C85E] hover:underline"
                  >
                    View All Capabilities →
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-px bg-white/10">
                  {FEATURE_NAV.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="group bg-[#07080B] p-5 transition hover:bg-[#11131A]"
                    >
                      <div className="font-mono text-[11px] text-[#00C85E]">{item.num}</div>
                      <div className="mt-2 font-display text-base font-bold text-white group-hover:text-[#00DFC4]">
                        {item.label}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-neutral-400">{item.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-px bg-white/10">
                {ECOSYSTEM_NAV.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="group bg-[#07080B] p-6 transition hover:bg-[#11131A]"
                  >
                    <div className="font-mono text-[11px] text-[#00C85E]">INDEX {item.num}</div>
                    <div className="mt-2 font-display text-lg font-bold text-white group-hover:text-[#00DFC4]">
                      {item.label}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">{item.desc}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#050507] px-4 py-6 lg:hidden">
          <div className="divide-y divide-white/10">
            {[
              { to: '/install', label: 'Install & Updates (macOS · Win · Linux · iOS · Android)' },
              { to: '/overview', label: 'Overview & Operating Modes' },
              { to: '/features', label: 'All Capabilities (6 Suites)' },
              { to: '/integrations/technical', label: 'AI Models & Infrastructure' },
              { to: '/integrations/digital', label: 'Apps, Tools & MCP' },
              { to: '/plugins', label: 'Plugins & Skills Library' },
              { to: '/how-to', label: 'How-To Playbooks' },
              { to: '/health', label: 'System Status' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="block py-3 font-display text-base font-semibold text-neutral-200 hover:text-[#00C85E]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <a
              href={SITE_CONFIG.loginUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-dark py-3 text-center font-mono text-xs uppercase tracking-wider"
            >
              Sign In ↗
            </a>
            <Link
              to="/signup"
              className="btn-solid-light py-3 text-center font-mono text-xs font-semibold uppercase tracking-wider"
            >
              Get HuGo
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
