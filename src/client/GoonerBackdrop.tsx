/**
 * The ambient gooner backdrop: a frame-wide, click-through entry in the
 * 'shell.backdrop' list slot that renders only while the resolved active
 * theme is gooner. The backdrop layer sits BELOW every column, so it never
 * paints over content. From bottom to top the entry stacks: the static
 * sakura gradient, the waifu wallpaper image (when the selected source
 * yields one), the UwU particle canvas, and a translucent veil — the layer
 * between the app content and the backdrop, dimming it wherever the theme's
 * surfaces are translucent or transparent. The veil opacity is
 * user-controlled via the store slider. A session goon-streak caption
 * sits in the bottom-right corner, and the touch-grass takeover flashes
 * over everything when the toggle row's button fires.
 *
 * Under prefers-reduced-motion the particle canvas and the wallpaper
 * auto-rotation are skipped (the static wallpaper and the palette stay);
 * the UwU quality level from the mirror store selects the engine's effort:
 * 'full' runs the reference effect, 'lite' the reduced-effort knobs, and
 * 'off' renders no canvas. The entry owns the canvas and the UwuEngine
 * lifetime — activation, fetch, resize forwarding, and disposal ride the
 * component effects; the active fact arrives through the shared mirror
 * store.
 */
import { useEffect, useRef, useState } from 'react'
import type { PropsLocale, PropsRuntime, PropsStore } from '@deepseek-ai/dsh-client-ui-slots'
import type {} from '@deepseek-ai/dsh-client-ui-layout/client'
import type { createGoonerThemeStore } from './store.ts'
import { UwuEngine } from './uwu-engine.ts'
import { fetchWaifuUrl } from './wallpaper.ts'
import css from './GoonerBackdrop.module.css'

/** Whether the environment asks for reduced motion (missing matchMedia = no). */
export function prefersReducedMotion(): boolean {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Waifu roulette auto-rotation period (ms). */
const ROTATE_MS = 10 * 60_000

/** Full component props: runtime share + store share + locale seat (the entry injects nothing). */
export type GoonerBackdropProps =
  PropsRuntime<'shell.backdrop'> & PropsStore<ReturnType<typeof createGoonerThemeStore>>
  & PropsLocale<'gooner'>

/**
 * Format a second count as m:ss (h:mm:ss past an hour).
 * @param total - seconds elapsed.
 * @returns the formatted duration.
 */
function formatGoonTime(total: number): string {
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  const mm = m.toString().padStart(2, '0')
  const ss = s.toString().padStart(2, '0')
  return h > 0 ? h + ':' + mm + ':' + ss : mm + ':' + ss
}

/**
 * Render the wallpaper + particle canvas + veil + streak caption (+ grass
 * takeover), or nothing while gooner is inactive. The veil opacity follows
 * the store.
 * @param props - composed slot props.
 * @returns the backdrop element tree.
 */
export function GoonerBackdrop({ t, useStore }: GoonerBackdropProps) {
  const active = useStore(s => s.active)
  const quality = useStore(s => s.quality)
  const opacity = useStore(s => s.opacity)
  const wallpaper = useStore(s => s.wallpaper)
  const customUrl = useStore(s => s.customUrl)
  const roll = useStore(s => s.roll)
  const grassUntil = useStore(s => s.grassUntil)
  const startedAt = useStore(s => s.startedAt)
  // Environment fact read once per mount (like the frame's viewport width).
  const [reduced] = useState(prefersReducedMotion)
  // Local auto-rotation tick; store.roll (the Next-waifu button) adds on top.
  const [pic, setPic] = useState(0)
  // The resolved wallpaper image URL (null = gradient only).
  const [url, setUrl] = useState<string | null>(null)
  // Wall-clock tick for the streak caption and the grass takeover deadline.
  const [now, setNow] = useState(() => Date.now())
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  // Resolve the wallpaper image URL for the active source. The 'waifu'
  // roulette refetches on every roll (button + auto-rotation tick); a fetch
  // failure keeps the previous image (the gradient always sits underneath).
  useEffect(() => {
    let cancelled = false
    if (!active || wallpaper === 'off' || wallpaper === 'gradient') {
      setUrl(null)
      return
    }
    if (wallpaper === 'custom') {
      setUrl(customUrl.length > 0 ? customUrl : null)
      return
    }
    const controller = new AbortController()
    void fetchWaifuUrl(controller.signal).then(next => {
      if (!cancelled) setUrl(next)
    })
    return () => {
      cancelled = true
      controller.abort()
    }
  }, [active, wallpaper, customUrl, roll, pic])

  // Waifu roulette auto-rotation (skipped under reduced motion).
  useEffect(() => {
    if (!active || wallpaper !== 'waifu' || reduced) return
    const timer = setInterval(() => { setPic(p => p + 1) }, ROTATE_MS)
    return () => { clearInterval(timer) }
  }, [active, wallpaper, reduced])

  // One-second wall clock while active (streak caption + grass deadline).
  useEffect(() => {
    if (!active) return
    const timer = setInterval(() => { setNow(Date.now()) }, 1000)
    return () => { clearInterval(timer) }
  }, [active])

  // The UwU particle engine: mounted while active, motion allowed, and the
  // quality level is not 'off'; resize forwarding and disposal ride the
  // effect teardown.
  useEffect(() => {
    if (!active || reduced || quality === 'off') return
    const canvas = canvasRef.current
    /* v8 ignore next -- active renders the canvas in the same commit, so the ref is attached by effect time */
    if (canvas === null) return
    const engine = new UwuEngine(canvas, quality)
    engine.start()
    const onResize = (): void => { engine.resize() }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      engine.dispose()
    }
  }, [active, reduced, quality])

  if (!active) return null
  const grass = grassUntil > now
  const goonSeconds = startedAt > 0 ? Math.max(0, Math.floor((now - startedAt) / 1000)) : 0
  return (
    <div className={css.layer}>
      <div className={css.wallpaper}>
        <div className={css.gradient} />
        {url !== null && (
          <img key={url} src={url} className={css.image} alt="" aria-hidden="true" />
        )}
      </div>
      {!reduced && quality !== 'off' && (
        <canvas ref={canvasRef} className={css.canvas} aria-hidden="true" />
      )}
      {/* The translucent layer between the app content (above) and the
          backdrop (below): it dims the backdrop without touching the
          content. The opacity is user-controlled via the store slider. */}
      <div
        className={css.veil}
        aria-hidden="true"
        style={{ backgroundColor: 'rgba(28, 8, 40, ' + opacity + ')' }}
      />
      {goonSeconds > 0 && (
        <div className={css.streak} aria-hidden="true">
          ♡ {t('gooner.streak')} {formatGoonTime(goonSeconds)} ♡
        </div>
      )}
      {grass && (
        <div className={css.grass} aria-hidden="true">
          <span className={css.grassText}>{t('gooner.grass.overlay')}</span>
          <span className={css.grassField}>🌿🌱🍀☘️🌾🌿🌱🍀☘️🌾🌿🌱🍀</span>
        </div>
      )}
    </div>
  )
}
