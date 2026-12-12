import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { SITE_CONFIG } from '../config/site'
import { DOWNLOAD_LINKS } from '../config/downloads'
import type { PlatformId } from '../data/versions'

export interface PublicDownloadArtifact {
  label: string
  kind: string
  arch: string
  url: string
  sha256?: string
  sizeBytes?: number
}

export interface PublicClientRelease {
  platform: string
  channel: string
  version: string
  baseVersion: string
  buildNumber?: string
  releasedAt: string
  minSupportedVersion?: string
  forceUpdateBelow?: string
  requirements: string
  signing: string
  appcastUrl?: string
  installCommand?: string
  downloads: PublicDownloadArtifact[]
}

export interface PublicServiceStatus {
  id: string
  displayName: string
  area: string
  role: string
  optional?: boolean
  status: 'operational' | 'degraded' | 'down' | 'placeholder'
  version: string
  parity: 'synced' | 'drift' | 'offline'
  latencyMs: number | null
  uptimeSeconds?: number | null
  uptimeLabel?: string
}

export interface PublicChangelogEntry {
  version: string
  date: string
  channel: string
  title: string
  highlights: string[]
}

export interface PlatformStatusPayload {
  schemaVersion: number
  generatedAt: string
  links: {
    portalUrl: string
    loginUrl: string
    signupUrl: string
    statusPageUrl: string
  }
  cloud: {
    status: 'operational' | 'degraded' | 'outage' | 'offline'
    allUp: boolean
    allVersionMatch: boolean
    version: string
    baseVersion: string
    build: string
    shortHash: string
    builtAt: string
    probedSummary: {
      total: number
      up: number
      degraded: number
      down: number
      versionMatched: number
    }
    corpus: {
      computerImageVersion: string
      pluginsBundleHash: string
      schemaVersion: string
      builtAt: string
    }
    services: PublicServiceStatus[]
    connectedAgentsSummary: {
      hostsOnline: number
      companionsOnline: number
      heartbeatWindowSeconds: number
    }
  }
  clients: Record<PlatformId, PublicClientRelease>
  changelog: PublicChangelogEntry[]
}

/**
 * Fallback payload used whenever https://hugoai.smldev.net/api/v1/public/platform-status
 * does not respond, times out, or returns an error.
 * Explicitly reports version 0.0.0 and a single HUGU service placeholder (v0.0.0).
 */
export function buildFallbackPlatformStatus(): PlatformStatusPayload {
  const nowIso = new Date().toISOString()
  return {
    schemaVersion: 1,
    generatedAt: nowIso,
    links: {
      portalUrl: SITE_CONFIG.appUrl,
      loginUrl: SITE_CONFIG.loginUrl,
      signupUrl: SITE_CONFIG.signupExternalUrl,
      statusPageUrl: SITE_CONFIG.healthExternalUrl,
    },
    cloud: {
      status: 'offline',
      allUp: false,
      allVersionMatch: false,
      version: '0.0.0',
      baseVersion: '0.0.0',
      build: '0',
      shortHash: 'offline',
      builtAt: 'Unavailable',
      probedSummary: {
        total: 1,
        up: 0,
        degraded: 0,
        down: 1,
        versionMatched: 0,
      },
      corpus: {
        computerImageVersion: '0.0.0',
        pluginsBundleHash: '—',
        schemaVersion: '—',
        builtAt: 'Unavailable',
      },
      services: [
        {
          id: 'hugu-service-placeholder',
          displayName: 'HUGU Service',
          area: 'Placeholder',
          role: 'Live status endpoint unreachable',
          optional: false,
          status: 'placeholder',
          version: '0.0.0',
          parity: 'offline',
          latencyMs: null,
          uptimeSeconds: null,
          uptimeLabel: 'Waiting for endpoint',
        },
      ],
      connectedAgentsSummary: {
        hostsOnline: 0,
        companionsOnline: 0,
        heartbeatWindowSeconds: 60,
      },
    },
    clients: {
      macos: {
        platform: 'macOS (OS X)',
        channel: 'stable',
        version: '0.0.0',
        baseVersion: '0.0.0',
        releasedAt: 'Pending live feed',
        requirements: 'macOS 13 Ventura or newer',
        signing: 'Apple Developer ID & Notarized',
        installCommand: 'brew install --cask hugo-ai/tap/hugo',
        downloads: [
          { label: 'Download .dmg (Universal)', kind: 'dmg', arch: 'universal', url: DOWNLOAD_LINKS.macosDmg },
        ],
      },
      windows: {
        platform: 'Windows',
        channel: 'stable',
        version: '0.0.0',
        baseVersion: '0.0.0',
        releasedAt: 'Pending live feed',
        requirements: 'Windows 10 (19041+) or Windows 11',
        signing: 'SHA-256 Authenticode Signed',
        installCommand: 'winget install HuGo.Desktop',
        downloads: [
          { label: 'Download .msix Installer', kind: 'msix', arch: 'x64', url: DOWNLOAD_LINKS.windowsMsix },
          { label: 'Download .exe Setup', kind: 'exe', arch: 'x64', url: DOWNLOAD_LINKS.windowsExe },
        ],
      },
      linux: {
        platform: 'Linux',
        channel: 'stable',
        version: '0.0.0',
        baseVersion: '0.0.0',
        releasedAt: 'Pending live feed',
        requirements: 'Ubuntu 22.04+, Debian 12+, Fedora, Arch (X11 & Wayland)',
        signing: 'GPG Signed APT & SHA256SUMS',
        installCommand:
          'curl -fsSL https://hugo.smldev.net/apt.gpg | sudo tee /usr/share/keyrings/hugo.gpg && sudo apt update && sudo apt install hugo',
        downloads: [
          { label: 'Download .deb Package', kind: 'deb', arch: 'amd64', url: DOWNLOAD_LINKS.linuxDeb },
          { label: 'Download .AppImage', kind: 'appimage', arch: 'x86_64', url: DOWNLOAD_LINKS.linuxAppImage },
        ],
      },
      ios: {
        platform: 'iOS & iPadOS',
        channel: 'testflight',
        version: '0.0.0',
        baseVersion: '0.0.0',
        releasedAt: 'Pending live feed',
        requirements: 'iOS 17 or newer · Apple TestFlight App',
        signing: 'Apple TestFlight Verified',
        downloads: [
          { label: 'Join iOS TestFlight Beta', kind: 'testflight', arch: 'universal', url: DOWNLOAD_LINKS.iosTestFlight },
        ],
      },
      android: {
        platform: 'Android',
        channel: 'early_access',
        version: '0.0.0',
        baseVersion: '0.0.0',
        releasedAt: 'Pending live feed',
        requirements: 'Android 11 or newer',
        signing: 'Signed Universal APK / Play',
        downloads: [
          { label: 'Download Signed APK', kind: 'apk', arch: 'universal', url: DOWNLOAD_LINKS.androidApk },
          { label: 'Google Play Track', kind: 'play_store', arch: 'universal', url: DOWNLOAD_LINKS.androidPlay },
        ],
      },
      extension: {
        platform: 'Chrome Extension',
        channel: 'stable',
        version: '0.0.0',
        baseVersion: '0.0.0',
        releasedAt: 'Pending live feed',
        requirements: 'Google Chrome, Edge, Brave, or Arc (Desktop)',
        signing: 'Chrome Web Store Verified',
        downloads: [
          { label: 'Install Chrome Extension', kind: 'chrome_web_store', arch: 'mv3', url: DOWNLOAD_LINKS.browserExtension },
        ],
      },
    },
    changelog: [
      {
        version: '0.0.0',
        date: 'Offline Fallback',
        channel: 'placeholder',
        title: 'HUGU Service Placeholder — Live Release Feed Unreachable',
        highlights: [
          `Could not reach ${SITE_CONFIG.platformStatusUrl}. Displaying backup placeholder version v0.0.0.`,
          'Once the live service responds, client versions, download links, changelog, and service statuses will populate automatically.',
        ],
      },
    ],
  }
}

interface PlatformStatusContextValue {
  data: PlatformStatusPayload
  loading: boolean
  isLive: boolean
  lastChecked: string
  errorMessage: string | null
  refresh: () => Promise<void>
}

const PlatformStatusContext = createContext<PlatformStatusContextValue | null>(null)

function mergeWithFallback(raw: unknown): PlatformStatusPayload | null {
  if (!raw || typeof raw !== 'object') return null
  const obj = raw as Partial<PlatformStatusPayload>
  if (!obj.cloud || typeof obj.cloud !== 'object') return null

  const fb = buildFallbackPlatformStatus()
  const cloudVersion = obj.cloud.version || '0.0.0'
  const cloudBaseVersion = obj.cloud.baseVersion || cloudVersion.split('.').slice(0, 3).join('.') || '0.0.0'

  const mergedClients = { ...fb.clients }
  if (obj.clients && typeof obj.clients === 'object') {
    for (const key of Object.keys(fb.clients) as PlatformId[]) {
      const incoming = obj.clients[key]
      if (incoming && typeof incoming === 'object') {
        mergedClients[key] = {
          ...fb.clients[key],
          ...incoming,
          version: incoming.version || '0.0.0',
          baseVersion: incoming.baseVersion || incoming.version || '0.0.0',
          downloads:
            Array.isArray(incoming.downloads) && incoming.downloads.length > 0
              ? incoming.downloads
              : fb.clients[key].downloads,
        }
      }
    }
  }

  return {
    schemaVersion: obj.schemaVersion ?? 1,
    generatedAt: obj.generatedAt || new Date().toISOString(),
    links: {
      portalUrl: obj.links?.portalUrl || fb.links.portalUrl,
      loginUrl: obj.links?.loginUrl || fb.links.loginUrl,
      signupUrl: obj.links?.signupUrl || fb.links.signupUrl,
      statusPageUrl: obj.links?.statusPageUrl || fb.links.statusPageUrl,
    },
    cloud: {
      ...fb.cloud,
      ...obj.cloud,
      version: cloudVersion,
      baseVersion: cloudBaseVersion,
      probedSummary: { ...fb.cloud.probedSummary, ...(obj.cloud.probedSummary || {}) },
      corpus: { ...fb.cloud.corpus, ...(obj.cloud.corpus || {}) },
      services:
        Array.isArray(obj.cloud.services) && obj.cloud.services.length > 0
          ? obj.cloud.services
          : fb.cloud.services,
      connectedAgentsSummary: {
        ...fb.cloud.connectedAgentsSummary,
        ...(obj.cloud.connectedAgentsSummary || {}),
      },
    },
    clients: mergedClients,
    changelog: Array.isArray(obj.changelog) && obj.changelog.length > 0 ? obj.changelog : fb.changelog,
  }
}

export function PlatformStatusProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PlatformStatusPayload>(() => buildFallbackPlatformStatus())
  const [loading, setLoading] = useState(true)
  const [isLive, setIsLive] = useState(false)
  const [lastChecked, setLastChecked] = useState<string>(() => new Date().toLocaleTimeString())
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 5000)

    try {
      const res = await fetch(SITE_CONFIG.platformStatusUrl, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        cache: 'no-store',
        signal: controller.signal,
      })

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`)
      }

      const json = await res.json()
      const parsed = mergeWithFallback(json)
      if (!parsed) {
        throw new Error('Invalid status payload')
      }

      setData(parsed)
      setIsLive(true)
      setErrorMessage(null)
    } catch (err) {
      setData(buildFallbackPlatformStatus())
      setIsLive(false)
      setErrorMessage(err instanceof Error ? err.message : 'Endpoint unreachable')
    } finally {
      window.clearTimeout(timer)
      setLastChecked(new Date().toLocaleTimeString())
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  return (
    <PlatformStatusContext.Provider value={{ data, loading, isLive, lastChecked, errorMessage, refresh }}>
      {children}
    </PlatformStatusContext.Provider>
  )
}

export function usePlatformStatus() {
  const ctx = useContext(PlatformStatusContext)
  if (!ctx) {
    throw new Error('usePlatformStatus must be used inside PlatformStatusProvider')
  }
  return ctx
}

export function formatUptimeSeconds(seconds?: number | null, fallbackLabel?: string): string {
  if (typeof seconds !== 'number' || Number.isNaN(seconds) || seconds < 0) {
    return fallbackLabel || '—'
  }
  const days = Math.floor(seconds / 86400)
  const hours = Math.floor((seconds % 86400) / 3600)
  const mins = Math.floor((seconds % 3600) / 60)
  if (days > 0) return `${days}d ${hours}h ${mins}m`
  if (hours > 0) return `${hours}h ${mins}m`
  return `${mins}m`
}
