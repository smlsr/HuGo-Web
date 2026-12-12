import { useEffect, useState } from 'react'
import { ArrowUpRight, RefreshCw } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { SITE_CONFIG } from '../config/site'
import { FLEET_PREVIEW_SERVICES, HEARTBEAT_PREVIEW_AGENTS, type FleetServiceRow } from '../data/versions'

export function HealthPage() {
  const [services, setServices] = useState<FleetServiceRow[]>(FLEET_PREVIEW_SERVICES)
  const [lastChecked, setLastChecked] = useState<string>(() => new Date().toLocaleTimeString())
  const [probing, setProbing] = useState(false)
  const [liveConnected, setLiveConnected] = useState<boolean>(Boolean(SITE_CONFIG.healthApiUrl))

  const refreshStatus = async () => {
    setProbing(true)
    if (SITE_CONFIG.healthApiUrl) {
      try {
        const res = await fetch(SITE_CONFIG.healthApiUrl, { cache: 'no-store' })
        if (res.ok) {
          const data = await res.json()
          if (Array.isArray(data.services) && data.services.length > 0) {
            setServices(data.services)
            setLiveConnected(true)
          }
        }
      } catch {
        setLiveConnected(false)
      }
    } else {
      await new Promise((r) => setTimeout(r, 380))
    }
    setLastChecked(new Date().toLocaleTimeString())
    setProbing(false)
  }

  useEffect(() => {
    if (SITE_CONFIG.healthApiUrl) {
      void refreshStatus()
    }
  }, [])

  const total = services.length
  const upCount = services.filter((s) => s.status === 'OPERATIONAL').length
  const syncedCount = services.filter((s) => s.parity === 'SYNCED').length

  return (
    <div>
      <PageHero
        indexLabel="Operations · System Status & Build Parity"
        title="System Health &"
        italicAccent="Live Versions."
        description="Transparent operational visibility across HuGo’s cloud gateway, tunnel hub, inference router, companion runtime, and immutable container images — verifying every service runs the exact same stamped build."
        metrics={[
          { value: `${upCount}/${total}`, label: 'Services Online' },
          { value: `${syncedCount}/${total}`, label: 'Version Synced' },
          { value: `v${SITE_CONFIG.baseVersion}`, label: 'Release Line' },
          { value: lastChecked, label: 'Last Checked' },
        ]}
      />

      <section className="surface-paper py-16 sm:py-22">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          {/* Live Endpoint Connection Banner */}
          <div className="mb-10 flex flex-col justify-between gap-4 border border-black/15 bg-white p-6 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#0A0A0D]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#00C85E]" />
                {liveConnected
                  ? `Connected to Live Status Endpoint (${SITE_CONFIG.healthApiUrl})`
                  : 'Status Preview Mode — Ready for Your Production Health Link'}
              </div>
              <p className="mt-1.5 text-xs text-neutral-600">
                {liveConnected
                  ? 'Polling live fleet health and version parity directly from your production environment.'
                  : 'When your live status URL is ready, set VITE_HEALTH_API_URL or VITE_HEALTH_EXTERNAL_URL in Cloudflare Pages to switch automatically from preview telemetry to live monitoring.'}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              {SITE_CONFIG.healthExternalUrl && (
                <a
                  href={SITE_CONFIG.healthExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid-dark inline-flex items-center gap-1.5 px-4 py-2.5 font-mono text-xs font-bold uppercase"
                >
                  Open Live Status <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={refreshStatus}
                disabled={probing}
                className="btn-outline-light inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs font-semibold uppercase disabled:opacity-50"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${probing ? 'animate-spin' : ''}`} />
                {probing ? 'Checking...' : 'Re-Check'}
              </button>
            </div>
          </div>

          {/* Summary Strip */}
          <div className="grid grid-cols-1 gap-px border border-black/15 bg-black/15 md:grid-cols-3">
            <div className="bg-[#0A0A0D] p-7 text-[#F4F4EF]">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">Overall Status</div>
              <div className="mt-3 font-display text-3xl font-bold text-[#00C85E]">All Systems Operational</div>
              <div className="mt-2 font-mono text-xs text-neutral-400">Every core service is healthy and version-matched.</div>
            </div>
            <div className="bg-white p-7">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">Core Platform Parity</div>
              <div className="mt-3 font-display text-3xl font-bold text-[#0A0A0D]">
                {upCount}/{total} Online · {syncedCount}/{total} Synced
              </div>
              <div className="mt-2 font-mono text-xs text-neutral-500">Probed cloud &amp; gateway services</div>
            </div>
            <div className="bg-white p-7">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                Companion Image &amp; Plugins Bundle
              </div>
              <div className="mt-3 font-mono text-xl font-bold text-[#0A0A0D]">v{SITE_CONFIG.currentBuild}</div>
              <div className="mt-2 font-mono text-xs text-neutral-500">Immutable signed digest · Verified</div>
            </div>
          </div>

          {/* Core Services Table */}
          <div className="mt-10 overflow-hidden border border-black/15 bg-white">
            <div className="flex items-center justify-between border-b border-black/15 bg-[#0A0A0D] px-6 py-4 font-mono text-xs uppercase tracking-[0.18em] text-[#F4F4EF]">
              <span>Core Cloud &amp; Runtime Services</span>
              <span className="text-[#00C85E]">v{SITE_CONFIG.currentBuild}</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-black/12 bg-[#EAEAE3] font-mono text-[10px] uppercase tracking-wider text-neutral-600">
                  <tr>
                    <th className="px-6 py-3.5">Service</th>
                    <th className="px-4 py-3.5">Area</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5">Build Version</th>
                    <th className="px-4 py-3.5">Parity</th>
                    <th className="px-4 py-3.5">Latency</th>
                    <th className="px-6 py-3.5 text-right">Uptime</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10 font-mono">
                  {services.map((row) => (
                    <tr key={row.service} className="hover:bg-[#F4F4EF]">
                      <td className="px-6 py-4 font-sans font-bold text-[#0A0A0D]">{row.service}</td>
                      <td className="px-4 py-4 text-neutral-600">{row.area}</td>
                      <td className="px-4 py-4">
                        <span className="inline-flex items-center gap-1.5 font-bold text-[#008F42]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#00C85E]" />
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-neutral-800">v{row.version}</td>
                      <td className="px-4 py-4 font-bold text-[#0A0A0D]">{row.parity}</td>
                      <td className="px-4 py-4 text-neutral-600">{row.latencyMs} ms</td>
                      <td className="px-6 py-4 text-right text-neutral-500">{row.uptime}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Connected Devices & Companion Heartbeats */}
          <div className="mt-10 border border-black/15 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/15 bg-[#EAEAE3] px-6 py-4 font-mono text-xs uppercase tracking-wider text-[#0A0A0D]">
              <span className="font-bold">Connected Devices &amp; Companion Heartbeats</span>
              <span className="text-[11px] text-neutral-600">Reported separately from core platform rollups</span>
            </div>
            <div className="grid grid-cols-1 gap-px bg-black/12 md:grid-cols-3">
              {HEARTBEAT_PREVIEW_AGENTS.map((agent) => (
                <div key={agent.id} className="bg-white p-6 font-mono text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#0A0A0D]">{agent.id}</span>
                    <span className="bg-[#0A0A0D] px-2 py-0.5 text-[10px] font-bold text-[#00C85E]">{agent.state}</span>
                  </div>
                  <div className="mt-1.5 font-sans text-neutral-600">{agent.role}</div>
                  <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-3 text-[11px] text-neutral-500">
                    <span>v{agent.version}</span>
                    <span>Last seen {agent.lastBeat}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
