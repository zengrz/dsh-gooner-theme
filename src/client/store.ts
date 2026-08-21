/**
 * Gooner theme mirror store: a projection of the theme service snapshot that
 * the toggle row, the wallpaper row, the quality row, and the backdrop
 * overlay share. The plugin's apply-world 'theme/change' listener is the
 * only writer of the theme-sync fields; the preference fields are written by
 * the settings rows' actions and persisted to localStorage (hand-rolled
 * reads and writes — the runtime's store persistence would also persist the
 * mirror fields, whose rehydrated revision would block fresh-session sync).
 * Components read through props.useStore. One handle serves every slot
 * entry (the renderer binds each entry's actions to the same underlying
 * store).
 */
import { defineStore, type EngineStoreHandle } from '@deepseek-ai/dsh-client-runtime/client'
import { saveUwuQuality, type UwuQuality } from './uwu-quality.ts'
import { saveCustomUrl, saveWallpaperMode, type WallpaperMode } from './wallpaper.ts'

/** localStorage key for the goon-cave veil opacity (0..1). */
export const OPACITY_STORAGE_KEY = 'dsh-gooner-theme.veil-opacity'

/** Default veil opacity if no persisted value exists. */
const DEFAULT_OPACITY = 0.55

/** How long the touch-grass overlay flashes (ms). */
export const GRASS_MS = 1800

/** Read the persisted opacity, clamped to [0, 1]. */
function readOpacity(): number {
  if (typeof localStorage === 'undefined') return DEFAULT_OPACITY
  const raw = localStorage.getItem(OPACITY_STORAGE_KEY)
  if (raw === null) return DEFAULT_OPACITY
  const v = Number.parseFloat(raw)
  return Number.isNaN(v) ? DEFAULT_OPACITY : Math.max(0, Math.min(1, v))
}

/** Store state mirrored from the theme snapshot + the user-controlled prefs. */
export interface GoonerThemeState {
  /** Whether the gooner theme is the persisted preference (toggle reads this). */
  preference: boolean
  /** Whether the resolved active theme is gooner (backdrop + contextual rows read this). */
  active: boolean
  /** Service revision; -1 until first sync so revision 0 lands as a change. */
  revision: number
  /** The user-tunable UwU particle level (backdrop and quality row read this). */
  quality: UwuQuality
  /** Goon-cave veil opacity (0 = invisible, 1 = fully obscured). Persisted to localStorage. */
  opacity: number
  /** The wallpaper source (backdrop and wallpaper row read this). Persisted to localStorage. */
  wallpaper: WallpaperMode
  /** The custom wallpaper URL, used when wallpaper === 'custom'. Persisted to localStorage. */
  customUrl: string
  /** Waifu roulette counter; every increment rolls a new image (Next-waifu button). */
  roll: number
  /** Timestamp (ms) until which the touch-grass overlay flashes; 0 = hidden. */
  grassUntil: number
  /** Timestamp (ms) the goon streak started; 0 = inactive (streak caption reads this). */
  startedAt: number
}

/** Declared action shape giving the exported factory a stable return type. */
type GoonerThemeActions = {
  sync: (draft: GoonerThemeState, preference: boolean, active: boolean, revision: number) => void
  /** Set the UwU particle level (the quality row's only write). */
  setQuality: (draft: GoonerThemeState, quality: UwuQuality) => void
  /** Set the goon-cave veil opacity (the opacity slider's only write). */
  setOpacity: (draft: GoonerThemeState, opacity: number) => void
  /** Set the wallpaper source (the wallpaper row's mode write). */
  setWallpaper: (draft: GoonerThemeState, mode: WallpaperMode) => void
  /** Set the custom wallpaper URL (the wallpaper row's URL write). */
  setCustomUrl: (draft: GoonerThemeState, url: string) => void
  /** Roll the waifu roulette one step (the wallpaper row's Next write). */
  setRoll: (draft: GoonerThemeState) => void
  /** Set the touch-grass overlay deadline (the toggle row's grass write). */
  setGrassUntil: (draft: GoonerThemeState, until: number) => void
}

/**
 * Declares the gooner mirror state and write surface.
 * @param initialQuality - the particle level loaded from the persisted preference.
 * @param initialWallpaper - the wallpaper mode loaded from the persisted preference.
 * @param initialCustomUrl - the custom URL loaded from the persisted preference.
 * @returns the store handle.
 */
export function createGoonerThemeStore(
  initialQuality: UwuQuality,
  initialWallpaper: WallpaperMode,
  initialCustomUrl: string,
): EngineStoreHandle<GoonerThemeState, GoonerThemeActions> {
  return defineStore({
    init: (): GoonerThemeState => ({
      preference: false,
      active: false,
      revision: -1,
      quality: initialQuality,
      opacity: readOpacity(),
      wallpaper: initialWallpaper,
      customUrl: initialCustomUrl,
      roll: 0,
      grassUntil: 0,
      startedAt: 0,
    }),
    actions: {
      sync: (d, preference, active, revision) => {
        if (revision <= d.revision) return
        d.preference = preference
        d.active = active
        d.revision = revision
        // The streak clock: stamp the moment the theme resolves active,
        // zero it when the theme leaves (the caption hides at 0).
        if (active && !d.active) d.startedAt = Date.now()
        else if (!active) d.startedAt = 0
      },
      setQuality: (d, quality) => {
        d.quality = quality
        saveUwuQuality(quality)
      },
      setOpacity: (d, opacity) => {
        d.opacity = Math.max(0, Math.min(1, opacity))
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(OPACITY_STORAGE_KEY, String(d.opacity))
        }
      },
      setWallpaper: (d, mode) => {
        d.wallpaper = mode
        saveWallpaperMode(mode)
      },
      setCustomUrl: (d, url) => {
        d.customUrl = url.trim()
        saveCustomUrl(d.customUrl)
      },
      setRoll: (d) => {
        d.roll += 1
      },
      setGrassUntil: (d, until) => {
        d.grassUntil = until
      },
    },
  })
}
