import versionRaw from '../../VERSION?raw'

const WEB_VERSION = versionRaw.trim()

/**
 * Central site configuration for HuGo (hugo.smldev.net).
 * Update URLs via Cloudflare Pages environment variables or directly here.
 */
export const SITE_CONFIG = {
  brandName: 'HuGo',
  landingDomain: 'hugo.smldev.net',
  landingUrl: 'https://hugo.smldev.net',

  // Primary HuGo service / login portal
  appDomain: 'hugoai.smldev.net',
  appUrl: import.meta.env.VITE_APP_URL || 'https://hugoai.smldev.net',
  loginUrl: import.meta.env.VITE_LOGIN_URL || 'https://hugoai.smldev.net/login',

  // Single unified live status, client versions & downloads endpoint
  platformStatusUrl:
    import.meta.env.VITE_PLATFORM_STATUS_URL ||
    'https://hugoai.smldev.net/api/v1/public/platform-status',

  // Optional static overrides if needed
  healthExternalUrl: import.meta.env.VITE_HEALTH_EXTERNAL_URL || '',
  signupExternalUrl: import.meta.env.VITE_SIGNUP_EXTERNAL_URL || '',

  // Website bundle version (from root VERSION file)
  webVersion: WEB_VERSION,
  repoSlug: 'smlsr/HuGo',
} as const
