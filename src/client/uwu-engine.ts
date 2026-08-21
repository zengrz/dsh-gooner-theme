/**
 * The UwU ambient engine: a requestAnimationFrame loop painting the gooner
 * theme's backdrop particle field — hearts, sparkles, and weeb chips
 * ('uwu', 'nya~', 'senpai', ...) drifting up from the bottom of the frame
 * with a sine sway, fading in on entry and out at the top. At 'full'
 * quality the cursor startles nearby particles (a soft repel inside a
 * 90px radius); 'lite' halves the particle density, drops the chips and
 * the cursor interaction, and keeps the cheap signature effect (the
 * rising hearts). The canvas paints transparent so the wallpaper layer
 * underneath stays visible.
 *
 * Performance: the engine owns the rAF lifetime, the cursor listener, and
 * the per-resize relayout; the component owns construction, activation,
 * resize forwarding, and disposal.
 */
import type { UwuQuality } from './uwu-quality.ts'

/** Shape glyphs: hearts and sparkles. */
const SHAPES = ['♥', '♡', '✦', '✧', '✿', '🌸']
/** Weeb chips (dropped at 'lite'). */
const CHIPS = ['uwu', 'nya~', 'senpai', 'ara ara~', 'notice me', 'kawaii', 'sugoi', 'daisuki', '(◕‿◕)', '₍ᐢ. .ᐢ₎', 'UwU', 'OwO', 'moe']
/** Pink/purple/white fill templates. */
const COLORS = ['255, 120, 190', '255, 168, 214', '224, 146, 255', '255, 235, 245']
/** Chance a newly spawned particle is a chip (full quality only). */
const CHIP_CHANCE = 0.22
/** Cursor repel radius in px. */
const REPEL_RADIUS = 90
/** Cursor repel strength. */
const REPEL_STRENGTH = 0.55
/** Horizontal sway frequency range (radians per frame). */
const SWAY_FREQ_MIN = 0.008
const SWAY_FREQ_MAX = 0.02
/** Horizontal sway amplitude range (px per frame). */
const SWAY_AMP_MIN = 0.3
const SWAY_AMP_MAX = 1.2
/** Vertical speed range (px per frame, 60fps reference). */
const VY_MIN = 0.5
const VY_MAX = 1.8
/** Below this y the particle is dead. */
const DEAD_Y = -60

/**
 * Render-effort knobs derived from the uwu quality level: particle density,
 * weeb chips, and cursor interaction.
 */
interface QualityKnobs {
  /** Divide viewport width by this for the target particle count. */
  density: number
  /** Whether particles repel from the cursor. */
  interactive: boolean
  /** Whether newly spawned particles may be weeb chips. */
  chips: boolean
}

/** The faithful effect (the default level). */
const FULL_KNOBS: QualityKnobs = { density: 18, interactive: true, chips: true }
/** The reduced-effort level: halved density, no chips, no cursor interaction. */
const LITE_KNOBS: QualityKnobs = { density: 38, interactive: false, chips: false }
/**
 * Knobs per level. 'off' never reaches the engine (the backdrop entry gates
 * it), but maps defensively to the lite knobs if constructed anyway.
 */
const KNOBS: Record<UwuQuality, QualityKnobs> = { full: FULL_KNOBS, lite: LITE_KNOBS, off: LITE_KNOBS }

/** Pick one random element from an array. */
function pick<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

/** One rising particle with its sway, velocity, and glyph. */
interface UwuParticle {
  /** Current position (CSS px). */
  x: number
  y: number
  /** Horizontal repel velocity (decays every frame). */
  vx: number
  /** Vertical velocity this frame. */
  vy: number
  /** The particle's resting vertical velocity (vy relaxes back to it). */
  baseVy: number
  /** Sway parameters. */
  swayAmp: number
  swayFreq: number
  swayPhase: number
  /** The drawn glyph. */
  glyph: string
  /** Whether the glyph is a weeb chip (different font size). */
  isChip: boolean
  /** RGB fill template ('r, g, b'). */
  color: string
  /** Font size in px. */
  size: number
  /** The y the particle spawned at (travel distance = spawnY - y). */
  spawnY: number
}

/** The UwU ambient engine; one instance per mounted backdrop canvas. */
export class UwuEngine {
  private readonly canvas: HTMLCanvasElement
  private readonly ctx: CanvasRenderingContext2D | null
  /** Render-effort knobs for the active quality level. */
  private readonly knobs: QualityKnobs
  private particles: UwuParticle[] = []
  private frame: number | null = null
  /** Frame counter driving the sine sway. */
  private tick = 0
  /** Cursor position (interactive levels only). */
  private cursorX = 0
  private cursorY = 0
  private cursorActive = false

  /**
   * @param canvas - the backdrop canvas; a null 2D context (jsdom without the
   * canvas backend) leaves the engine inert rather than throwing.
   * @param quality - the uwu quality level driving the render-effort knobs.
   */
  constructor(canvas: HTMLCanvasElement, quality: UwuQuality = 'full') {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.knobs = KNOBS[quality]
  }

  /** Start the animation loop and (at interactive levels) the cursor listener; a second start while running is a no-op. */
  start(): void {
    if (this.ctx === null || this.frame !== null) return
    this.layout()
    if (this.knobs.interactive) {
      window.addEventListener('mousemove', this.onMouseMove)
    }
    this.frame = requestAnimationFrame(this.step)
  }

  /** Re-layout after the canvas box changed size (particles clamp to the new width). */
  resize(): void {
    if (this.ctx === null) return
    this.layout()
  }

  /** Stop the animation loop and the cursor listener (the component's teardown path). */
  dispose(): void {
    if (this.frame !== null) {
      cancelAnimationFrame(this.frame)
      this.frame = null
    }
    window.removeEventListener('mousemove', this.onMouseMove)
  }

  /** Track the cursor (interactive levels only). */
  private readonly onMouseMove = (event: MouseEvent): void => {
    this.cursorX = event.clientX
    this.cursorY = event.clientY
    this.cursorActive = true
  }

  /** Recompute the canvas backing size (DPR-capped) and clamp existing particles. */
  private layout(): void {
    const width = this.canvas.clientWidth
    const height = this.canvas.clientHeight
    const dpr = Math.min(typeof devicePixelRatio === 'number' && devicePixelRatio > 0 ? devicePixelRatio : 1, 2)
    this.canvas.width = Math.max(1, Math.round(width * dpr))
    this.canvas.height = Math.max(1, Math.round(height * dpr))
    this.ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
    for (const p of this.particles) {
      if (p.x > width) p.x = width
    }
  }

  /** Spawn one particle pre-distributed along its travel so a fresh mount fills instantly. */
  private spawn(height: number, width: number): void {
    const spawnY = height + 30
    const isChip = this.knobs.chips && Math.random() < CHIP_CHANCE
    this.particles.push({
      x: Math.random() * width,
      y: spawnY - Math.random() * (height + 50),
      vx: 0,
      vy: VY_MIN + Math.random() * (VY_MAX - VY_MIN),
      baseVy: VY_MIN + Math.random() * (VY_MAX - VY_MIN),
      swayAmp: SWAY_AMP_MIN + Math.random() * (SWAY_AMP_MAX - SWAY_AMP_MIN),
      swayFreq: SWAY_FREQ_MIN + Math.random() * (SWAY_FREQ_MAX - SWAY_FREQ_MIN),
      swayPhase: Math.random() * Math.PI * 2,
      glyph: isChip ? pick(CHIPS) : pick(SHAPES),
      isChip,
      color: pick(COLORS),
      size: isChip ? 12 + Math.random() * 4 : 10 + Math.random() * 12,
      spawnY,
    })
  }

  /** One animation frame: draw, then schedule the next. */
  private readonly step = (): void => {
    this.draw()
    this.frame = requestAnimationFrame(this.step)
  }

  /** Advance every particle, spawn up to the target count, draw, and drop the dead. */
  private draw(): void {
    const ctx = this.ctx
    /* v8 ignore next -- start() gates the loop on a non-null context, so draw can only run with one */
    if (ctx === null) return
    const width = this.canvas.clientWidth
    const height = this.canvas.clientHeight
    ctx.clearRect(0, 0, width, height)
    this.tick += 1
    const t = this.tick
    const interactive = this.knobs.interactive && this.cursorActive

    for (const p of this.particles) {
      if (interactive) {
        const dx = p.x - this.cursorX
        const dy = p.y - this.cursorY
        const d2 = dx * dx + dy * dy
        if (d2 < REPEL_RADIUS * REPEL_RADIUS) {
          const d = Math.sqrt(d2) || 1
          const f = (1 - d / REPEL_RADIUS) * REPEL_STRENGTH
          p.vx += (dx / d) * f
          p.vy += (dy / d) * f
        }
      }
      p.x += p.vx + Math.sin(t * p.swayFreq + p.swayPhase) * p.swayAmp
      p.y -= p.vy
      p.vx *= 0.92
      p.vy = p.vy + (p.baseVy - p.vy) * 0.03

      const travel = p.spawnY - p.y
      const fadeIn = Math.min(1, travel / 70)
      const fadeOut = Math.min(1, (p.y + 190) / 150)
      const alpha = Math.max(0, Math.min(fadeIn, fadeOut))
      if (alpha <= 0 || p.y < DEAD_Y) continue

      ctx.globalAlpha = alpha
      ctx.fillStyle = 'rgb(' + p.color + ')'
      ctx.font = (p.isChip ? '600 ' : '') + p.size + 'px system-ui'
      ctx.textBaseline = 'middle'
      ctx.fillText(p.glyph, p.x, p.y)
    }
    ctx.globalAlpha = 1

    // Drop the dead, refill to the viewport's target count.
    const keep = (p: UwuParticle): boolean => {
      if (p.y < DEAD_Y) return false
      const travel = p.spawnY - p.y
      const fadeIn = Math.min(1, travel / 70)
      const fadeOut = Math.min(1, (p.y + 190) / 150)
      return Math.min(fadeIn, fadeOut) > 0
    }
    this.particles = this.particles.filter(keep)
    const target = Math.max(6, Math.floor(width / this.knobs.density))
    while (this.particles.length < target) this.spawn(height, width)
  }
}
