# dsh-gooner-theme

The gooner theme for the [dsh](https://github.com/deepseek-ai/deepseek-harness) web GUI as an installable plugin: the selectable `gooner` theme (pink-on-purple alias-token palette over the dark base), an ambient goon-cave backdrop (rotating waifu wallpaper + rising hearts/sparkles/weeb-chip particle field), and its General-settings rows (toggle + cave dimmer + touch grass, wallpaper source, UwU effects level). One package carries both roles: the `dsh.bundle` patch layer (`cordis.patch.yml` inserts the `ui-gooner-theme` browser roster row) and the `dsh.client` plugin itself (`lib/client.js`, prebuilt and committed — no build step runs at install time).

![The Gooner theme's settings rows in the dsh web GUI](assets/gooner-theme.png)

## Features

- **Gooner theme** — the selectable `gooner` theme: hot-pink brand accents, pink-tinted text, and deep purple-wine surfaces over the dark base palette. Every dark alias token is overridden, so no surface falls back to the stock bluish dark palette.
- **Waifu wallpaper** — the backdrop's bottom layer. Four sources, chosen in Settings → General:
  - **Waifu roulette** (default) — a random SFW anime image, auto-rotated every 10 minutes and rerollable with the **Next waifu** button. Fetched at runtime through a provider chain — [dmoe.cc](https://www.dmoe.cc) random anime wallpapers, [Touhou](https://img.paulzzh.com) images, and [waifu.pics](https://waifu.pics)'s safe-for-work endpoints — each reachability-tested per roll, with the working provider remembered for the next roll; when every provider is unreachable (offline, blocked DNS) the roulette falls back to the Sakura gradient. Nothing is bundled.
  - **Sakura gradient** — a static pink/purple gradient (works offline; also the fallback under every source).
  - **Custom URL** — any image URL you paste (your own runtime choice; the browser just loads it as an `<img>`).
  - **Off** — no wallpaper; the gradient and particles still show.
- **UwU effects** — rising hearts, sparkles, and weeb chips (`uwu`, `nya~`, `senpai`, `notice me`, …). At **Full send** the cursor startles nearby particles; **Edging** halves the density and drops the chips/cursor interaction; **Off** renders no canvas (the palette and wallpaper stay).
- **Goon cave dimmer** — a veil opacity slider between the app content and the backdrop.
- **Goon streak** — a session caption in the corner counting how long you've been in the cave (`♡ gooning for 00:42 ♡`).
- **Touch grass** — a button that flashes a full-frame grass takeover. It's a nudge, not a lecture.
- **Reduced motion** — `prefers-reduced-motion` skips the particle canvas and auto-rotation; the static wallpaper and palette stay.

## Install

```sh
dsh plugin --profile <name> add github:zengrz/dsh-gooner-theme
```

Pin a commit so a later push cannot silently change what runs:

```sh
dsh plugin --profile <name> add github:zengrz/dsh-gooner-theme#<sha>
```

No build permission (`allowBuilds`) is needed: the published entry points are committed, and the package has no `prepare` script.

## Requirements and compatibility

- On a harness that declares the `shell.backdrop` slot (ui-layout from the dsh release that introduced the ambient backdrop slot), the backdrop renders inside the frame's backdrop layer — below every column, click-through, and managed by the slot system.
- On a harness that **predates** the `shell.backdrop` slot (e.g. dsh `0.1.0-rc.8`), the plugin detects the missing slot at boot and falls back to a fixed-position layer behind the app root, driving the same stack (gradient, wallpaper, `UwuEngine`, veil, grass takeover). The palette and the General-settings rows work identically on both paths; only the backdrop's mount site differs. The fallback retires itself if the slot is later declared (e.g. a harness upgrade mid-session via HMR).
- The patch **appends and does not dedupe**: adding this plugin to a profile whose layers already register `ui-gooner-theme` fails the load with `duplicate loader entry id: ui-gooner-theme`. Remove the duplicate layer first.
- The browser half resolves its platform peers (`react`, the `@deepseek-ai/dsh-client-*` module table) from the host profile's own client stack; this repository bundles only the theme's own code.

## UwU effects quality

The General section gains an **UwU effects** row (visible while the gooner theme is active) with three levels:

- **Full send** — the reference effect: full-density particles, weeb chips, and the cursor startle.
- **Edging** — for older or integrated-GPU machines: halved particle density (a quarter of the per-frame draws), chips and cursor interaction dropped. The cheap signature effect (the rising hearts) stays.
- **Off** — no canvas at all: the palette and wallpaper stay, the particles cost nothing (same skip as `prefers-reduced-motion: reduce`).

The level, the wallpaper source, the custom URL, and the veil opacity are plugin-owned browser preferences persisted to `localStorage` under `dsh-gooner-theme:*` keys; storage failures only disable persistence.

## Model Experience

None: the theme manages browser-side preferences and the backdrop is decorative (`aria-hidden`); nothing reaches a model request.

## Content note

Everything this package ships and fetches by default is safe-for-work: the roulette pulls only SFW sources (dmoe.cc, img.paulzzh.com, waifu.pics' SFW categories), and the bundled fallback is a CSS gradient. The Custom URL source loads whatever you point it at — that content is your own choice at runtime, never part of this repository.

## Rebuilding the artifacts

`lib/` is committed. To regenerate it after editing `src/`, build inside a [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) checkout (the client bundle's loader-handoff id must match this package name). Create a machine-local `build.tsdown.config.ts` (gitignored):

```ts
import { clientBundle } from '<harness>/packages/client/tsdown.client.ts'
export default clientBundle('dsh-gooner-theme', ['src/index.ts'])
```

then run:

```sh
cd <this-repo>
ln -sfn <harness>/packages/client/ui-matrix-theme/node_modules node_modules
<harness>/node_modules/.bin/tsdown --config build.tsdown.config.ts
```

## License

[MIT](LICENSE), matching the dsh family.
