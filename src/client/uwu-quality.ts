/**
 * UwU quality preference: the user-tunable performance level of the
 * particle backdrop. Owned by this plugin (like the theme preference),
 * persisted whole-string to localStorage under a private key; storage
 * failures (private mode, quota) only disable persistence, never the
 * in-memory state. The engine maps the level to render knobs, and the
 * backdrop entry renders no canvas at 'off' (the gooner palette stays).
 */

/** UwU performance levels: the full effect, the halved-density cut, or none. */
export type UwuQuality = 'full' | 'lite' | 'off'

/** The persisted preference levels, in settings-row order. */
export const UWU_QUALITIES: readonly UwuQuality[] = ['full', 'lite', 'off']

/** localStorage key for the uwu quality preference. */
const STORAGE_KEY = 'dsh-gooner-theme:uwu-quality'

/** Whether a stored string names a uwu quality level. */
const isUwuQuality = (value: string): value is UwuQuality =>
  (UWU_QUALITIES as readonly string[]).includes(value)

/**
 * Read the persisted uwu quality; unreadable or unknown storage falls back
 * to 'full' (the reference effect).
 * @returns the stored level, or 'full'.
 */
export function loadUwuQuality(): UwuQuality {
  if (typeof localStorage === 'undefined') return 'full'
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw !== null && isUwuQuality(raw) ? raw : 'full'
  } catch {
    // Storage failures fall back silently (the runtime store's contract).
    return 'full'
  }
}

/**
 * Persist the uwu quality; storage failures are non-fatal — the in-memory
 * state still governs the running session.
 * @param quality - the level to persist.
 */
export function saveUwuQuality(quality: UwuQuality): void {
  if (typeof localStorage === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, quality)
  } catch {
    // Same non-fatal contract as the runtime store's persistence.
  }
}
