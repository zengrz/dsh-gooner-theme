/**
 * Gooner theme plugin, browser half: registers the 'gooner' theme into the
 * theme service (alias-token overrides on the dark base palette), then
 * contributes its four surfaces — the General-section toggle row, the waifu
 * wallpaper row, the UwU quality row, and the frame-wide ambient backdrop —
 * all reading one shared mirror store of the theme snapshot. The mirror
 * fields' only writer is the apply-world 'theme/change' listener; the
 * toggle's inject face routes preference writes back through
 * ctx.theme.setTheme, remembering the preference it replaced so switching
 * off restores it, and the wallpaper/quality/opacity rows' inject faces
 * write their store fields (which persist themselves) and notify the DOM
 * fallback path. The theme registration and every subscription ride the
 * plugin fiber (HMR safety).
 */
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
import type { BoundActions } from '@deepseek-ai/dsh-client-ui-slots'
// Type-only: pulls ctx.theme and the ThemeSnapshot/ThemeDefinition types.
import type { ThemeSnapshot } from '@deepseek-ai/dsh-client-ui-theme/client'
// Type-only: pulls the settings.general.item slot declaration.
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
// Type-only: pulls the shell.backdrop slot declaration.
import type {} from '@deepseek-ai/dsh-client-ui-layout/client'
// Type-only: pulls the locale plugin's Context merge (ctx.locale).
import type {} from '@deepseek-ai/dsh-client-locale/client'
import { GOONER_THEME, THEME_ID } from './gooner-tokens.ts'
import { loadUwuQuality } from './uwu-quality.ts'
import { loadCustomUrl, loadWallpaperMode, notifyGrass, notifyWallpaperChange } from './wallpaper.ts'
import { createGoonerThemeStore, GRASS_MS } from './store.ts'
import type { GoonerRowInjected } from './GoonerRow.tsx'
import { GoonerRow } from './GoonerRow.tsx'
import type { WallpaperRowInjected } from './WallpaperRow.tsx'
import { WallpaperRow } from './WallpaperRow.tsx'
import type { QualityRowInjected } from './QualityRow.tsx'
import { QualityRow } from './QualityRow.tsx'
import { GoonerBackdrop } from './GoonerBackdrop.tsx'
import { mountDomBackdrop, notifyOpacityChange, notifyQualityChange } from './dom-backdrop.ts'
import { en, zh, type GoonerKey } from './locales.ts'

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap {
    /** The Gooner toggle, wallpaper, quality, and grass rows' copy. */
    gooner: GoonerKey
  }
}

/** Dictionary namespace owned by this plugin. */
const NS = 'gooner'

/**
 * Whether the persisted preference is the gooner theme id. The preference
 * union declares only the built-in ids, but the theme service stores any
 * registered id verbatim (its own setTheme widens the union the same way),
 * so the read is a string comparison.
 * @param preference - the persisted preference from a theme snapshot.
 */
const isGoonerPreference = (preference: ThemeSnapshot['preference']): boolean =>
  (preference as string) === THEME_ID

/** Required services: theme (register + snapshots), slots, and copy. */
export const inject = ['slots', 'theme', 'locale']

/**
 * Client plugin body: theme registration, dictionary, mirror store, and the
 * four slot entries.
 * @param ctx - client root context.
 */
export function apply(ctx: ClientContext): void {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'ui-gooner-theme: dictionaries')

  const store = createGoonerThemeStore(loadUwuQuality(), loadWallpaperMode(), loadCustomUrl())
  // One shared store behind every entry: whichever entry's bound actions
  // sync last writes the same underlying state, so a single binding suffices.
  let bound: BoundActions<typeof store> | undefined
  // The preference this plugin replaced; switching off restores it.
  let restoreTo: string | undefined

  const sync = (snapshot: ThemeSnapshot): void => {
    bound?.sync(isGoonerPreference(snapshot.preference), snapshot.active.id === THEME_ID, snapshot.revision)
  }
  ctx.effect(() => ctx.on('theme/change', sync), 'ui-gooner-theme: theme sync')

  // Registration emits theme/change synchronously; disposal resets the
  // preference when gooner was active (the service's own guarantee).
  ctx.effect(() => ctx.theme.register(GOONER_THEME), 'ui-gooner-theme: theme registration')

  const rowInject = (actions: BoundActions<typeof store>): GoonerRowInjected => {
    bound = actions
    // Seal the pre-binding window: replay the current snapshot once.
    sync(ctx.theme.getTheme())
    return {
      setGooner: (on) => {
        const preference = ctx.theme.getTheme().preference
        if (on) {
          if (!isGoonerPreference(preference)) restoreTo = preference
          ctx.theme.setTheme(THEME_ID)
        } else {
          ctx.theme.setTheme(restoreTo ?? 'system')
        }
      },
      setOpacity: (opacity) => {
        actions.setOpacity(opacity)
        // Notify the DOM fallback (non-React path) to update its veil.
        notifyOpacityChange()
      },
      touchGrass: () => {
        actions.setGrassUntil(Date.now() + GRASS_MS)
        // Notify the DOM fallback (non-React path) to flash its overlay.
        notifyGrass()
      },
    }
  }

  const wallpaperInject = (actions: BoundActions<typeof store>): WallpaperRowInjected => {
    bound = actions
    sync(ctx.theme.getTheme())
    return {
      setWallpaper: (mode) => {
        actions.setWallpaper(mode)
        // Notify the DOM fallback (non-React path) to re-evaluate its wallpaper.
        notifyWallpaperChange()
      },
      setCustomUrl: (url) => {
        actions.setCustomUrl(url)
        // Notify the DOM fallback (non-React path) to re-evaluate its wallpaper.
        notifyWallpaperChange()
      },
      nextWaifu: () => {
        actions.setRoll()
        // Notify the DOM fallback (non-React path) to roll its roulette too.
        notifyWallpaperChange()
      },
    }
  }

  const qualityInject = (actions: BoundActions<typeof store>): QualityRowInjected => {
    bound = actions
    sync(ctx.theme.getTheme())
    return {
      setQuality: (quality) => {
        actions.setQuality(quality)
        // Notify the DOM fallback (non-React path) to rebuild its engine.
        notifyQualityChange()
      },
    }
  }

  const backdropInject = (actions: BoundActions<typeof store>): Record<string, never> => {
    bound = actions
    sync(ctx.theme.getTheme())
    return {}
  }

  ctx.slots.inject('settings.general.item', () => ctx.slots.register({
    name: 'settings.general.item',
    id: 'gooner',
    // Order 13 keeps the gooner rows flush under the matrix theme rows
    // (11/12) so the theme cluster reads as one block instead of being
    // split by later-registered General rows (e.g. the composer-enter row
    // at order 20).
    order: 13,
    store,
    locale: NS,
    inject: rowInject,
  }, GoonerRow))

  ctx.slots.inject('settings.general.item', () => ctx.slots.register({
    name: 'settings.general.item',
    id: 'gooner-wallpaper',
    order: 14,
    store,
    locale: NS,
    inject: wallpaperInject,
  }, WallpaperRow))

  ctx.slots.inject('settings.general.item', () => ctx.slots.register({
    name: 'settings.general.item',
    id: 'gooner-uwu-quality',
    order: 15,
    store,
    locale: NS,
    inject: qualityInject,
  }, QualityRow))

  ctx.slots.inject('shell.backdrop', () => ctx.slots.register({
    name: 'shell.backdrop',
    id: 'gooner-cave',
    order: 0,
    store,
    locale: NS,
    inject: backdropInject,
  }, GoonerBackdrop))

  // Fallback for harnesses that predate the 'shell.backdrop' slot: the inject
  // above is a deferred wait that never fires when the slot is undeclared, so
  // the backdrop is silently dropped. After synchronous boot settles
  // (setTimeout 0), check whether the slot was declared; if not, mount a
  // fixed layer behind the app root driving the same stack. The effect's
  // disposer cleans up the timer, the fallback layer, and the engine on
  // plugin unload.
  ctx.effect(() => {
    let disposed = false
    let fallbackDispose: (() => void) | undefined
    const timer = setTimeout(() => {
      if (disposed || ctx.slots.spec('shell.backdrop') !== undefined) return
      fallbackDispose = mountDomBackdrop(ctx)
    }, 0)
    return () => {
      disposed = true
      clearTimeout(timer)
      fallbackDispose?.()
    }
  }, 'ui-gooner-theme: dom fallback backdrop')
}
