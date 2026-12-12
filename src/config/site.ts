import versionRaw from '../../VERSION?raw'

const BASE_VERSION = versionRaw.trim()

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

  // Optional live endpoints (plug in via Cloudflare Pages env vars when ready)
  healthApiUrl: import.meta.env.VITE_HEALTH_API_URL || '',
  healthExternalUrl: import.meta.env.VITE_HEALTH_EXTERNAL_URL || '',
  signupExternalUrl: import.meta.env.VITE_SIGNUP_EXTERNAL_URL || '',

  // Canonical release metadata (sourced directly from root VERSION file)
  baseVersion: BASE_VERSION,
  currentBuild: `${BASE_VERSION}.214.a7f3c92e1`,
  releaseChannel: 'Current Release',
  repoSlug: 'smlsr/HuGo',
} as const
