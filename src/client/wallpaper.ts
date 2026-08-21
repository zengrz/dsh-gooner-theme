/**
 * Waifu wallpaper preference + fetch helper. The wallpaper source is
 * plugin-owned (like the theme preference): mode ('waifu' roulette,
 * 'gradient', 'custom', or 'off') and the custom URL persist whole-string to
 * localStorage under private keys; storage failures only disable
 * persistence. The 'waifu' mode fetches a random SFW anime image from the
 * waifu.pics API at runtime — nothing is bundled, and a fetch failure falls
 * back to the static sakura gradient. Custom-URL mode shows whatever the
 * user pastes (their own runtime choice; nothing is fetched from it here
 * beyond the browser loading it as an <img>).
 */

/** Wallpaper sources in settings-row order. */
export type WallpaperMode = 'waifu' | 'gradient' | 'custom' | 'off'

/** The persisted wallpaper modes, in settings-row order. */
export const WALLPAPER_MODES: readonly WallpaperMode[] = ['waifu', 'gradient', 'custom', 'off']

/** localStorage key for the wallpaper mode preference. */
const MODE_STORAGE_KEY = 'dsh-gooner-theme:wallpaper-mode'

/** localStorage key for the custom wallpaper URL. */
const URL_STORAGE_KEY = 'dsh-gooner-theme:wallpaper-url'

/** Whether a stored string names a wallpaper mode. */
const isWallpaperMode = (value: string): value is WallpaperMode =>
  (WALLPAPER_MODES as readonly string[]).includes(value)

/**
 * Read the persisted wallpaper mode; unreadable or unknown storage falls
 * back to 'waifu' (the signature source).
 * @returns the stored mode, or 'waifu'.
 */
export function loadWallpaperMode(): WallpaperMode {
  if (typeof localStorage === 'undefined') return 'waifu'
  try {
    const raw = localStorage.getItem(MODE_STORAGE_KEY)
    return raw !== null && isWallpaperMode(raw) ? raw : 'waifu'
  } catch {
    return 'waifu'
  }
}

/**
 * Persist the wallpaper mode; storage failures are non-fatal.
 * @param mode - the mode to persist.
 */
export function saveWallpaperMode(mode: WallpaperMode): void {
  if (typeof localStorage === 'undefined') return
  try {
    localStorage.setItem(MODE_STORAGE_KEY, mode)
  } catch {
    // Same non-fatal contract as the runtime store's persistence.
  }
}

/**
 * Read the persisted custom wallpaper URL (empty when unset).
 * @returns the stored URL, trimmed, or ''.
 */
export function loadCustomUrl(): string {
  if (typeof localStorage === 'undefined') return ''
  try {
    return (localStorage.getItem(URL_STORAGE_KEY) ?? '').trim()
  } catch {
    return ''
  }
}

/**
 * Persist the custom wallpaper URL; storage failures are non-fatal.
 * @param url - the URL to persist.
 */
export function saveCustomUrl(url: string): void {
  if (typeof localStorage === 'undefined') return
  try {
    localStorage.setItem(URL_STORAGE_KEY, url.trim())
  } catch {
    // Same non-fatal contract as the runtime store's persistence.
  }
}

/** SFW waifu.pics category endpoints the roulette picks from (all safe-for-work). */
const ENDPOINTS: readonly string[] = ['waifu', 'neko', 'smug', 'blush', 'pat']

/**
 * Fetch one random SFW waifu image URL from waifu.pics. Failures (offline,
 * API down, CORS, timeout) resolve null — the caller falls back to the
 * gradient layer instead of surfacing an error.
 * @param signal - optional AbortSignal from the caller's effect teardown.
 * @returns the image URL, or null on any failure.
 */
export async function fetchWaifuUrl(signal?: AbortSignal): Promise<string | null> {
  try {
    const category = ENDPOINTS[Math.floor(Math.random() * ENDPOINTS.length)]
    const controller = new AbortController()
    const timer = setTimeout(() => { controller.abort() }, 8000)
    const onOuterAbort = (): void => { controller.abort() }
    signal?.addEventListener('abort', onOuterAbort, { once: true })
    try {
      const response = await fetch('https://api.waifu.pics/sfw/' + category, { signal: controller.signal })
      if (!response.ok) return null
      const body = (await response.json()) as { url?: unknown }
      return typeof body.url === 'string' && body.url.length > 0 ? body.url : null
    } finally {
      clearTimeout(timer)
      signal?.removeEventListener('abort', onOuterAbort)
    }
  } catch {
    return null
  }
}

/** Custom event the store dispatches on any wallpaper write (DOM-fallback updates). */
export const WALLPAPER_EVENT = 'dsh-gooner-theme:wallpaper'

/** Dispatch the custom event so the DOM fallback re-evaluates its wallpaper. */
export function notifyWallpaperChange(): void {
  window.dispatchEvent(new Event(WALLPAPER_EVENT))
}

/** Custom event the store dispatches on touch-grass (DOM-fallback overlay). */
export const GRASS_EVENT = 'dsh-gooner-theme:grass'

/** Dispatch the custom event so the DOM fallback flashes its grass overlay. */
export function notifyGrass(): void {
  window.dispatchEvent(new Event(GRASS_EVENT))
}
