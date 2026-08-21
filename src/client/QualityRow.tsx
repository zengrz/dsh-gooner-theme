/**
 * UwU quality preference row registered into the General section item slot
 * directly under the wallpaper row: title + three level buttons (Full send /
 * Edging / Off). The row renders only while the resolved active theme is
 * gooner — the particles run only then, so its tunable is contextual and
 * the rest of the settings stay clean. Selection reads the mirror store's
 * quality; the injected write updates the store and persists the level
 * (the inject closure owns persistence, mirroring how setGooner owns the
 * theme-preference write). Copy rides the standard locale seat.
 */
import clsx from 'clsx'
import type { PropsLocale, PropsRuntime, PropsStore } from '@deepseek-ai/dsh-client-ui-slots'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import { UWU_QUALITIES, type UwuQuality } from './uwu-quality.ts'
import type { GoonerKey } from './locales.ts'
import type { createGoonerThemeStore } from './store.ts'
import css from './QualityRow.module.css'

/** Injected business face: the quality write (t rides the standard locale seat). */
export interface QualityRowInjected {
  /** Set the UwU particle level (persisted by the apply-world inject closure). */
  setQuality: (quality: UwuQuality) => void
}

/** Full component props: runtime share + store share + locale seat + injected face. */
export type QualityRowComponentProps =
  PropsRuntime<'settings.general.item'> & PropsStore<ReturnType<typeof createGoonerThemeStore>>
  & PropsLocale<'gooner'> & QualityRowInjected

/** Level buttons in row order. */
const LEVELS: readonly { id: UwuQuality; labelKey: GoonerKey }[] = [
  { id: 'full', labelKey: 'gooner.quality.full' },
  { id: 'lite', labelKey: 'gooner.quality.lite' },
  { id: 'off', labelKey: 'gooner.quality.off' },
]

/**
 * Render the UwU quality row.
 * @param props - composed slot props.
 * @returns the row element tree, or null while gooner is not the active theme.
 */
export function QualityRow({ t, setQuality, useStore }: QualityRowComponentProps) {
  const active = useStore(s => s.active)
  const quality = useStore(s => s.quality)
  if (!active) return null
  return (
    <div className={css.group}>
      <div className={css.title}>{t('gooner.quality.title')}</div>
      <div className={css.levels}>
        {UWU_QUALITIES.map(id => {
          const labelKey = LEVELS.find(entry => entry.id === id)?.labelKey
          if (labelKey === undefined) return null
          return (
            <button
              key={id}
              type="button"
              className={clsx(css.level, quality === id && css.selected)}
              aria-pressed={quality === id}
              onClick={() => { setQuality(id) }}
            >
              {t(labelKey)}
            </button>
          )
        })}
      </div>
    </div>
  )
}
