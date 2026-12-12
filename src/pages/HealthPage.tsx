import { ArrowUpRight, RefreshCw } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { SITE_CONFIG } from '../config/site'
import { formatUptimeSeconds, usePlatformStatus } from '../context/PlatformStatusContext'

export function HealthPage() {
  const { data, isLive, loading, lastChecked, errorMessage, refresh } = usePlatformStatus()
  const { cloud } = data

  const overallHeading = !isLive
    ? 'Offline Fallback (v0.0.0)'
    : cloud.status === 'operational'
      ? 'All Systems Operational'
      : cloud.status === 'degraded'
        ? 'Partial Degradation'
        : 'Service Disruption'

  const overallColor = !isLive
    ? 'text-amber-400'
    : cloud.status === 'operational'
      ? 'text-[#00C85E]'
      : cloud.status === 'degraded'
        ? 'text-amber-400'
        : 'text-rose-400'

  return (
    <div>
      <PageHero
        indexLabel="Operations · System Status & Build Parity"
        title="System Health &"
        italicAccent="Live Versions."
        description="Live operational visibility polled directly from HuGo Cloud — verifying service availability, build version parity, companion images, and connected runtime counts."
        metrics={[
          { value: `${cloud.probedSummary.up}/${cloud.probedSummary.total}`, label: 'Services Online' },
          { value: `${cloud.probedSummary.versionMatched}/${cloud.probedSummary.total}`, label: 'Version Synced' },
          { value: `v${cloud.version}`, label: 'Cloud Version' },
          { value: lastChecked, label: 'Last Checked' },
        ]}
      />

      <section className="surface-paper py-16 sm:py-22">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          {/* Live Endpoint Status Banner */}
          <div className="mb-10 flex flex-col justify-between gap-4 border border-black/15 bg-white p-6 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#0A0A0D]">
                <span className={`h-2.5 w-2.5 rounded-full ${isLive ? 'bg-[#00C85E]' : 'bg-amber-500'}`} />
                {isLive
                  ? `Connected Live to ${SITE_CONFIG.platformStatusUrl}`
                  : `Endpoint Unreachable — Backup Placeholder Active (v0.0.0)`}
              </div>
              <p className="mt-1.5 text-xs text-neutral-600">
                {isLive
                  ? `Live telemetry received at ${data.generatedAt}.`
                  : `Could not reach ${SITE_CONFIG.platformStatusUrl}${errorMessage ? ` (${errorMessage})` : ''}. Showing HUGU Service placeholder v0.0.0 until the live endpoint responds.`}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              {data.links.statusPageUrl && (
                <a
                  href={data.links.statusPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid-dark inline-flex items-center gap-1.5 px-4 py-2.5 font-mono text-xs font-bold uppercase"
                >
                  Open Status Portal <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => void refresh()}
                disabled={loading}
                className="btn-outline-light inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs font-semibold uppercase disabled:opacity-50"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                {loading ? 'Checking...' : 'Re-Check'}
              </button>
            </div>
          </div>

          {/* Summary Strip */}
          <div className="grid grid-cols-1 gap-px border border-black/15 bg-black/15 md:grid-cols-3">
            <div className="bg-[#0A0A0D] p-7 text-[#F4F4EF]">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">Overall Status</div>
              <div className={`mt-3 font-display text-3xl font-bold ${overallColor}`}>{overallHeading}</div>
              <div className="mt-2 font-mono text-xs text-neutral-400">
                {isLive
                  ? 'Every probed service reports live status and version parity.'
                  : 'Backup placeholder active — waiting for hugoai.smldev.net API.'}
              </div>
            </div>
            <div className="bg-white p-7">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">Core Platform Parity</div>
              <div className="mt-3 font-display text-3xl font-bold text-[#0A0A0D]">
                {cloud.probedSummary.up}/{cloud.probedSummary.total} Online · {cloud.probedSummary.versionMatched}/
                {cloud.probedSummary.total} Synced
              </div>
              <div className="mt-2 font-mono text-xs text-neutral-500">Probed cloud &amp; gateway services only</div>
            </div>
            <div className="bg-white p-7">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                Companion Image &amp; Plugins Bundle
              </div>
              <div className="mt-3 font-mono text-xl font-bold text-[#0A0A0D]">
                v{cloud.corpus.computerImageVersion}
              </div>
              <div className="mt-2 font-mono text-xs text-neutral-500">
                Plugins {cloud.corpus.pluginsBundleHash} · Schema {cloud.corpus.schemaVersion}
              </div>
            </div>
          </div>

          {/* Core Services Table (Shows HUGU Service placeholder v0.0.0 on fallback) */}
          <div className="mt-10 overflow-hidden border border-black/15 bg-white">
            <div className="flex items-center justify-between border-b border-black/15 bg-[#0A0A0D] px-6 py-4 font-mono text-xs uppercase tracking-[0.18em] text-[#F4F4EF]">
              <span>{isLive ? 'Core Cloud & Runtime Services' : 'Service Status (Fallback Placeholder)'}</span>
              <span className={isLive ? 'text-[#00C85E]' : 'text-amber-400'}>v{cloud.version}</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-black/12 bg-[#EAEAE3] font-mono text-[10px] uppercase tracking-wider text-neutral-600">
                  <tr>
                    <th className="px-6 py-3.5">Service</th>
                    <th className="px-4 py-3.5">Area</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5">Version</th>
                    <th className="px-4 py-3.5">Parity</th>
                    <th className="px-4 py-3.5">Latency</th>
                    <th className="px-6 py-3.5 text-right">Uptime</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10 font-mono">
                  {cloud.services.map((row) => {
                    const statusBadge =
                      row.status === 'operational'
                        ? { dot: 'bg-[#00C85E]', text: 'text-[#008F42]', label: 'OPERATIONAL' }
                        : row.status === 'degraded'
                          ? { dot: 'bg-amber-500', text: 'text-amber-700', label: 'DEGRADED' }
                          : row.status === 'placeholder'
                            ? { dot: 'bg-amber-500', text: 'text-amber-700', label: 'PLACEHOLDER' }
                            : { dot: 'bg-rose-500', text: 'text-rose-700', label: 'DOWN' }

                    return (
                      <tr key={row.id} className="hover:bg-[#F4F4EF]">
                        <td className="px-6 py-4">
                          <div className="font-sans font-bold text-[#0A0A0D]">{row.displayName}</div>
                          <div className="font-sans text-[11px] text-neutral-500">{row.role}</div>
                        </td>
                        <td className="px-4 py-4 text-neutral-600">{row.area}</td>
                        <td className="px-4 py-4">
                          <span className={`inline-flex items-center gap-1.5 font-bold ${statusBadge.text}`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${statusBadge.dot}`} />
                            {statusBadge.label}
                          </span>
                        </td>
                        <td className="px-4 py-4 font-bold text-[#0A0A0D]">v{row.version}</td>
                        <td className="px-4 py-4 uppercase text-neutral-700">{row.parity}</td>
                        <td className="px-4 py-4 text-neutral-600">
                          {typeof row.latencyMs === 'number' ? `${row.latencyMs} ms` : '—'}
                        </td>
                        <td className="px-6 py-4 text-right text-neutral-500">
                          {formatUptimeSeconds(row.uptimeSeconds, row.uptimeLabel)}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Aggregate Connected Agents Summary (Zero PII) */}
          <div className="mt-10 border border-black/15 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/15 bg-[#EAEAE3] px-6 py-4 font-mono text-xs uppercase tracking-wider text-[#0A0A0D]">
              <span className="font-bold">Connected Devices &amp; Companions (Aggregate Telemetry)</span>
              <span className="text-[11px] text-neutral-600">
                Heartbeat window: {cloud.connectedAgentsSummary.heartbeatWindowSeconds}s · Excluded from service rollups
              </span>
            </div>
            <div className="grid grid-cols-1 gap-px bg-black/12 sm:grid-cols-3">
              <div className="bg-white p-6">
                <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">Local Daemons Online</div>
                <div className="mt-2 font-display text-3xl font-bold text-[#0A0A0D]">
                  {isLive ? cloud.connectedAgentsSummary.hostsOnline : '—'}
                </div>
              </div>
              <div className="bg-white p-6">
                <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">Companion VMs Online</div>
                <div className="mt-2 font-display text-3xl font-bold text-[#0A0A0D]">
                  {isLive ? cloud.connectedAgentsSummary.companionsOnline : '—'}
                </div>
              </div>
              <div className="bg-white p-6">
                <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">Website Bundle</div>
                <div className="mt-2 font-mono text-xl font-bold text-[#0A0A0D]">v{SITE_CONFIG.webVersion}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
