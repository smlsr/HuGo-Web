import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Check,
  Download,
  Laptop,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Terminal,
} from 'lucide-react'
import { CodeBlock } from '../components/CodeBlock'
import { SITE_CONFIG } from '../config/site'
import { CHANGELOG_FEED, PLATFORM_DOWNLOADS, RELEASE_MILESTONES, type PlatformId } from '../data/versions'

type InstallTab = 'local' | 'gcp' | 'companion' | 'doctor'

function detectVisitorPlatform(): PlatformId {
  if (typeof navigator === 'undefined') return 'macos'
  const ua = navigator.userAgent.toLowerCase()
  if (/iphone|ipad|ipod/.test(ua)) return 'ios'
  if (/android/.test(ua)) return 'android'
  if (/win/.test(ua)) return 'windows'
  if (/linux/.test(ua) && !/android/.test(ua)) return 'linux'
  return 'macos'
}

export function InstallVersionsPage() {
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformId>('macos')
  const [detectedPlatform, setDetectedPlatform] = useState<PlatformId>('macos')
  const [installTab, setInstallTab] = useState<InstallTab>('local')
  const [noticePlatform, setNoticePlatform] = useState<string | null>(null)

  useEffect(() => {
    const det = detectVisitorPlatform()
    setDetectedPlatform(det)
    setSelectedPlatform(det)
  }, [])

  const activeDownload =
    PLATFORM_DOWNLOADS.find((p) => p.id === selectedPlatform) || PLATFORM_DOWNLOADS[0]

  const handleDownloadClick = (label: string, url?: string) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer')
      return
    }
    setNoticePlatform(label)
  }

  return (
    <div>
      {/* =====================================================================
          FRONT-AND-CENTER TOP DOWNLOAD & UPDATES HUB (ABOVE THE FOLD)
      ====================================================================== */}
      <section className="border-b border-white/12 bg-[#050507] pt-10 pb-14 sm:pt-14 sm:pb-18">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          {/* Compact Masthead + Live Build Banner */}
          <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#00C85E]">
                <span className="h-2 w-2 bg-[#00C85E]" />
                Install &amp; Updates · 5 Platforms + Chrome Extension
              </div>
              <h1 className="mt-4 font-display text-4xl font-bold leading-[1.0] text-white sm:text-6xl">
                Download HuGo.{' '}
                <span className="font-serif-editorial italic font-normal text-[#00DFC4]">Always Up To Date.</span>
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="border border-white/15 bg-[#0B0C10] px-4 py-2.5 font-mono text-xs">
                <span className="text-neutral-500">LATEST BUILD </span>
                <strong className="ml-1.5 text-[#00C85E]">v{SITE_CONFIG.currentBuild}</strong>
              </div>
              <a
                href="#updates-changelog"
                className="btn-outline-dark inline-flex items-center gap-1.5 px-4 py-2.5 font-mono text-xs uppercase tracking-wider"
              >
                <RefreshCw className="h-3.5 w-3.5 text-[#00C85E]" />
                Updates &amp; Release Notes
              </a>
            </div>
          </div>

          {/* 6-Platform Selector Bar (macOS/OS X, Windows, Linux, iOS TestFlight, Android, Extension) */}
          <div className="mt-8 grid grid-cols-2 gap-px border border-white/15 bg-white/15 sm:grid-cols-3 lg:grid-cols-6">
            {PLATFORM_DOWNLOADS.map((p) => {
              const active = selectedPlatform === p.id
              const isDetected = detectedPlatform === p.id
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSelectedPlatform(p.id)
                    setNoticePlatform(null)
                  }}
                  className={`p-4 text-left transition ${
                    active ? 'bg-[#F4F4EF] text-[#050507]' : 'bg-[#090A0E] text-neutral-300 hover:bg-[#12141C]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase">
                    <span className={active ? 'text-[#008F42] font-bold' : 'text-[#00C85E]'}>
                      {p.id === 'ios' ? 'TESTFLIGHT' : p.id === 'extension' ? 'CHROME' : isDetected ? 'DETECTED' : 'READY'}
                    </span>
                    <Download className="h-3.5 w-3.5 opacity-70" />
                  </div>
                  <div className="mt-2 font-display text-base font-bold">{p.shortLabel}</div>
                  <div className={`mt-0.5 truncate font-mono text-[10px] ${active ? 'text-neutral-600' : 'text-neutral-500'}`}>
                    {p.channel}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Spotlight Selected Platform Installer Deck */}
          <div className="mt-6 grid grid-cols-1 gap-px border border-white/15 bg-white/15 lg:grid-cols-12">
            {/* Primary Action & Details */}
            <div className="bg-[#F4F4EF] p-7 text-[#0A0A0D] sm:p-10 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/12 pb-4 font-mono text-[11px] uppercase">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#008F42]">
                  <ShieldCheck className="h-4 w-4" />
                  {activeDownload.signing}
                </span>
                <span className="text-neutral-600">
                  v{activeDownload.version} · {activeDownload.releasedAt}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <h2 className="font-display text-3xl font-bold text-[#0A0A0D] sm:text-4xl">
                  {activeDownload.platform}
                </h2>
                {activeDownload.id === 'ios' && (
                  <span className="bg-[#2366EE] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                    Apple TestFlight Beta
                  </span>
                )}
              </div>
              <p className="mt-1.5 font-mono text-xs text-neutral-600">
                {activeDownload.tagline} · {activeDownload.requirements}
              </p>

              {/* Direct Download / TestFlight Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleDownloadClick(activeDownload.primaryCta, activeDownload.primaryUrl)}
                  className="btn-solid-dark inline-flex items-center gap-2 px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.14em]"
                >
                  <Download className="h-4 w-4" />
                  {activeDownload.primaryCta}
                </button>

                {activeDownload.secondaryCta && (
                  <button
                    type="button"
                    onClick={() => handleDownloadClick(activeDownload.secondaryCta!, activeDownload.secondaryUrl)}
                    className="btn-outline-light inline-flex items-center gap-2 px-5 py-4 font-mono text-xs font-semibold uppercase tracking-wider"
                  >
                    {activeDownload.secondaryCta}
                  </button>
                )}

                <a
                  href={SITE_CONFIG.appUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-3 font-mono text-xs uppercase tracking-wider text-neutral-600 hover:text-black"
                >
                  Or Use Web App <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {noticePlatform && (
                <div className="mt-5 border-l-4 border-[#00C85E] bg-white p-4 text-xs leading-relaxed text-neutral-800">
                  <strong className="font-mono uppercase text-[#008F42]">{noticePlatform} Link Ready to Wire:</strong>{' '}
                  Release download URLs and your iOS TestFlight invite link can be connected in one place inside{' '}
                  <code className="font-mono font-bold">src/config/downloads.ts</code> (or via Cloudflare Pages
                  environment variables).{' '}
                  <Link to="/signup" className="font-bold underline">
                    Request direct early-access invite →
                  </Link>
                </div>
              )}

              {/* Step-by-Step Platform Install */}
              <div className="mt-7 border-t border-black/12 pt-5">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">
                  Quick Install Steps
                </div>
                <ol className="mt-3 space-y-2.5 text-sm text-neutral-800">
                  {activeDownload.installSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-[#0A0A0D] font-mono text-[10px] font-bold text-[#00C85E]">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Right Hardware Specs, CLI One-Liner & Update Mechanism */}
            <div className="flex flex-col justify-between bg-[#090A0E] p-7 text-[#F4F4EF] sm:p-10 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#00C85E]">
                  <RefreshCw className="h-3.5 w-3.5" />
                  How Updates Work on {activeDownload.shortLabel}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">{activeDownload.updateMethod}</p>

                <div className="mt-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                    Included Artifacts
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {activeDownload.artifacts.map((art) => (
                      <span
                        key={art}
                        className="border border-white/15 bg-[#050507] px-2.5 py-1 font-mono text-[11px] text-neutral-200"
                      >
                        {art}
                      </span>
                    ))}
                  </div>
                </div>

                {activeDownload.command && (
                  <div className="mt-6">
                    <CodeBlock title={`Terminal Install (${activeDownload.shortLabel})`} language="bash" code={activeDownload.command} />
                  </div>
                )}

                {activeDownload.id === 'ios' && (
                  <div className="mt-6 border border-[#2366EE]/50 bg-[#2366EE]/10 p-4 text-xs leading-relaxed text-neutral-200">
                    <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase text-[#6EA3FF]">
                      <Smartphone className="h-4 w-4" />
                      Why TestFlight Right Now?
                    </div>
                    <p className="mt-1.5 text-neutral-300">
                      During our rapid public rollout, iOS &amp; iPadOS builds ship through Apple TestFlight so you get
                      the latest Live Activities, 1-tap approval updates, and Companion Live View fixes immediately
                      ahead of general App Store release.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/12 pt-4 font-mono text-[11px] text-neutral-400">
                <span>Check parity anytime:</span>
                <Link to="/health" className="text-[#00C85E] hover:underline">
                  System Status →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ALL PLATFORMS QUICK MATRIX + UPDATES & CHANGELOG FEED
      ====================================================================== */}
      <section id="updates-changelog" className="surface-paper border-b border-black/15 py-20 sm:py-26">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Updates & Auto-Update Architecture */}
            <div className="lg:col-span-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
                Updates &amp; Version Stamping
              </div>
              <h2 className="mt-3 font-display text-4xl font-bold leading-none text-[#0A0A0D]">
                Automatic updates,{' '}
                <span className="font-serif-editorial italic font-normal text-[#008F42]">zero drift.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-700">
                Every HuGo desktop app, local daemon, mobile client, companion VM, and cloud service carries an exact
                5-part build stamp (<code className="font-mono font-bold">v{SITE_CONFIG.currentBuild}</code>).
              </p>

              <div className="mt-6 space-y-3 border-t border-black/12 pt-6">
                {[
                  {
                    icon: Laptop,
                    title: 'Lockstep Desktop & Daemon Updates',
                    desc: 'Sparkle (macOS), WinSparkle (Windows), and GPG APT (Linux) update the app and bundled local daemon together so they never fall out of sync.',
                  },
                  {
                    icon: Smartphone,
                    title: 'Mobile Beta & Store Channels',
                    desc: 'iOS updates push automatically through Apple TestFlight; Android updates through Google Play testing or in-app signed APK notices.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Security Update Gate',
                    desc: 'If a critical security patch ships, outdated clients display a clear one-click Update Required screen with release notes.',
                  },
                  {
                    icon: Terminal,
                    title: 'CLI Version Check',
                    desc: 'Run `hugo version --cloud https://hugoai.smldev.net` anytime to verify your local daemon matches the live cloud version.',
                  },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.title} className="flex items-start gap-3 border border-black/12 bg-white p-4">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#008F42]" />
                      <div>
                        <div className="font-display text-sm font-bold text-[#0A0A0D]">{item.title}</div>
                        <p className="mt-1 text-xs leading-relaxed text-neutral-600">{item.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Right: Recent Updates & Changelog Feed */}
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
                Release Changelog
              </div>
              <h3 className="mt-3 font-display text-3xl font-bold text-[#0A0A0D]">What’s New in HuGo</h3>

              <div className="mt-6 space-y-6">
                {CHANGELOG_FEED.map((entry) => (
                  <div key={entry.version} className="border border-black/15 bg-white p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-4 font-mono text-xs">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                            entry.channel === 'Current'
                              ? 'bg-[#0A0A0D] text-[#00C85E]'
                              : 'border border-black/20 text-neutral-600'
                          }`}
                        >
                          {entry.channel}
                        </span>
                        <strong className="text-[#0A0A0D]">v{entry.version}</strong>
                      </div>
                      <span className="text-neutral-500">{entry.date}</span>
                    </div>
                    <h4 className="mt-4 font-display text-xl font-bold text-[#0A0A0D]">{entry.title}</h4>
                    <ul className="mt-4 space-y-2 text-sm text-neutral-700">
                      {entry.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#008F42]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SELF-HOSTED, LOCAL STACK & CLOUD TURNKEY SETUP
      ====================================================================== */}
      <section className="border-b border-white/12 bg-[#050507] py-20 sm:py-26">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#00C85E]">
                Developers &amp; Self-Hosting
              </div>
              <h2 className="mt-3 text-4xl font-bold leading-none text-white sm:text-5xl">
                Run the full stack{' '}
                <span className="font-serif-editorial italic font-normal text-[#00DFC4]">yourself.</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'local' as const, label: 'Local Dev Stack' },
                { id: 'gcp' as const, label: 'Google Cloud Turnkey' },
                { id: 'companion' as const, label: 'Companions & CLI' },
                { id: 'doctor' as const, label: 'Diagnostics & Parity' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setInstallTab(t.id)}
                  className={`px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition ${
                    installTab === t.id
                      ? 'bg-[#F4F4EF] text-[#050507]'
                      : 'border border-white/15 text-neutral-400 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            {installTab === 'local' && (
              <CodeBlock
                title="Local Full Stack — Zero Manual Configuration"
                language="bash"
                code={`# 1. Clone the repository
git clone https://github.com/${SITE_CONFIG.repoSlug}.git && cd HuGo

# 2. Boot Postgres, Redis, Cloud Gateway, Local Daemon, Web App & Docker Companion
make up && make seed && make ready

# 3. Verify every prerequisite and live service health
make doctor`}
              />
            )}

            {installTab === 'gcp' && (
              <CodeBlock
                title="Self-Hosted Google Cloud — One Bootstrap, Zero Console Clicks"
                language="bash"
                code={`# Step 1: One-time idempotent GCP bootstrap (impersonation & Workload Identity — zero static keys)
install/gcp/bootstrap.sh --project <PROJECT_ID> --region us-central1 --repo ${SITE_CONFIG.repoSlug}

# Step 2: Initialize Terraform state backend
make cloud-init PROJECT=<PROJECT_ID> REGION=us-central1 ENV=prod

# Step 3: Provision GKE Autopilot, Cloud SQL, Redis, KMS, Vertex AI, Bifrost & Helm release
make cloud-up ENV=prod

# Deploy or roll back by immutable release digest anytime
make deploy ENV=prod REL=latest
make rollback ENV=prod`}
              />
            )}

            {installTab === 'companion' && (
              <CodeBlock
                title="Pair Your Laptop & Attach an Always-On Companion"
                language="bash"
                code={`# Install the local daemon as a background login service
hugo service install

# Sign in and link this workstation to hugoai.smldev.net
hugo login --cloud ${SITE_CONFIG.appUrl}
hugo link --device-name "primary-workstation"

# Spin up an always-on Fly Machine companion and enable automatic failover
hugo companions create --name atlas-box --provider fly --region iad --size standard-2x
hugo bots placement set atlas --mode host_with_failover --companion atlas-box`}
              />
            )}

            {installTab === 'doctor' && (
              <CodeBlock
                title="Diagnostics & Version Parity Checks"
                language="bash"
                code={`# Check local prerequisites and live readiness (secrets redacted automatically)
make doctor ENV=local

# Compare local CLI, daemon, and cloud 5-part build versions
hugo version --cloud ${SITE_CONFIG.appUrl}

# Run full verification suite
make verify`}
              />
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          RELEASE ROADMAP
      ====================================================================== */}
      <section className="surface-paper py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
              Platform Milestones
            </div>
            <h2 className="mt-3 text-4xl font-bold leading-none text-[#0A0A0D] sm:text-5xl">
              What’s shipped &amp;{' '}
              <span className="font-serif-editorial italic font-normal text-[#008F42]">verified.</span>
            </h2>
          </div>

          <div className="mt-10 divide-y divide-black/15 border-y border-black/15">
            {RELEASE_MILESTONES.map((rel) => (
              <div key={rel.id} className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="bg-[#0A0A0D] px-2 py-0.5 font-bold text-[#00C85E]">{rel.id}</span>
                    <span className="font-bold uppercase text-[#008F42]">{rel.status}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#0A0A0D]">{rel.title}</h3>
                </div>
                <div className="text-sm leading-relaxed text-neutral-700 lg:col-span-4">{rel.summary}</div>
                <ul className="space-y-2 text-xs font-medium text-[#0A0A0D] lg:col-span-4">
                  {rel.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#008F42]" />
                      <span>{h}</span>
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
