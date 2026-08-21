/**
 * Waifu wallpaper preference + fetch helpers. The wallpaper source is
 * plugin-owned (like the theme preference): mode ('waifu' roulette,
 * 'gradient', 'custom', or 'off') and the custom URL persist whole-string to
 * localStorage under private keys; storage failures only disable
 * persistence.
 *
 * The 'waifu' roulette resolves a random SFW anime image through a chain of
 * providers. Providers are reachability-tested per roll (direct-image
 * endpoints are probed with an Image load; JSON endpoints with fetch), the
 * first success wins, and the winning provider is remembered for the next
 * roll so a network where the classic waifu.pics domain does not resolve
 * (or is blocked) skips it after the first failure. When every provider is
 * unreachable the roulette falls back to the static sakura gradient.
 * Custom-URL mode shows whatever the user pastes (their own runtime choice;
 * nothing is fetched from it here beyond the browser loading it as <img>).
 */

/** Wallpaper sources in settings-row order. */
export type WallpaperMode = 'waifu' | 'gradient' | 'custom' | 'off'

/** The persisted wallpaper modes, in settings-row order. */
export const WALLPAPER_MODES: readonly WallpaperMode[] = ['waifu', 'gradient', 'custom', 'off']

/** localStorage key for the wallpaper mode preference. */
const MODE_STORAGE_KEY = 'dsh-gooner-theme:wallpaper-mode'

/** localStorage key for the custom wallpaper URL. */
const URL_STORAGE_KEY = 'dsh-gooner-theme:wallpaper-url'

/** localStorage key for the learned-first roulette provider index. */
const PROVIDER_STORAGE_KEY = 'dsh-gooner-theme:wallpaper-provider'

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

/**
 * Read the learned-first provider index; unreadable or out-of-range storage
 * falls back to 0 (chain order).
 * @returns the stored index, or 0.
 */
function loadProviderIndex(): number {
  if (typeof localStorage === 'undefined') return 0
  try {
    const raw = localStorage.getItem(PROVIDER_STORAGE_KEY)
    if (raw === null) return 0
    const index = Number.parseInt(raw, 10)
    return Number.isNaN(index) ? 0 : index
  } catch {
    return 0
  }
}

/**
 * Persist the learned-first provider index; storage failures are non-fatal.
 * @param index - the chain index that last resolved an image.
 */
function saveProviderIndex(index: number): void {
  if (typeof localStorage === 'undefined') return
  try {
    localStorage.setItem(PROVIDER_STORAGE_KEY, String(index))
  } catch {
    // Same non-fatal contract as the runtime store's persistence.
  }
}

/** One wallpaper provider: resolves a fresh SFW image URL or null when unreachable. */
interface WallpaperProvider {
  /** Chain identity. */
  id: string
  /**
   * Resolve one fresh image URL; null when the provider is unreachable or
   * the caller aborted.
   * @param signal - optional AbortSignal from the caller's effect teardown.
   */
  resolve: (signal?: AbortSignal) => Promise<string | null>
}

/** Per-provider reachability budget (ms). */
const PROBE_TIMEOUT = 6000

/**
 * Probe whether a direct image URL loads. The resolved URL is handed to the
 * backdrop's <img> on success (the browser cache makes the second load
 * free); the probe itself is the reachability test.
 * @param url - the image URL to probe.
 * @param signal - optional AbortSignal; aborting settles the probe false.
 * @returns whether the image loaded.
 */
function probeImage(url: string, signal?: AbortSignal): Promise<boolean> {
  return new Promise(resolve => {
    let settled = false
    const timer = setTimeout(() => { finish(false) }, PROBE_TIMEOUT)
    const onAbort = (): void => { finish(false) }
    const finish = (ok: boolean): void => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      signal?.removeEventListener('abort', onAbort)
      resolve(ok)
    }
    signal?.addEventListener('abort', onAbort, { once: true })
    const img = new Image()
    img.onload = () => { finish(true) }
    img.onerror = () => { finish(false) }
    img.src = url
  })
}

/** Direct-image providers: the endpoint IS the image (query cache-busts each roll). */
const DIRECT_IMAGE_PROVIDERS: readonly { id: string; url: () => string }[] = [
  { id: 'dmoe', url: () => 'https://www.dmoe.cc/random.php?t=' + Date.now() },
  { id: 'touhou', url: () => 'https://img.paulzzh.com/touhou/random?t=' + Date.now() },
]

/** The waifu.pics JSON provider (reachable where the domain resolves). */
const WAIFU_PICS_PROVIDER: WallpaperProvider = {
  id: 'waifu.pics',
  resolve: async (signal) => {
    const category = ['waifu', 'neko', 'smug', 'blush', 'pat'][Math.floor(Math.random() * 5)]!
    const controller = new AbortController()
    const timer = setTimeout(() => { controller.abort() }, PROBE_TIMEOUT)
    const onOuterAbort = (): void => { controller.abort() }
    signal?.addEventListener('abort', onOuterAbort, { once: true })
    try {
      const response = await fetch('https://api.waifu.pics/sfw/' + category, { signal: controller.signal })
      if (!response.ok) return null
      const body = (await response.json()) as { url?: unknown }
      return typeof body.url === 'string' && body.url.length > 0 ? body.url : null
    } catch {
      return null
    } finally {
      clearTimeout(timer)
      signal?.removeEventListener('abort', onOuterAbort)
    }
  },
}

/** The roulette chain in fallback order; the learned index may reorder it. */
const PROVIDERS: readonly WallpaperProvider[] = [
  ...DIRECT_IMAGE_PROVIDERS.map(provider => ({
    id: provider.id,
    resolve: (signal?: AbortSignal) => probeImage(provider.url(), signal).then(ok => (ok ? provider.url() : null)),
  })),
  WAIFU_PICS_PROVIDER,
]

/**
 * Resolve one random SFW anime image URL for the roulette: walk the
 * provider chain from the learned-first index, take the first reachable
 * provider, and remember it for the next roll. All providers unreachable
 * (offline, blocked DNS) resolves null — the caller falls back to the
 * gradient layer instead of surfacing an error.
 * @param signal - optional AbortSignal from the caller's effect teardown.
 * @returns the image URL, or null on every failure.
 */
export async function fetchWaifuUrl(signal?: AbortSignal): Promise<string | null> {
  const start = loadProviderIndex()
  for (let step = 0; step < PROVIDERS.length; step += 1) {
    const index = (start + step) % PROVIDERS.length
    const url = await PROVIDERS[index]!.resolve(signal)
    if (signal?.aborted === true) return null
    if (url !== null) {
      if (index !== start) saveProviderIndex(index)
      return url
    }
  }
  return null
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
