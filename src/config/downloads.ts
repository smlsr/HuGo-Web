/**
 * Central download & update links for HuGo clients.
 * Plug in your live release artifact / TestFlight / store links here or via Cloudflare Pages env vars.
 */
export const DOWNLOAD_LINKS = {
  macosDmg: import.meta.env.VITE_DL_MACOS_DMG || '',
  macosAppcast: import.meta.env.VITE_APPCAST_MACOS || '',
  windowsMsix: import.meta.env.VITE_DL_WINDOWS_MSIX || '',
  windowsExe: import.meta.env.VITE_DL_WINDOWS_EXE || '',
  linuxDeb: import.meta.env.VITE_DL_LINUX_DEB || '',
  linuxAppImage: import.meta.env.VITE_DL_LINUX_APPIMAGE || '',
  iosTestFlight: import.meta.env.VITE_DL_IOS_TESTFLIGHT || '',
  androidApk: import.meta.env.VITE_DL_ANDROID_APK || '',
  androidPlay: import.meta.env.VITE_DL_ANDROID_PLAY || '',
  browserExtension: import.meta.env.VITE_DL_EXTENSION || '',
} as const
