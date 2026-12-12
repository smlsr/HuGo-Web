export type PlatformId = 'macos' | 'windows' | 'linux' | 'ios' | 'android' | 'extension'

export interface PlatformStaticGuide {
  id: PlatformId
  shortLabel: string
  tagline: string
  artifacts: string[]
  updateMethod: string
  installSteps: string[]
}

export const PLATFORM_GUIDES: Record<PlatformId, PlatformStaticGuide> = {
  macos: {
    id: 'macos',
    shortLabel: 'macOS / OS X',
    tagline: 'Apple Silicon (M1–M4) & Intel · Includes Local Daemon',
    artifacts: ['Universal .dmg', 'HuGo.app + Local Daemon', 'Sparkle Auto-Updater'],
    updateMethod: 'Automatic in-app updates via Sparkle (keeps desktop app & local daemon synced in lockstep).',
    installSteps: [
      'Download the Universal .dmg and drag HuGo into your Applications folder.',
      'Launch HuGo — it automatically starts and supervises your local daemon with zero terminal setup.',
      'Sign in with hugoai.smldev.net or run 100% locally with Ollama / your own keys.',
    ],
  },
  windows: {
    id: 'windows',
    shortLabel: 'Windows',
    tagline: 'Native GPU App · Windows 10 & 11',
    artifacts: ['Signed .msix', 'Classic .exe Setup', 'WinSparkle Auto-Updater'],
    updateMethod: 'Automatic in-app updates via WinSparkle (app and local service update cleanly together).',
    installSteps: [
      'Run the signed .msix package (or classic .exe installer) to install HuGo and its local service.',
      'Owner-only named-pipe security is configured automatically during installation.',
      'Open HuGo from the Start Menu to pair with hugoai.smldev.net or stay local-only.',
    ],
  },
  linux: {
    id: 'linux',
    shortLabel: 'Linux',
    tagline: 'Debian / Ubuntu APT Repo & Portable AppImage',
    artifacts: ['Signed .deb Package', 'Portable .AppImage', 'GPG-Signed APT Repo'],
    updateMethod: 'Seamless updates through your GPG-signed APT repository (`sudo apt upgrade hugo`) or AppImage check.',
    installSteps: [
      'Add the GPG-signed HuGo APT repository or download the standalone AppImage.',
      'Installs the desktop app, bundled local daemon, systemd user unit, and bubblewrap skill sandbox.',
      'Wayland ScreenCast portal diagnostics are built right into the launcher.',
    ],
  },
  ios: {
    id: 'ios',
    shortLabel: 'iOS (TestFlight)',
    tagline: 'Available Now via Apple TestFlight · iPhone & iPad',
    artifacts: ['Apple TestFlight Build', '1-Tap Push Approvals', 'Lock Screen Live Activities'],
    updateMethod: 'Automatic updates delivered directly through Apple TestFlight (enable Automatic Updates in TestFlight).',
    installSteps: [
      'Install Apple’s free TestFlight app from the App Store if you don’t already have it.',
      'Open the HuGo TestFlight invite link on your iPhone or iPad and tap Accept → Install.',
      'Sign in to hugoai.smldev.net or scan a QR code from your desktop app to link instantly.',
    ],
  },
  android: {
    id: 'android',
    shortLabel: 'Android',
    tagline: 'Native Mobile Control, Instant Push & Live Screen Takeover',
    artifacts: ['Signed Universal APK', 'Google Play Testing Track', 'Push Approvals & Share Sheet'],
    updateMethod: 'In-app update prompts for direct APKs and automatic rollout through the Google Play testing track.',
    installSteps: [
      'Join the Google Play early-access track or download the signed universal APK directly.',
      'Sign in via SSO on hugoai.smldev.net and allow notifications for 1-tap approval cards.',
      'Use QR device linking to connect your desktop workstation in seconds.',
    ],
  },
  extension: {
    id: 'extension',
    shortLabel: 'Chrome Extension',
    tagline: 'Manifest V3 Chrome Extension · Side-Panel Chat & "Work In My Tab"',
    artifacts: ['Chrome Web Store Extension', 'Side-Panel Chat', 'Send to HuGo', 'Per-Site Tab Consent'],
    updateMethod: 'Updates automatically through the Chrome Web Store alongside your desktop app and cloud portal.',
    installSteps: [
      'Click Install Chrome Extension to add HuGo from the Chrome Web Store (works on Chrome, Edge, Brave, and Arc).',
      'Pin HuGo to your toolbar and click Pair with HuGo — connects directly to your local daemon or via hugoai.smldev.net.',
      'Open Side-Panel Chat, right-click any page to Send to HuGo, teach browser tasks, or toggle "Work In My Tab" with one-click revoke.',
    ],
  },
}

export const PLATFORM_ORDER: PlatformId[] = ['macos', 'windows', 'linux', 'ios', 'android', 'extension']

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
    title: '5-Platform Native Clients + Chrome Extension',
    status: 'Verified',
    summary: 'Signed macOS, Windows, and Linux desktop apps, iOS TestFlight & Android mobile clients, React web portal, and Chrome extension.',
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
