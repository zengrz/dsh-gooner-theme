/**
 * The gooner theme definition: the 'gooner' theme id plus its alias-layer
 * token overrides, all resolved against the dark base palette
 * (colorScheme: 'dark' — the presenter keeps body[data-ds-dark-theme] set,
 * so every value below lands on the dark palette's static tokens).
 *
 * The override set covers the complete dark alias layer declared in
 * ui-theme's design-platform.css: every alias the dark palette defines has a
 * gooner value here, so no surface falls back to the default bluish dark
 * palette while the theme is active. Values are literal colors, repeated
 * through the named constants below rather than re-declared per alias.
 *
 * The base background is transparent: the ambient backdrop (the waifu
 * wallpaper + UwU particles) renders behind the app shell, and the frame's
 * transparent base lets it show through at full strength. The sidebar fill
 * stays solid instead, so its controls sit on a readable surface rather
 * than on the animated backdrop.
 */
import type { ThemeDefinition } from '@deepseek-ai/dsh-client-ui-theme/client'

/** Theme id: the setTheme argument and the toggle's selection key. */
export const THEME_ID = 'gooner'

/** Primary pink (brand accent, interactive fills, success). */
const PINK = 'rgb(255, 105, 180)'
/** Pressed/secondary pink (hovering one step below the primary). */
const PINK_DIM = 'rgb(219, 79, 152)'
/** Bright pink (primary-fill hover, trailing highlights). */
const PINK_BRIGHT = 'rgb(255, 150, 205)'
/** Primary text: near-white pink. */
const TEXT = 'rgb(255, 231, 242)'
/** Secondary text. */
const TEXT_SECONDARY = 'rgb(214, 143, 177)'
/** Tertiary text. */
const TEXT_TERTIARY = 'rgb(170, 108, 140)'
/** Caption text. */
const TEXT_CAPTION = 'rgb(128, 80, 106)'
/** Near-black plum (inverted text on brand fills). */
const PLUM = 'rgb(45, 6, 30)'
/** Deep purple-wine surface ramp, darkest first. */
const BG_0 = 'rgb(24, 8, 26)'
const BG_1 = 'rgb(32, 12, 36)'
const BG_2 = 'rgb(42, 16, 48)'
const BG_3 = 'rgb(52, 20, 60)'
const BG_4 = 'rgb(62, 25, 72)'
/** Transparent base surface: lets the ambient backdrop show through at full strength. */
const BG_BASE = 'transparent'
/** Error pair (kept red-pink: the only hue the gooner palette does not reclaim). */
const ERROR = 'rgb(255, 82, 108)'
const ERROR_BRIGHT = 'rgb(255, 130, 150)'
/** Warning pair (kept amber for the same reason). */
const WARN = 'rgb(255, 190, 60)'
const WARN_BRIGHT = 'rgb(255, 220, 120)'
const WARN_LABEL = 'rgb(255, 200, 80)'
/** Scrollbar ramp. */
const SCROLL_1 = 'rgb(70, 28, 66)'
const SCROLL_2 = 'rgb(96, 40, 92)'
const SCROLL_HOVER_1 = 'rgb(106, 46, 102)'
const SCROLL_HOVER_2 = 'rgb(128, 58, 124)'

/** The registered gooner theme definition. */
export const GOONER_THEME: ThemeDefinition = {
  id: THEME_ID,
  colorScheme: 'dark',
  tokens: {
    // Base surfaces (transparent: the ambient backdrop shows through).
    '--dsw-alias-bg-base': BG_BASE,
    '--dsw-alias-bg-layer-1': BG_1,
    '--dsw-alias-bg-layer-2': BG_2,
    '--dsw-alias-bg-layer-3': BG_3,
    '--dsw-alias-bg-module-platform': BG_3,
    '--dsw-alias-bg-multi-select': BG_2,
    '--dsw-alias-bg-overlay': BG_4,
    '--dsw-alias-bg-skeleton': 'rgba(255, 105, 180, 0.08)',
    '--dsw-alias-bg-mask-1': 'rgba(20, 6, 24, 0.5)',
    '--dsw-alias-bg-mask-2': 'rgba(20, 6, 24, 0.2)',
    '--dsw-alias-bg-mask-3': 'rgba(20, 6, 24, 0.48)',
    '--dsw-alias-bg-mask-photo': 'rgba(20, 6, 24, 0.88)',
    '--dsw-alias-bg-mask-drop': 'rgba(32, 12, 36, 0.7)',
    // Borders.
    '--dsw-alias-border-l1': 'rgba(255, 105, 180, 0.1)',
    '--dsw-alias-border-l2': 'rgba(255, 105, 180, 0.22)',
    '--dsw-alias-border-l2-darkmode-thin': 'rgba(255, 105, 180, 0.1)',
    '--dsw-alias-border-l3': 'rgba(255, 105, 180, 0.32)',
    '--dsw-alias-border-l4': 'rgba(255, 105, 180, 0.42)',
    '--dsw-alias-border-inverted': 'rgba(255, 105, 180, 0.1)',
    '--dsw-alias-border-inverted2': 'rgba(255, 105, 180, 0.14)',
    // Brand.
    '--dsw-alias-brand-primary': PINK,
    '--dsw-alias-brand-primary-invert': PLUM,
    '--dsw-alias-brand-text': PINK,
    '--dsw-alias-brand-primary-new-colorprimary-new-color': PINK,
    // Buttons.
    '--dsw-alias-button-primary-fill': PINK,
    '--dsw-alias-button-primary-hover': PINK_BRIGHT,
    '--dsw-alias-button-primary-dimmed': BG_1,
    '--dsw-alias-button-contrast-fill': PINK,
    '--dsw-alias-button-elevated-fill': BG_2,
    '--dsw-alias-button-floating-fill': BG_1,
    '--dsw-alias-button-floating-hover': BG_3,
    '--dsw-alias-button-ghost-active-fill': BG_3,
    '--dsw-alias-button-ghost-active-hover': BG_2,
    '--dsw-alias-button-ghost-active-border': PINK_DIM,
    '--dsw-alias-button-info-fill': PINK_DIM,
    '--dsw-alias-button-info-hover': PINK,
    '--dsw-alias-button-tool-bar-fill-invisible': 'rgba(255, 105, 180, 0.1)',
    '--dsw-alias-button-tool-bar-fill': 'rgba(255, 105, 180, 0.14)',
    '--dsw-alias-button-tool-bar-hover': 'rgba(255, 105, 180, 0.2)',
    // Interactive states.
    '--dsw-alias-interactive-bg-hover': 'rgba(255, 105, 180, 0.06)',
    '--dsw-alias-interactive-bg-hover-solid': BG_3,
    '--dsw-alias-interactive-bg-hover-accent': 'rgba(255, 105, 180, 0.12)',
    '--dsw-alias-interactive-bg-hover-danger': 'rgba(255, 82, 108, 0.15)',
    '--dsw-alias-interactive-bg-active': 'rgba(255, 105, 180, 0.1)',
    // Labels.
    '--dsw-alias-label-primary': TEXT,
    '--dsw-alias-label-primary-bluish': TEXT,
    '--dsw-alias-label-primary-dimmed': PINK_BRIGHT,
    '--dsw-alias-label-primary-foreground': PLUM,
    '--dsw-alias-label-primary-inverted': BG_3,
    '--dsw-alias-label-secondary': TEXT_SECONDARY,
    '--dsw-alias-label-tertiary': TEXT_TERTIARY,
    '--dsw-alias-label-caption': TEXT_CAPTION,
    '--dsw-alias-label-dimmed': BG_4,
    // Markdown surfaces.
    '--dsw-alias-markdown-code-block': BG_0,
    '--dsw-alias-markdown-code-block-banner': BG_1,
    '--dsw-alias-markdown-code-segment-selected': BG_3,
    '--dsw-alias-markdown-code-segment-unselected': BG_0,
    '--dsw-alias-markdown-inline-code': BG_1,
    '--dsw-alias-markdown-placeholder': BG_1,
    '--dsw-alias-markdown-tag': BG_1,
    '--dsw-alias-markdown-citation': BG_3,
    // Scrollbars.
    '--dsw-alias-scrollbar-bg-l1': SCROLL_1,
    '--dsw-alias-scrollbar-bg-l2': SCROLL_2,
    '--dsw-alias-scrollbar-hover-l1': SCROLL_HOVER_1,
    '--dsw-alias-scrollbar-hover-l2': SCROLL_HOVER_2,
    // States.
    '--dsw-alias-state-business-primary': PINK,
    '--dsw-alias-state-business-tertiary': BG_2,
    '--dsw-alias-state-error-primary': ERROR,
    '--dsw-alias-state-error-secondary': ERROR_BRIGHT,
    '--dsw-alias-state-success-primary': PINK,
    '--dsw-alias-state-success-secondary': PINK_BRIGHT,
    '--dsw-alias-state-success-tertiary': BG_2,
    '--dsw-alias-state-warn-primary': WARN,
    '--dsw-alias-state-warn-secondary': WARN_BRIGHT,
    '--dsw-alias-state-warn-tertiary': BG_2,
    '--dsw-alias-state-warn-label': WARN_LABEL,
    // Popovers and transient surfaces.
    '--dsw-alias-toast-bg': BG_2,
    '--dsw-alias-tooltip-bg': BG_3,
    // Feature-specific surfaces.
    '--dsw-specific-bubble': BG_1,
    '--dsw-specific-bubble-highlight': BG_3,
    '--dsw-specific-input-major': BG_1,
    '--dsw-specific-login-input': BG_0,
    '--dsw-specific-menu': BG_3,
    '--dsw-specific-selector': BG_2,
    '--dsw-specific-sidebar-fill': BG_0,
    '--dsw-specific-sidebar-nav-item-active': BG_3,
    '--dsw-specific-sidebar-nav-item-active-accent': BG_4,
    '--dsw-specific-sidebar-nav-item-hover': BG_1,
    '--dsw-specific-tip': BG_3,
  },
}
