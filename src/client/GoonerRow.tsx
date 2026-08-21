/**
 * Gooner theme preference row registered into the General section item slot
 * directly under the Appearance row: title + one switch toggle + an opacity
 * slider + the touch-grass button. Selection follows the persisted
 * preference (never the resolved active theme) and mirrors the Appearance
 * row's structure; switching on remembers the previous preference in the
 * apply closure and restores it when switched off. The slider and the grass
 * button render only while the theme is on. Copy rides the standard locale
 * seat.
 */
import clsx from 'clsx'
import type { PropsLocale, PropsRuntime, PropsStore } from '@deepseek-ai/dsh-client-ui-slots'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import type { createGoonerThemeStore } from './store.ts'
import css from './GoonerRow.module.css'

/** Injected business face: the preference, opacity, and grass writes (t rides the standard locale seat). */
export interface GoonerRowInjected {
  /** Switch the gooner preference on (restoring later) or off. */
  setGooner: (on: boolean) => void
  /** Set the goon-cave veil opacity (0..1), persisted to localStorage. */
  setOpacity: (opacity: number) => void
  /** Flash the touch-grass takeover overlay. */
  touchGrass: () => void
}

/** Full component props: runtime share + store share + locale seat + injected face. */
export type GoonerRowComponentProps =
  PropsRuntime<'settings.general.item'> & PropsStore<ReturnType<typeof createGoonerThemeStore>>
  & PropsLocale<'gooner'> & GoonerRowInjected

/**
 * Render the Gooner theme row with toggle + opacity slider + touch-grass
 * button.
 * @param props - composed slot props.
 * @returns the row element tree.
 */
export function GoonerRow({ t, setGooner, setOpacity, touchGrass, useStore }: GoonerRowComponentProps) {
  const on = useStore(s => s.preference)
  const opacity = useStore(s => s.opacity)
  return (
    <div className={css.group}>
      <div className={css.title}>{t('gooner.title')}</div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        className={clsx(css.toggle, on && css.on)}
        onClick={() => { setGooner(!on) }}
      >
        <span className={css.knob} aria-hidden="true" />
        <span className={css.state}>{t(on ? 'gooner.on' : 'gooner.off')}</span>
      </button>
      {on && (
        <>
          <div className={css.opacityRow}>
            <span className={css.opacityLabel}>{t('gooner.opacity')}</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={opacity}
              className={css.slider}
              onChange={(e) => { setOpacity(Number.parseFloat(e.target.value)) }}
            />
          </div>
          <button type="button" className={css.grassButton} onClick={touchGrass}>
            🌿 {t('gooner.grass')}
          </button>
        </>
      )}
    </div>
  )
}
