import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { usePlatformStatus } from '../context/PlatformStatusContext'

export function Footer() {
  const { data, isLive } = usePlatformStatus()

  return (
    <footer className="border-t border-white/12 bg-[#050507] text-[#F2F2EE]">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img src="/brand/hugo-lockup-dark.svg" alt="HuGo" className="h-9 w-auto" />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-neutral-400">
              Autonomous AI teammates that work inside your real apps, stay active on always-on companion computers when
              your laptop closes, and obey strict human-in-the-loop safety.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={data.links.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-dark inline-flex items-center gap-1.5 px-4 py-2 font-mono text-xs"
              >
                {SITE_CONFIG.appDomain}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <Link
                to="/health"
                className="inline-flex items-center gap-2 border border-white/10 px-3.5 py-2 font-mono text-xs text-neutral-400 transition hover:border-[#00C85E] hover:text-white"
              >
                <span className={`h-1.5 w-1.5 rounded-full ${isLive ? 'bg-[#00C85E]' : 'bg-neutral-500'}`} />
                service v{data.cloud.version}
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">Capabilities</div>
              <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
                <li><Link to="/overview" className="hover:text-white">Overview &amp; Modes</Link></li>
                <li><Link to="/features" className="hover:text-white">All Features</Link></li>
                <li><Link to="/features/agents-roster" className="hover:text-white">Teams &amp; Research</Link></li>
                <li><Link to="/features/teach-routines" className="hover:text-white">Teaching &amp; Routines</Link></li>
                <li><Link to="/features/companions-browser" className="hover:text-white">Companions &amp; Browsers</Link></li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">Intelligence &amp; Apps</div>
              <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
                <li><Link to="/features/security-governance" className="hover:text-white">Approvals &amp; Safety</Link></li>
                <li><Link to="/features/models-inference" className="hover:text-white">Smart Model Routing</Link></li>
                <li><Link to="/features/clients-storage" className="hover:text-white">Native Clients</Link></li>
                <li><Link to="/integrations/technical" className="hover:text-white">AI Models &amp; Infra</Link></li>
                <li><Link to="/integrations/digital" className="hover:text-white">20 Built-In Apps &amp; MCP</Link></li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">Start</div>
              <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
                <li><Link to="/plugins" className="hover:text-white">Plugins &amp; Skills</Link></li>
                <li><Link to="/how-to" className="hover:text-white">How-To Playbooks</Link></li>
                <li><Link to="/install" className="hover:text-white">Install &amp; Updates</Link></li>
                <li><Link to="/health" className="hover:text-white">System Status</Link></li>
                <li><Link to="/signup" className="hover:text-white">Early Access</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[11px] text-neutral-500 sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} HuGo · {SITE_CONFIG.landingDomain} (web v{SITE_CONFIG.webVersion})
          </div>
          <div>Service Portal: {SITE_CONFIG.appDomain} · Deployed on Cloudflare Pages</div>
        </div>
      </div>
    </footer>
  )
}
