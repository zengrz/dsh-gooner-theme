/**
 * Waifu wallpaper row registered into the General section item slot directly
 * under the Gooner theme row: title + four source pills (Waifu roulette /
 * Sakura gradient / Custom URL / Off), a URL input while Custom is
 * selected, and a Next-waifu button while the roulette is selected. The row
 * renders only while the resolved active theme is gooner — the wallpaper
 * shows only then, so its tunable is contextual and the rest of the
 * settings stay clean. Selection reads the mirror store's wallpaper mode;
 * the injected writes update the store and persist the preference (the
 * inject closure owns persistence, mirroring how setGooner owns the
 * theme-preference write). Copy rides the standard locale seat.
 */
import clsx from 'clsx'
import type { PropsLocale, PropsRuntime, PropsStore } from '@deepseek-ai/dsh-client-ui-slots'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import { WALLPAPER_MODES, type WallpaperMode } from './wallpaper.ts'
import type { GoonerKey } from './locales.ts'
import type { createGoonerThemeStore } from './store.ts'
import css from './WallpaperRow.module.css'

/** Injected business face: the wallpaper writes (t rides the standard locale seat). */
export interface WallpaperRowInjected {
  /** Set the wallpaper source (persisted by the apply-world inject closure). */
  setWallpaper: (mode: WallpaperMode) => void
  /** Set the custom wallpaper URL (persisted by the apply-world inject closure). */
  setCustomUrl: (url: string) => void
  /** Roll the waifu roulette one step. */
  nextWaifu: () => void
}

/** Full component props: runtime share + store share + locale seat + injected face. */
export type WallpaperRowComponentProps =
  PropsRuntime<'settings.general.item'> & PropsStore<ReturnType<typeof createGoonerThemeStore>>
  & PropsLocale<'gooner'> & WallpaperRowInjected

/** Mode pills in row order. */
const MODES: readonly { id: WallpaperMode; labelKey: GoonerKey }[] = [
  { id: 'waifu', labelKey: 'gooner.wallpaper.waifu' },
  { id: 'gradient', labelKey: 'gooner.wallpaper.gradient' },
  { id: 'custom', labelKey: 'gooner.wallpaper.custom' },
  { id: 'off', labelKey: 'gooner.wallpaper.off' },
]

/**
 * Render the waifu wallpaper row.
 * @param props - composed slot props.
 * @returns the row element tree, or null while gooner is not the active theme.
 */
export function WallpaperRow({ t, setWallpaper, setCustomUrl, nextWaifu, useStore }: WallpaperRowComponentProps) {
  const active = useStore(s => s.active)
  const wallpaper = useStore(s => s.wallpaper)
  const customUrl = useStore(s => s.customUrl)
  if (!active) return null
  return (
    <div className={css.group}>
      <div className={css.title}>{t('gooner.wallpaper.title')}</div>
      <div className={css.modes}>
        {WALLPAPER_MODES.map(mode => {
          const labelKey = MODES.find(entry => entry.id === mode)?.labelKey
          if (labelKey === undefined) return null
          return (
            <button
              key={mode}
              type="button"
              className={clsx(css.mode, wallpaper === mode && css.selected)}
              aria-pressed={wallpaper === mode}
              onClick={() => { setWallpaper(mode) }}
            >
              {t(labelKey)}
            </button>
          )
        })}
      </div>
      {wallpaper === 'custom' && (
        <div className={css.urlRow}>
          <span className={css.urlLabel}>{t('gooner.wallpaper.url')}</span>
          <input
            type="url"
            className={css.urlInput}
            value={customUrl}
            placeholder="https://…"
            onChange={(e) => { setCustomUrl(e.target.value) }}
          />
        </div>
      )}
      {wallpaper === 'waifu' && (
        <button type="button" className={css.nextButton} onClick={nextWaifu}>
          ♡ {t('gooner.wallpaper.next')}
        </button>
      )}
    </div>
  )
}
