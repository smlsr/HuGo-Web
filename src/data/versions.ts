import { DOWNLOAD_LINKS } from '../config/downloads'
import { SITE_CONFIG } from '../config/site'

const V = SITE_CONFIG.baseVersion
const BUILD = SITE_CONFIG.currentBuild

export type PlatformId = 'macos' | 'windows' | 'linux' | 'ios' | 'android' | 'extension'

export interface PlatformDownload {
  id: PlatformId
  platform: string
  shortLabel: string
  channel: string
  tagline: string
  version: string
  releasedAt: string
  requirements: string
  primaryCta: string
  primaryUrl: string
  secondaryCta?: string
  secondaryUrl?: string
  artifacts: string[]
  updateMethod: string
  installSteps: string[]
  command?: string
  signing: string
}

export const PLATFORM_DOWNLOADS: PlatformDownload[] = [
  {
    id: 'macos',
    platform: 'macOS (OS X)',
    shortLabel: 'macOS / OS X',
    channel: 'Stable · Universal',
    tagline: 'Apple Silicon (M1–M4) & Intel · Includes Local Daemon',
    version: BUILD,
    releasedAt: 'Dec 12, 2026',
    requirements: 'macOS 13 Ventura or newer',
    primaryCta: 'Download .dmg (Universal)',
    primaryUrl: DOWNLOAD_LINKS.macosDmg,
    artifacts: [`HuGo-${V}-universal.dmg`, 'HuGo.app + Local Daemon', 'Sparkle Auto-Updater'],
    updateMethod: 'Automatic in-app updates via Sparkle (keeps desktop app & local daemon synced in lockstep).',
    installSteps: [
      'Download HuGo-0.1.0-universal.dmg and drag HuGo into your Applications folder.',
      'Launch HuGo — it automatically starts and supervises your local daemon with zero terminal setup.',
      'Sign in with hugoai.smldev.net or run 100% locally with Ollama / your own keys.',
    ],
    command: 'brew install --cask hugo-ai/tap/hugo',
    signing: 'Apple Developer ID & Notarized',
  },
  {
    id: 'windows',
    platform: 'Windows',
    shortLabel: 'Windows',
    channel: 'Stable · x64 & ARM64',
    tagline: 'Native GPU App · Windows 10 & 11',
    version: BUILD,
    releasedAt: 'Dec 12, 2026',
    requirements: 'Windows 10 (19041+) or Windows 11',
    primaryCta: 'Download .msix Installer',
    primaryUrl: DOWNLOAD_LINKS.windowsMsix,
    secondaryCta: 'Download .exe Setup',
    secondaryUrl: DOWNLOAD_LINKS.windowsExe,
    artifacts: [`hugo-${V}-windows-x64.msix`, `hugo-${V}-windows-x64-setup.exe`, 'WinSparkle Auto-Updater'],
    updateMethod: 'Automatic in-app updates via WinSparkle (app and local service update cleanly together).',
    installSteps: [
      'Run the signed .msix package (or classic .exe installer) to install HuGo and its local service.',
      'Owner-only named-pipe security is configured automatically during installation.',
      'Open HuGo from the Start Menu to pair with hugoai.smldev.net or stay local-only.',
    ],
    command: 'winget install HuGo.Desktop',
    signing: 'SHA-256 Authenticode Signed',
  },
  {
    id: 'linux',
    platform: 'Linux',
    shortLabel: 'Linux',
    channel: 'Stable · x64 & ARM64',
    tagline: 'Debian / Ubuntu APT Repo & Portable AppImage',
    version: BUILD,
    releasedAt: 'Dec 12, 2026',
    requirements: 'Ubuntu 22.04+, Debian 12+, Fedora, Arch (X11 & Wayland)',
    primaryCta: 'Download .deb Package',
    primaryUrl: DOWNLOAD_LINKS.linuxDeb,
    secondaryCta: 'Download .AppImage',
    secondaryUrl: DOWNLOAD_LINKS.linuxAppImage,
    artifacts: [`hugo_${V}_amd64.deb`, `HuGo-${V}-x86_64.AppImage`, 'GPG-Signed APT Repo'],
    updateMethod: 'Seamless updates through your GPG-signed APT repository (`sudo apt upgrade hugo`) or AppImage check.',
    installSteps: [
      'Add the GPG-signed HuGo APT repository or download the standalone AppImage.',
      'Installs the desktop app, bundled local daemon, systemd user unit, and bubblewrap skill sandbox.',
      'Wayland ScreenCast portal diagnostics are built right into the launcher.',
    ],
    command: 'curl -fsSL https://hugo.smldev.net/apt.gpg | sudo tee /usr/share/keyrings/hugo.gpg && sudo apt update && sudo apt install hugo',
    signing: 'GPG Signed APT & SHA256SUMS',
  },
  {
    id: 'ios',
    platform: 'iOS & iPadOS',
    shortLabel: 'iOS (TestFlight)',
    channel: 'TestFlight Beta',
    tagline: 'Available Now via Apple TestFlight · iPhone & iPad',
    version: `${V} (Build 214)`,
    releasedAt: 'Dec 12, 2026',
    requirements: 'iOS 17 or newer · Apple TestFlight App',
    primaryCta: 'Join iOS TestFlight Beta',
    primaryUrl: DOWNLOAD_LINKS.iosTestFlight,
    artifacts: ['Apple TestFlight Build', '1-Tap Push Approvals', 'Lock Screen Live Activities'],
    updateMethod: 'Automatic updates delivered directly through Apple TestFlight (enable Automatic Updates in TestFlight).',
    installSteps: [
      'Install Apple’s free TestFlight app from the App Store if you don’t already have it.',
      'Open the HuGo TestFlight invite link on your iPhone or iPad and tap Accept → Install.',
      'Sign in to hugoai.smldev.net or scan a QR code from your desktop app to link instantly.',
    ],
    signing: 'Apple TestFlight Verified',
  },
  {
    id: 'android',
    platform: 'Android',
    shortLabel: 'Android',
    channel: 'Early Access · APK & Play',
    tagline: 'Native Mobile Control, Instant Push & Live Screen Takeover',
    version: BUILD,
    releasedAt: 'Dec 12, 2026',
    requirements: 'Android 11 or newer',
    primaryCta: 'Download Signed APK',
    primaryUrl: DOWNLOAD_LINKS.androidApk,
    secondaryCta: 'Google Play Track',
    secondaryUrl: DOWNLOAD_LINKS.androidPlay,
    artifacts: [`HuGo-${V}-android-universal.apk`, 'Google Play Testing Track', 'Push Approvals & Share Sheet'],
    updateMethod: 'In-app update prompts for direct APKs and automatic rollout through the Google Play testing track.',
    installSteps: [
      'Join the Google Play early-access track or download the signed universal APK directly.',
      'Sign in via SSO on hugoai.smldev.net and allow notifications for 1-tap approval cards.',
      'Use QR device linking to connect your desktop workstation in seconds.',
    ],
    signing: 'Signed Universal APK / Play',
  },
  {
    id: 'extension',
    platform: 'Chrome Extension',
    shortLabel: 'Chrome Extension',
    channel: 'Chrome · Edge · Brave · Arc',
    tagline: 'Manifest V3 Chrome Extension · Side-Panel Chat & "Work In My Tab"',
    version: BUILD,
    releasedAt: 'Dec 12, 2026',
    requirements: 'Google Chrome, Edge, Brave, or Arc (Desktop)',
    primaryCta: 'Install Chrome Extension',
    primaryUrl: DOWNLOAD_LINKS.browserExtension,
    artifacts: ['Chrome Web Store Extension', 'Side-Panel Chat', 'Send to HuGo', 'Per-Site Tab Consent'],
    updateMethod: 'Updates automatically through the Chrome Web Store alongside your desktop app and cloud portal.',
    installSteps: [
      'Click Install Chrome Extension to add HuGo from the Chrome Web Store (works on Chrome, Edge, Brave, and Arc).',
      'Pin HuGo to your toolbar and click Pair with HuGo — connects directly to your local daemon or via hugoai.smldev.net.',
      'Open Side-Panel Chat, right-click any page to Send to HuGo, teach browser tasks, or toggle "Work In My Tab" with one-click revoke.',
    ],
    signing: 'Chrome Web Store Verified',
  },
]

export interface ChangelogEntry {
  version: string
  date: string
  channel: 'Current' | 'Previous'
  title: string
  highlights: string[]
}

export const CHANGELOG_FEED: ChangelogEntry[] = [
  {
    version: BUILD,
    date: 'Dec 12, 2026',
    channel: 'Current',
    title: 'Multi-Platform Release + Smart Model Routing & Top-20 Integrations',
    highlights: [
      'Unified installers for macOS (Universal), Windows (MSIX/EXE), Linux (APT/AppImage), iOS via TestFlight, and Android.',
      'Plain-English Model Routing Profiles with in-chat Cloud / Profile / Manual switching and Organization Auto Lockdown.',
      'First-class xAI Grok models alongside HuGo Managed Cloud, Claude, OpenAI, Gemini, and local Ollama / vLLM.',
      '20 built-in integrations, automatic MCP discovery, Force-Browser overrides, and Deep Research PDF exports.',
      'Lockstep auto-updates keeping desktop apps and local daemons synchronized with zero drift.',
    ],
  },
  {
    version: '0.1.0.188.4c81e0b2a',
    date: 'Dec 04, 2026',
    channel: 'Previous',
    title: 'Always-On Companion Failover & 4-Layer MFA Broker',
    highlights: [
      'Sub-60-second automatic failover from laptop to Fly Machine or E2B companion computers.',
      '4-layer MFA & 2FA broker with encrypted Vault TOTP and 1-tap mobile verification.',
      'Dynamic Attention-State icon rim across macOS dock, Windows tray, mobile, and browser favicon.',
    ],
  },
]

export interface ReleaseMilestone {
  id: string
  title: string
  status: 'Complete' | 'Verified' | 'Active'
  summary: string
  highlights: string[]
}

export const RELEASE_MILESTONES: ReleaseMilestone[] = [
  {
    id: '01',
    title: 'Core Platform & Cloud Gateway',
    status: 'Complete',
    summary: 'Local-first daemon, encrypted outbound cloud tunnel, unified OpenAPI contract, SSO, and fail-closed safety policies.',
    highlights: ['Single Go backend powering local & cloud', '5-part immutable build stamping', 'Enterprise OIDC SSO & role permissions'],
  },
  {
    id: '02',
    title: 'Companions, Browsing & Teaching',
    status: 'Complete',
    summary: 'Dedicated Docker/Fly/E2B companion computers, semantic Teach mode, 3-tier Browser routing, and 12-step Routine pipelines.',
    highlights: ['Persistent Chrome profile per bot', 'Multi-file Python & Bash skill runner', 'Off-context Deep Research Gatherer'],
  },
  {
    id: '03',
    title: 'Smart Model Routing & Ecosystem',
    status: 'Complete',
    summary: 'Managed HuGo Inference (Bifrost + Vertex AI), first-class xAI Grok, plain-English model profiles, Auto Lockdown, and signed plugins.',
    highlights: ['Sub-60s companion failover leases', '20 built-in integrations + auto-discovery', 'Exact token & Cloud vs. BYOK cost tracking'],
  },
  {
    id: '04',
    title: '5-Platform Native Clients',
    status: 'Verified',
    summary: 'Signed macOS, Windows, and Linux desktop apps, iOS TestFlight & Android mobile clients, React web portal, and browser extension.',
    highlights: ['Dynamic attention-state icon rim', 'Smart local cache & storage tiering', 'Lockstep auto-updates for app & daemon'],
  },
  {
    id: '05',
    title: 'Security & Production Hardening',
    status: 'Active',
    summary: 'Continuous prompt-injection testing, cross-tenant isolation audits, failover drills, and one-command cloud deployments.',
    highlights: ['Zero cross-tenant leakage verified', 'Automated failover & rollback drills', 'Full accessibility & performance baselines'],
  },
]

export interface FleetServiceRow {
  service: string
  area: string
  role: string
  status: 'OPERATIONAL' | 'DEGRADED' | 'DOWN'
  version: string
  parity: 'SYNCED' | 'DRIFT'
  latencyMs: number
  uptime: string
}

export const FLEET_PREVIEW_SERVICES: FleetServiceRow[] = [
  { service: 'Cloud API Gateway', area: 'Core Platform', role: 'REST & Realtime API', status: 'OPERATIONAL', version: BUILD, parity: 'SYNCED', latencyMs: 11, uptime: '14d 6h 22m' },
  { service: 'Device Tunnel Hub', area: 'Core Platform', role: 'Encrypted Outbound Relay', status: 'OPERATIONAL', version: BUILD, parity: 'SYNCED', latencyMs: 9, uptime: '14d 6h 22m' },
  { service: 'Routine Scheduler', area: 'Automation', role: 'Cron, Watch & Pipeline Engine', status: 'OPERATIONAL', version: BUILD, parity: 'SYNCED', latencyMs: 14, uptime: '14d 6h 21m' },
  { service: 'Background Worker', area: 'Automation', role: 'Sync, Webhooks & Push', status: 'OPERATIONAL', version: BUILD, parity: 'SYNCED', latencyMs: 13, uptime: '14d 6h 21m' },
  { service: 'Web Portal', area: 'Clients', role: 'hugoai.smldev.net', status: 'OPERATIONAL', version: BUILD, parity: 'SYNCED', latencyMs: 6, uptime: '14d 6h 22m' },
  { service: 'Inference Gateway', area: 'AI Routing', role: 'Bifrost + Vertex Multi-Model', status: 'OPERATIONAL', version: BUILD, parity: 'SYNCED', latencyMs: 18, uptime: '14d 6h 20m' },
  { service: 'Telemetry Collector', area: 'Observability', role: 'OpenTelemetry Pipeline', status: 'OPERATIONAL', version: BUILD, parity: 'SYNCED', latencyMs: 8, uptime: '14d 6h 22m' },
  { service: 'Companion Runtime', area: 'Compute', role: 'Box Control & Live Screen', status: 'OPERATIONAL', version: BUILD, parity: 'SYNCED', latencyMs: 22, uptime: '9d 18h 11m' },
  { service: 'Companion OS Image', area: 'Immutable Bundle', role: 'Linux + Chromium Image', status: 'OPERATIONAL', version: BUILD, parity: 'SYNCED', latencyMs: 5, uptime: 'Immutable Digest' },
]

export const HEARTBEAT_PREVIEW_AGENTS = [
  { id: 'studio-macbook-pro', role: 'Local Desktop Daemon (macOS)', version: BUILD, lastBeat: '8s ago', state: 'ONLINE' },
  { id: 'atlas-companion-us-east', role: 'Fly Companion (US-East)', version: BUILD, lastBeat: '12s ago', state: 'STANDBY HA' },
  { id: 'gatherer-sandbox-01', role: 'E2B Research Sandbox', version: BUILD, lastBeat: '5s ago', state: 'ACTIVE' },
]
