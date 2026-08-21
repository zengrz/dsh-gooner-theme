/**
 * Direct-DOM fallback backdrop for harnesses that predate the
 * 'shell.backdrop' slot (the ambient backdrop slot landed in a later dsh
 * release than the one this plugin may be installed against). When the slot
 * is undeclared, the plugin's slots.inject('shell.backdrop', …) callback
 * never fires — the registration is silently dropped — so this module
 * mounts the same stack (gradient + waifu wallpaper + UwuEngine canvas +
 * veil + grass takeover) behind the app root via a fixed, click-through
 * layer instead.
 *
 * The layer mirrors the slot-based GoonerBackdrop's structure and reuses
 * the same engine, the same prefers-reduced-motion gate, the same
 * theme-active condition, and the same quality level. Veil opacity, quality,
 * and wallpaper source are read from localStorage and updated on 'storage' /
 * custom events so the settings rows stay live on this path too (the grass
 * overlay text is hardcoded English — this path has no locale seat). The
 * disposer removes the layer, the promoted-<style> tag, the timers, and the
 * engine; the caller (the plugin's apply closure) runs it from a
 * setTimeout(0) that fires after synchronous boot so ui-layout has already
 * declared its slots (or not) by the time the check runs.
 */
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
import { THEME_ID } from './gooner-tokens.ts'
import { loadUwuQuality, type UwuQuality } from './uwu-quality.ts'
import { GRASS_EVENT, WALLPAPER_EVENT, fetchWaifuUrl, loadCustomUrl, loadWallpaperMode, type WallpaperMode } from './wallpaper.ts'
import { GRASS_MS, OPACITY_STORAGE_KEY } from './store.ts'
import { UwuEngine } from './uwu-engine.ts'
import { prefersReducedMotion } from './GoonerBackdrop.tsx'

/** Custom event the store dispatches on opacity write (for same-tab updates). */
const OPACITY_EVENT = 'dsh-gooner-theme:opacity'
/** Custom event dispatched on uwu quality write (for same-tab updates). */
const QUALITY_EVENT = 'dsh-gooner-theme:quality'
/** Waifu roulette auto-rotation period (ms), matching GoonerBackdrop. */
const ROTATE_MS = 10 * 60_000

/** Read the persisted opacity, clamped to [0, 1]; default 0.55. */
function readOpacity(): number {
  if (typeof localStorage === 'undefined') return 0.55
  const raw = localStorage.getItem(OPACITY_STORAGE_KEY)
  if (raw === null) return 0.55
  const v = Number.parseFloat(raw)
  return Number.isNaN(v) ? 0.55 : Math.max(0, Math.min(1, v))
}

/** The sakura-night gradient backing every wallpaper source (offline fallback). */
const GRADIENT_BACKGROUND = 'radial-gradient(120% 90% at 15% 10%, rgba(255, 105, 180, 0.32), transparent 60%),'
  + ' radial-gradient(130% 100% at 85% 90%, rgba(150, 80, 255, 0.3), transparent 55%),'
  + ' linear-gradient(160deg, rgb(38, 12, 46) 0%, rgb(24, 8, 26) 55%, rgb(30, 10, 38) 100%)'

/**
 * Mount a fixed-position backdrop behind the app root, driving the same
 * UwuEngine as the slot-based GoonerBackdrop. The layer is click-through and
 * sits at z-index 0; a companion <style> promotes '#root' to z-index 1 so
 * the backdrop stays behind every column. The veil opacity, quality level,
 * and wallpaper source follow the persisted values (and live-update from
 * the settings rows); the waifu roulette auto-rotates; the grass takeover
 * flashes on the toggle row's button. The disposer removes all of it and
 * stops the rAF loop.
 * @param ctx - client root context (for theme snapshots).
 * @returns disposer that tears down the layer and the engine.
 */
export function mountDomBackdrop(ctx: ClientContext): () => void {
  if (prefersReducedMotion()) return () => {}

  const layer = document.createElement('div')
  layer.setAttribute('aria-hidden', 'true')
  layer.style.cssText = 'position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden'

  const gradient = document.createElement('div')
  gradient.style.cssText = 'position:absolute;inset:0;background:' + GRADIENT_BACKGROUND

  const image = document.createElement('img')
  image.alt = ''
  image.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 20%;display:none;filter:brightness(0.9) saturate(1.15)'

  const canvas = document.createElement('canvas')
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'

  const veil = document.createElement('div')
  veil.style.cssText = 'position:absolute;inset:0'
  veil.style.backgroundColor = 'rgba(28, 8, 40, ' + readOpacity() + ')'

  const grass = document.createElement('div')
  grass.setAttribute('aria-hidden', 'true')
  grass.style.cssText = 'position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(16, 88, 38, 0.94)'
  const grassText = document.createElement('span')
  grassText.textContent = 'GO TOUCH GRASS'
  grassText.style.cssText = 'font-size:48px;font-weight:700;letter-spacing:0.08em;color:rgb(180, 255, 200);text-shadow:0 2px 12px rgba(0, 0, 0, 0.4)'
  const grassField = document.createElement('span')
  grassField.textContent = '🌿🌱🍀☘️🌾🌿🌱🍀☘️🌾🌿🌱🍀'
  grassField.style.cssText = 'position:absolute;left:0;right:0;bottom:0;height:30%;font-size:42px;letter-spacing:18px;text-align:center'
  grass.append(grassText, grassField)

  layer.append(gradient, image, canvas, veil, grass)
  document.body.prepend(layer)

  // Promote the app root above the fixed canvas so the backdrop stays behind
  // content. The dsh web shell mounts into <div id="root"> (apps/web/index.html).
  const promoted = document.createElement('style')
  promoted.textContent = 'body > #root{position:relative;z-index:1}'
  document.head.append(promoted)

  let engine: UwuEngine | null = null
  let quality: UwuQuality = loadUwuQuality()
  let active = false
  let grassTimer: ReturnType<typeof setTimeout> | undefined
  let rotationTimer: ReturnType<typeof setInterval> | undefined

  // Live-update the veil opacity when the slider moves (same tab via custom
  // event, cross-tab via storage event).
  const onOpacity = (): void => {
    veil.style.backgroundColor = 'rgba(28, 8, 40, ' + readOpacity() + ')'
  }
  window.addEventListener(OPACITY_EVENT, onOpacity)
  window.addEventListener('storage', onOpacity)

  // Engine start/stop per (theme-active, quality) — the only engine owners.
  const sync = (): void => {
    active = ctx.theme.getTheme().active.id === THEME_ID
    layer.style.display = active ? 'block' : 'none'
    if (active && quality !== 'off' && engine === null) {
      engine = new UwuEngine(canvas, quality)
      engine.start()
    } else if ((!active || quality === 'off') && engine !== null) {
      engine.dispose()
      engine = null
    }
  }
  sync()

  // Live-update the engine when the quality row writes (same tab via custom
  // event, cross-tab via storage event).
  const onQuality = (): void => {
    quality = loadUwuQuality()
    sync()
  }
  window.addEventListener(QUALITY_EVENT, onQuality)
  window.addEventListener('storage', onQuality)

  // Wallpaper source: gradient always sits underneath; 'waifu' fetches a
  // random SFW image (failures keep the previous one), 'custom' uses the
  // persisted URL, and 'off'/'gradient' hide the image.
  const applyWallpaper = (): void => {
    const mode: WallpaperMode = loadWallpaperMode()
    if (mode === 'waifu') {
      void fetchWaifuUrl().then(url => {
        if (url === null) return
        image.src = url
        image.style.display = 'block'
      })
      return
    }
    if (mode === 'custom') {
      const custom = loadCustomUrl()
      if (custom.length === 0) {
        image.removeAttribute('src')
        image.style.display = 'none'
      } else {
        image.src = custom
        image.style.display = 'block'
      }
      return
    }
    image.removeAttribute('src')
    image.style.display = 'none'
  }
  applyWallpaper()
  window.addEventListener(WALLPAPER_EVENT, applyWallpaper)
  window.addEventListener('storage', applyWallpaper)

  // Waifu roulette auto-rotation (only while the theme is active).
  rotationTimer = setInterval(() => {
    if (active && loadWallpaperMode() === 'waifu') applyWallpaper()
  }, ROTATE_MS)

  // Touch-grass takeover: flash the overlay for GRASS_MS on the button event.
  const onGrass = (): void => {
    grass.style.display = 'flex'
    clearTimeout(grassTimer)
    grassTimer = setTimeout(() => {
      grass.style.display = 'none'
    }, GRASS_MS)
  }
  window.addEventListener(GRASS_EVENT, onGrass)

  const offTheme = ctx.on('theme/change', sync)
  const onResize = (): void => { engine?.resize() }
  window.addEventListener('resize', onResize)

  return () => {
    clearInterval(rotationTimer)
    clearTimeout(grassTimer)
    window.removeEventListener('resize', onResize)
    window.removeEventListener(OPACITY_EVENT, onOpacity)
    window.removeEventListener(QUALITY_EVENT, onQuality)
    window.removeEventListener(WALLPAPER_EVENT, applyWallpaper)
    window.removeEventListener(GRASS_EVENT, onGrass)
    window.removeEventListener('storage', onOpacity)
    window.removeEventListener('storage', onQuality)
    window.removeEventListener('storage', applyWallpaper)
    offTheme()
    engine?.dispose()
    layer.remove()
    promoted.remove()
  }
}

/** Dispatch the custom event so the DOM fallback updates its veil on slider change. */
export function notifyOpacityChange(): void {
  window.dispatchEvent(new Event(OPACITY_EVENT))
}

/** Dispatch the custom event so the DOM fallback rebuilds its engine on quality change. */
export function notifyQualityChange(): void {
  window.dispatchEvent(new Event(QUALITY_EVENT))
}
