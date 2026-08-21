window.__ModuleLoader__.load({
	id: "dsh-gooner-theme",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let _deepseek_ai_dsh_client_runtime_client = require("@deepseek-ai/dsh-client-runtime/client");
		let react_jsx_runtime = require("react/jsx-runtime");
		let react = require("react");
		//#region src/client/gooner-tokens.ts
		/** Theme id: the setTheme argument and the toggle's selection key. */
		const THEME_ID = "gooner";
		/** Primary pink (brand accent, interactive fills, success). */
		const PINK = "rgb(255, 105, 180)";
		/** Pressed/secondary pink (hovering one step below the primary). */
		const PINK_DIM = "rgb(219, 79, 152)";
		/** Bright pink (primary-fill hover, trailing highlights). */
		const PINK_BRIGHT = "rgb(255, 150, 205)";
		/** Primary text: near-white pink. */
		const TEXT = "rgb(255, 231, 242)";
		/** Secondary text. */
		const TEXT_SECONDARY = "rgb(214, 143, 177)";
		/** Tertiary text. */
		const TEXT_TERTIARY = "rgb(170, 108, 140)";
		/** Caption text. */
		const TEXT_CAPTION = "rgb(128, 80, 106)";
		/** Near-black plum (inverted text on brand fills). */
		const PLUM = "rgb(45, 6, 30)";
		/** Deep purple-wine surface ramp, darkest first. */
		const BG_0 = "rgb(24, 8, 26)";
		const BG_1 = "rgb(32, 12, 36)";
		const BG_2 = "rgb(42, 16, 48)";
		const BG_3 = "rgb(52, 20, 60)";
		const BG_4 = "rgb(62, 25, 72)";
		/** The registered gooner theme definition. */
		const GOONER_THEME = {
			id: THEME_ID,
			colorScheme: "dark",
			tokens: {
				"--dsw-alias-bg-base": "transparent",
				"--dsw-alias-bg-layer-1": BG_1,
				"--dsw-alias-bg-layer-2": BG_2,
				"--dsw-alias-bg-layer-3": BG_3,
				"--dsw-alias-bg-module-platform": BG_3,
				"--dsw-alias-bg-multi-select": BG_2,
				"--dsw-alias-bg-overlay": BG_4,
				"--dsw-alias-bg-skeleton": "rgba(255, 105, 180, 0.08)",
				"--dsw-alias-bg-mask-1": "rgba(20, 6, 24, 0.5)",
				"--dsw-alias-bg-mask-2": "rgba(20, 6, 24, 0.2)",
				"--dsw-alias-bg-mask-3": "rgba(20, 6, 24, 0.48)",
				"--dsw-alias-bg-mask-photo": "rgba(20, 6, 24, 0.88)",
				"--dsw-alias-bg-mask-drop": "rgba(32, 12, 36, 0.7)",
				"--dsw-alias-border-l1": "rgba(255, 105, 180, 0.1)",
				"--dsw-alias-border-l2": "rgba(255, 105, 180, 0.22)",
				"--dsw-alias-border-l2-darkmode-thin": "rgba(255, 105, 180, 0.1)",
				"--dsw-alias-border-l3": "rgba(255, 105, 180, 0.32)",
				"--dsw-alias-border-l4": "rgba(255, 105, 180, 0.42)",
				"--dsw-alias-border-inverted": "rgba(255, 105, 180, 0.1)",
				"--dsw-alias-border-inverted2": "rgba(255, 105, 180, 0.14)",
				"--dsw-alias-brand-primary": PINK,
				"--dsw-alias-brand-primary-invert": PLUM,
				"--dsw-alias-brand-text": PINK,
				"--dsw-alias-brand-primary-new-colorprimary-new-color": PINK,
				"--dsw-alias-button-primary-fill": PINK,
				"--dsw-alias-button-primary-hover": PINK_BRIGHT,
				"--dsw-alias-button-primary-dimmed": BG_1,
				"--dsw-alias-button-contrast-fill": PINK,
				"--dsw-alias-button-elevated-fill": BG_2,
				"--dsw-alias-button-floating-fill": BG_1,
				"--dsw-alias-button-floating-hover": BG_3,
				"--dsw-alias-button-ghost-active-fill": BG_3,
				"--dsw-alias-button-ghost-active-hover": BG_2,
				"--dsw-alias-button-ghost-active-border": PINK_DIM,
				"--dsw-alias-button-info-fill": PINK_DIM,
				"--dsw-alias-button-info-hover": PINK,
				"--dsw-alias-button-tool-bar-fill-invisible": "rgba(255, 105, 180, 0.1)",
				"--dsw-alias-button-tool-bar-fill": "rgba(255, 105, 180, 0.14)",
				"--dsw-alias-button-tool-bar-hover": "rgba(255, 105, 180, 0.2)",
				"--dsw-alias-interactive-bg-hover": "rgba(255, 105, 180, 0.06)",
				"--dsw-alias-interactive-bg-hover-solid": BG_3,
				"--dsw-alias-interactive-bg-hover-accent": "rgba(255, 105, 180, 0.12)",
				"--dsw-alias-interactive-bg-hover-danger": "rgba(255, 82, 108, 0.15)",
				"--dsw-alias-interactive-bg-active": "rgba(255, 105, 180, 0.1)",
				"--dsw-alias-label-primary": TEXT,
				"--dsw-alias-label-primary-bluish": TEXT,
				"--dsw-alias-label-primary-dimmed": PINK_BRIGHT,
				"--dsw-alias-label-primary-foreground": PLUM,
				"--dsw-alias-label-primary-inverted": BG_3,
				"--dsw-alias-label-secondary": TEXT_SECONDARY,
				"--dsw-alias-label-tertiary": TEXT_TERTIARY,
				"--dsw-alias-label-caption": TEXT_CAPTION,
				"--dsw-alias-label-dimmed": BG_4,
				"--dsw-alias-markdown-code-block": BG_0,
				"--dsw-alias-markdown-code-block-banner": BG_1,
				"--dsw-alias-markdown-code-segment-selected": BG_3,
				"--dsw-alias-markdown-code-segment-unselected": BG_0,
				"--dsw-alias-markdown-inline-code": BG_1,
				"--dsw-alias-markdown-placeholder": BG_1,
				"--dsw-alias-markdown-tag": BG_1,
				"--dsw-alias-markdown-citation": BG_3,
				"--dsw-alias-scrollbar-bg-l1": "rgb(70, 28, 66)",
				"--dsw-alias-scrollbar-bg-l2": "rgb(96, 40, 92)",
				"--dsw-alias-scrollbar-hover-l1": "rgb(106, 46, 102)",
				"--dsw-alias-scrollbar-hover-l2": "rgb(128, 58, 124)",
				"--dsw-alias-state-business-primary": PINK,
				"--dsw-alias-state-business-tertiary": BG_2,
				"--dsw-alias-state-error-primary": "rgb(255, 82, 108)",
				"--dsw-alias-state-error-secondary": "rgb(255, 130, 150)",
				"--dsw-alias-state-success-primary": PINK,
				"--dsw-alias-state-success-secondary": PINK_BRIGHT,
				"--dsw-alias-state-success-tertiary": BG_2,
				"--dsw-alias-state-warn-primary": "rgb(255, 190, 60)",
				"--dsw-alias-state-warn-secondary": "rgb(255, 220, 120)",
				"--dsw-alias-state-warn-tertiary": BG_2,
				"--dsw-alias-state-warn-label": "rgb(255, 200, 80)",
				"--dsw-alias-toast-bg": BG_2,
				"--dsw-alias-tooltip-bg": BG_3,
				"--dsw-specific-bubble": BG_1,
				"--dsw-specific-bubble-highlight": BG_3,
				"--dsw-specific-input-major": BG_1,
				"--dsw-specific-login-input": BG_0,
				"--dsw-specific-menu": BG_3,
				"--dsw-specific-selector": BG_2,
				"--dsw-specific-sidebar-fill": BG_0,
				"--dsw-specific-sidebar-nav-item-active": BG_3,
				"--dsw-specific-sidebar-nav-item-active-accent": BG_4,
				"--dsw-specific-sidebar-nav-item-hover": BG_1,
				"--dsw-specific-tip": BG_3
			}
		};
		//#endregion
		//#region src/client/uwu-quality.ts
		/** The persisted preference levels, in settings-row order. */
		const UWU_QUALITIES = [
			"full",
			"lite",
			"off"
		];
		/** localStorage key for the uwu quality preference. */
		const STORAGE_KEY = "dsh-gooner-theme:uwu-quality";
		/** Whether a stored string names a uwu quality level. */
		const isUwuQuality = (value) => UWU_QUALITIES.includes(value);
		/**
		* Read the persisted uwu quality; unreadable or unknown storage falls back
		* to 'full' (the reference effect).
		* @returns the stored level, or 'full'.
		*/
		function loadUwuQuality() {
			if (typeof localStorage === "undefined") return "full";
			try {
				const raw = localStorage.getItem(STORAGE_KEY);
				return raw !== null && isUwuQuality(raw) ? raw : "full";
			} catch {
				return "full";
			}
		}
		/**
		* Persist the uwu quality; storage failures are non-fatal — the in-memory
		* state still governs the running session.
		* @param quality - the level to persist.
		*/
		function saveUwuQuality(quality) {
			if (typeof localStorage === "undefined") return;
			try {
				localStorage.setItem(STORAGE_KEY, quality);
			} catch {}
		}
		//#endregion
		//#region src/client/wallpaper.ts
		/** The persisted wallpaper modes, in settings-row order. */
		const WALLPAPER_MODES = [
			"waifu",
			"gradient",
			"custom",
			"off"
		];
		/** localStorage key for the wallpaper mode preference. */
		const MODE_STORAGE_KEY = "dsh-gooner-theme:wallpaper-mode";
		/** localStorage key for the custom wallpaper URL. */
		const URL_STORAGE_KEY = "dsh-gooner-theme:wallpaper-url";
		/** localStorage key for the learned-first roulette provider index. */
		const PROVIDER_STORAGE_KEY = "dsh-gooner-theme:wallpaper-provider";
		/** Whether a stored string names a wallpaper mode. */
		const isWallpaperMode = (value) => WALLPAPER_MODES.includes(value);
		/**
		* Read the persisted wallpaper mode; unreadable or unknown storage falls
		* back to 'waifu' (the signature source).
		* @returns the stored mode, or 'waifu'.
		*/
		function loadWallpaperMode() {
			if (typeof localStorage === "undefined") return "waifu";
			try {
				const raw = localStorage.getItem(MODE_STORAGE_KEY);
				return raw !== null && isWallpaperMode(raw) ? raw : "waifu";
			} catch {
				return "waifu";
			}
		}
		/**
		* Persist the wallpaper mode; storage failures are non-fatal.
		* @param mode - the mode to persist.
		*/
		function saveWallpaperMode(mode) {
			if (typeof localStorage === "undefined") return;
			try {
				localStorage.setItem(MODE_STORAGE_KEY, mode);
			} catch {}
		}
		/**
		* Read the persisted custom wallpaper URL (empty when unset).
		* @returns the stored URL, trimmed, or ''.
		*/
		function loadCustomUrl() {
			if (typeof localStorage === "undefined") return "";
			try {
				return (localStorage.getItem(URL_STORAGE_KEY) ?? "").trim();
			} catch {
				return "";
			}
		}
		/**
		* Persist the custom wallpaper URL; storage failures are non-fatal.
		* @param url - the URL to persist.
		*/
		function saveCustomUrl(url) {
			if (typeof localStorage === "undefined") return;
			try {
				localStorage.setItem(URL_STORAGE_KEY, url.trim());
			} catch {}
		}
		/**
		* Read the learned-first provider index; unreadable or out-of-range storage
		* falls back to 0 (chain order).
		* @returns the stored index, or 0.
		*/
		function loadProviderIndex() {
			if (typeof localStorage === "undefined") return 0;
			try {
				const raw = localStorage.getItem(PROVIDER_STORAGE_KEY);
				if (raw === null) return 0;
				const index = Number.parseInt(raw, 10);
				return Number.isNaN(index) ? 0 : index;
			} catch {
				return 0;
			}
		}
		/**
		* Persist the learned-first provider index; storage failures are non-fatal.
		* @param index - the chain index that last resolved an image.
		*/
		function saveProviderIndex(index) {
			if (typeof localStorage === "undefined") return;
			try {
				localStorage.setItem(PROVIDER_STORAGE_KEY, String(index));
			} catch {}
		}
		/** Per-provider reachability budget (ms). */
		const PROBE_TIMEOUT = 6e3;
		/**
		* Probe whether a direct image URL loads. The resolved URL is handed to the
		* backdrop's <img> on success (the browser cache makes the second load
		* free); the probe itself is the reachability test.
		* @param url - the image URL to probe.
		* @param signal - optional AbortSignal; aborting settles the probe false.
		* @returns whether the image loaded.
		*/
		function probeImage(url, signal) {
			return new Promise((resolve) => {
				let settled = false;
				const timer = setTimeout(() => {
					finish(false);
				}, PROBE_TIMEOUT);
				const onAbort = () => {
					finish(false);
				};
				const finish = (ok) => {
					if (settled) return;
					settled = true;
					clearTimeout(timer);
					signal?.removeEventListener("abort", onAbort);
					resolve(ok);
				};
				signal?.addEventListener("abort", onAbort, { once: true });
				const img = new Image();
				img.onload = () => {
					finish(true);
				};
				img.onerror = () => {
					finish(false);
				};
				img.src = url;
			});
		}
		/** Direct-image providers: the endpoint IS the image (query cache-busts each roll). */
		const DIRECT_IMAGE_PROVIDERS = [{
			id: "dmoe",
			url: () => "https://www.dmoe.cc/random.php?t=" + Date.now()
		}, {
			id: "touhou",
			url: () => "https://img.paulzzh.com/touhou/random?t=" + Date.now()
		}];
		/** The waifu.pics JSON provider (reachable where the domain resolves). */
		const WAIFU_PICS_PROVIDER = {
			id: "waifu.pics",
			resolve: async (signal) => {
				const category = [
					"waifu",
					"neko",
					"smug",
					"blush",
					"pat"
				][Math.floor(Math.random() * 5)];
				const controller = new AbortController();
				const timer = setTimeout(() => {
					controller.abort();
				}, PROBE_TIMEOUT);
				const onOuterAbort = () => {
					controller.abort();
				};
				signal?.addEventListener("abort", onOuterAbort, { once: true });
				try {
					const response = await fetch("https://api.waifu.pics/sfw/" + category, { signal: controller.signal });
					if (!response.ok) return null;
					const body = await response.json();
					return typeof body.url === "string" && body.url.length > 0 ? body.url : null;
				} catch {
					return null;
				} finally {
					clearTimeout(timer);
					signal?.removeEventListener("abort", onOuterAbort);
				}
			}
		};
		/** The roulette chain in fallback order; the learned index may reorder it. */
		const PROVIDERS = [...DIRECT_IMAGE_PROVIDERS.map((provider) => ({
			id: provider.id,
			resolve: (signal) => probeImage(provider.url(), signal).then((ok) => ok ? provider.url() : null)
		})), WAIFU_PICS_PROVIDER];
		/**
		* Resolve one random SFW anime image URL for the roulette: walk the
		* provider chain from the learned-first index, take the first reachable
		* provider, and remember it for the next roll. All providers unreachable
		* (offline, blocked DNS) resolves null — the caller falls back to the
		* gradient layer instead of surfacing an error.
		* @param signal - optional AbortSignal from the caller's effect teardown.
		* @returns the image URL, or null on every failure.
		*/
		async function fetchWaifuUrl(signal) {
			const start = loadProviderIndex();
			for (let step = 0; step < PROVIDERS.length; step += 1) {
				const index = (start + step) % PROVIDERS.length;
				const url = await PROVIDERS[index].resolve(signal);
				if (signal?.aborted === true) return null;
				if (url !== null) {
					if (index !== start) saveProviderIndex(index);
					return url;
				}
			}
			return null;
		}
		/** Custom event the store dispatches on any wallpaper write (DOM-fallback updates). */
		const WALLPAPER_EVENT = "dsh-gooner-theme:wallpaper";
		/** Dispatch the custom event so the DOM fallback re-evaluates its wallpaper. */
		function notifyWallpaperChange() {
			window.dispatchEvent(new Event(WALLPAPER_EVENT));
		}
		/** Custom event the store dispatches on touch-grass (DOM-fallback overlay). */
		const GRASS_EVENT = "dsh-gooner-theme:grass";
		/** Dispatch the custom event so the DOM fallback flashes its grass overlay. */
		function notifyGrass() {
			window.dispatchEvent(new Event(GRASS_EVENT));
		}
		//#endregion
		//#region src/client/store.ts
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
		/** localStorage key for the goon-cave veil opacity (0..1). */
		const OPACITY_STORAGE_KEY = "dsh-gooner-theme.veil-opacity";
		/** Default veil opacity if no persisted value exists. */
		const DEFAULT_OPACITY = .55;
		/** How long the touch-grass overlay flashes (ms). */
		const GRASS_MS = 1800;
		/** Read the persisted opacity, clamped to [0, 1]. */
		function readOpacity$1() {
			if (typeof localStorage === "undefined") return DEFAULT_OPACITY;
			const raw = localStorage.getItem(OPACITY_STORAGE_KEY);
			if (raw === null) return DEFAULT_OPACITY;
			const v = Number.parseFloat(raw);
			return Number.isNaN(v) ? DEFAULT_OPACITY : Math.max(0, Math.min(1, v));
		}
		/**
		* Declares the gooner mirror state and write surface.
		* @param initialQuality - the particle level loaded from the persisted preference.
		* @param initialWallpaper - the wallpaper mode loaded from the persisted preference.
		* @param initialCustomUrl - the custom URL loaded from the persisted preference.
		* @returns the store handle.
		*/
		function createGoonerThemeStore(initialQuality, initialWallpaper, initialCustomUrl) {
			return (0, _deepseek_ai_dsh_client_runtime_client.defineStore)({
				init: () => ({
					preference: false,
					active: false,
					revision: -1,
					quality: initialQuality,
					opacity: readOpacity$1(),
					wallpaper: initialWallpaper,
					customUrl: initialCustomUrl,
					roll: 0,
					grassUntil: 0,
					startedAt: 0
				}),
				actions: {
					sync: (d, preference, active, revision) => {
						if (revision <= d.revision) return;
						d.preference = preference;
						d.active = active;
						d.revision = revision;
						if (active && !d.active) d.startedAt = Date.now();
						else if (!active) d.startedAt = 0;
					},
					setQuality: (d, quality) => {
						d.quality = quality;
						saveUwuQuality(quality);
					},
					setOpacity: (d, opacity) => {
						d.opacity = Math.max(0, Math.min(1, opacity));
						if (typeof localStorage !== "undefined") localStorage.setItem(OPACITY_STORAGE_KEY, String(d.opacity));
					},
					setWallpaper: (d, mode) => {
						d.wallpaper = mode;
						saveWallpaperMode(mode);
					},
					setCustomUrl: (d, url) => {
						d.customUrl = url.trim();
						saveCustomUrl(d.customUrl);
					},
					setRoll: (d) => {
						d.roll += 1;
					},
					setGrassUntil: (d, until) => {
						d.grassUntil = until;
					}
				}
			});
		}
		//#endregion
		//#region ../deepseek-harness/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
		function r(e) {
			var t, f, n = "";
			if ("string" == typeof e || "number" == typeof e) n += e;
			else if ("object" == typeof e) if (Array.isArray(e)) {
				var o = e.length;
				for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
			} else for (f in e) e[f] && (n && (n += " "), n += f);
			return n;
		}
		function clsx() {
			for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
			return n;
		}
		//#endregion
		//#region \0dsh-css:/home/rey/github/dsh-gooner-theme/src/client/GoonerRow.module.css.mjs
		const css$3 = ".pjAsiG_group{border-bottom:1px solid var(--dsw-alias-border-l2);flex-direction:column;gap:8px;padding:16px 0;display:flex}.pjAsiG_title{color:var(--dsw-alias-label-primary);font-size:14px;font-weight:400;line-height:22px}.pjAsiG_toggle{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);font:inherit;color:var(--dsw-alias-label-primary);cursor:pointer;background:0 0;border-radius:12px;align-self:flex-start;align-items:center;gap:8px;padding:4px;font-size:14px;line-height:22px;display:flex}.pjAsiG_knob{box-sizing:border-box;background:var(--dsw-alias-label-secondary);width:16px;height:16px;transition:background var(--ds-transition-duration-slow) var(--ds-ease-in-out);border-radius:8px}.pjAsiG_toggle.pjAsiG_on .pjAsiG_knob{background:var(--dsw-alias-state-success-primary)}.pjAsiG_toggle:hover{background:var(--dsw-alias-interactive-bg-hover)}.pjAsiG_opacityRow{align-items:center;gap:12px;display:flex}.pjAsiG_opacityLabel{color:var(--dsw-alias-label-tertiary);white-space:nowrap;font-size:13px;line-height:20px}.pjAsiG_slider{-webkit-appearance:none;appearance:none;background:var(--dsw-alias-border-l3);cursor:pointer;border-radius:2px;outline:none;flex:1;height:4px}.pjAsiG_slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;background:var(--dsw-alias-brand-primary);cursor:pointer;border:none;border-radius:50%;width:14px;height:14px}.pjAsiG_slider::-moz-range-thumb{background:var(--dsw-alias-brand-primary);cursor:pointer;border:none;border-radius:50%;width:14px;height:14px}.pjAsiG_grassButton{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);font:inherit;color:var(--dsw-alias-label-primary);cursor:pointer;background:0 0;border-radius:12px;align-self:flex-start;padding:4px 12px;font-size:14px;line-height:22px}.pjAsiG_grassButton:hover{background:var(--dsw-alias-interactive-bg-hover-accent)}";
		const tagId$3 = "dsh-gooner-theme/GoonerRow.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$3) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-gooner-theme";
			tag.dataset.pluginCss = tagId$3;
			tag.textContent = css$3;
			document.head.appendChild(tag);
		}
		var GoonerRow_module_css_default = {
			"title": "pjAsiG_title",
			"toggle": "pjAsiG_toggle",
			"on": "pjAsiG_on",
			"opacityRow": "pjAsiG_opacityRow",
			"opacityLabel": "pjAsiG_opacityLabel",
			"slider": "pjAsiG_slider",
			"grassButton": "pjAsiG_grassButton",
			"knob": "pjAsiG_knob",
			"group": "pjAsiG_group"
		};
		//#endregion
		//#region src/client/GoonerRow.tsx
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
		/**
		* Render the Gooner theme row with toggle + opacity slider + touch-grass
		* button.
		* @param props - composed slot props.
		* @returns the row element tree.
		*/
		function GoonerRow({ t, setGooner, setOpacity, touchGrass, useStore }) {
			const on = useStore((s) => s.preference);
			const opacity = useStore((s) => s.opacity);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: GoonerRow_module_css_default.group,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: GoonerRow_module_css_default.title,
						children: t("gooner.title")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						role: "switch",
						"aria-checked": on,
						className: clsx(GoonerRow_module_css_default.toggle, on && GoonerRow_module_css_default.on),
						onClick: () => {
							setGooner(!on);
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: GoonerRow_module_css_default.knob,
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: GoonerRow_module_css_default.state,
							children: t(on ? "gooner.on" : "gooner.off")
						})]
					}),
					on && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: GoonerRow_module_css_default.opacityRow,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: GoonerRow_module_css_default.opacityLabel,
							children: t("gooner.opacity")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							type: "range",
							min: 0,
							max: 1,
							step: .05,
							value: opacity,
							className: GoonerRow_module_css_default.slider,
							onChange: (e) => {
								setOpacity(Number.parseFloat(e.target.value));
							}
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: GoonerRow_module_css_default.grassButton,
						onClick: touchGrass,
						children: ["🌿 ", t("gooner.grass")]
					})] })
				]
			});
		}
		//#endregion
		//#region \0dsh-css:/home/rey/github/dsh-gooner-theme/src/client/WallpaperRow.module.css.mjs
		const css$2 = ".A6JCQa_group{border-bottom:1px solid var(--dsw-alias-border-l2);flex-direction:column;gap:8px;padding:16px 0;display:flex}.A6JCQa_title{color:var(--dsw-alias-label-primary);font-size:14px;font-weight:400;line-height:22px}.A6JCQa_modes{flex-wrap:wrap;align-items:stretch;gap:8px;display:flex}.A6JCQa_mode{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);font:inherit;color:var(--dsw-alias-label-primary);cursor:pointer;background:0 0;border-radius:12px;flex:96px;padding:4px 12px;font-size:14px;line-height:22px}.A6JCQa_mode:hover:not(.A6JCQa_selected){background:var(--dsw-alias-interactive-bg-hover)}.A6JCQa_selected{background:var(--dsw-alias-bg-module-platform);border-color:var(--dsw-alias-brand-primary)}.A6JCQa_urlRow{align-items:center;gap:12px;display:flex}.A6JCQa_urlLabel{color:var(--dsw-alias-label-tertiary);white-space:nowrap;font-size:13px;line-height:20px}.A6JCQa_urlInput{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);font:inherit;color:var(--dsw-alias-label-primary);border-radius:12px;outline:none;flex:1;padding:4px 10px;font-size:13px;line-height:20px}.A6JCQa_urlInput:focus{border-color:var(--dsw-alias-brand-primary)}.A6JCQa_nextButton{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);font:inherit;color:var(--dsw-alias-label-primary);cursor:pointer;background:0 0;border-radius:12px;align-self:flex-start;padding:4px 12px;font-size:14px;line-height:22px}.A6JCQa_nextButton:hover{background:var(--dsw-alias-interactive-bg-hover-accent)}";
		const tagId$2 = "dsh-gooner-theme/WallpaperRow.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$2) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-gooner-theme";
			tag.dataset.pluginCss = tagId$2;
			tag.textContent = css$2;
			document.head.appendChild(tag);
		}
		var WallpaperRow_module_css_default = {
			"group": "A6JCQa_group",
			"modes": "A6JCQa_modes",
			"title": "A6JCQa_title",
			"selected": "A6JCQa_selected",
			"urlInput": "A6JCQa_urlInput",
			"mode": "A6JCQa_mode",
			"nextButton": "A6JCQa_nextButton",
			"urlLabel": "A6JCQa_urlLabel",
			"urlRow": "A6JCQa_urlRow"
		};
		//#endregion
		//#region src/client/WallpaperRow.tsx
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
		/** Mode pills in row order. */
		const MODES = [
			{
				id: "waifu",
				labelKey: "gooner.wallpaper.waifu"
			},
			{
				id: "gradient",
				labelKey: "gooner.wallpaper.gradient"
			},
			{
				id: "custom",
				labelKey: "gooner.wallpaper.custom"
			},
			{
				id: "off",
				labelKey: "gooner.wallpaper.off"
			}
		];
		/**
		* Render the waifu wallpaper row.
		* @param props - composed slot props.
		* @returns the row element tree, or null while gooner is not the active theme.
		*/
		function WallpaperRow({ t, setWallpaper, setCustomUrl, nextWaifu, useStore }) {
			const active = useStore((s) => s.active);
			const wallpaper = useStore((s) => s.wallpaper);
			const customUrl = useStore((s) => s.customUrl);
			if (!active) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: WallpaperRow_module_css_default.group,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: WallpaperRow_module_css_default.title,
						children: t("gooner.wallpaper.title")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: WallpaperRow_module_css_default.modes,
						children: WALLPAPER_MODES.map((mode) => {
							const labelKey = MODES.find((entry) => entry.id === mode)?.labelKey;
							if (labelKey === void 0) return null;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: clsx(WallpaperRow_module_css_default.mode, wallpaper === mode && WallpaperRow_module_css_default.selected),
								"aria-pressed": wallpaper === mode,
								onClick: () => {
									setWallpaper(mode);
								},
								children: t(labelKey)
							}, mode);
						})
					}),
					wallpaper === "custom" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: WallpaperRow_module_css_default.urlRow,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: WallpaperRow_module_css_default.urlLabel,
							children: t("gooner.wallpaper.url")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							type: "url",
							className: WallpaperRow_module_css_default.urlInput,
							value: customUrl,
							placeholder: "https://…",
							onChange: (e) => {
								setCustomUrl(e.target.value);
							}
						})]
					}),
					wallpaper === "waifu" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: WallpaperRow_module_css_default.nextButton,
						onClick: nextWaifu,
						children: ["♡ ", t("gooner.wallpaper.next")]
					})
				]
			});
		}
		//#endregion
		//#region \0dsh-css:/home/rey/github/dsh-gooner-theme/src/client/QualityRow.module.css.mjs
		const css$1 = ".Mj927a_group{border-bottom:1px solid var(--dsw-alias-border-l2);flex-direction:column;gap:8px;padding:16px 0;display:flex}.Mj927a_title{color:var(--dsw-alias-label-primary);font-size:14px;font-weight:400;line-height:22px}.Mj927a_levels{flex-wrap:wrap;align-items:stretch;gap:8px;display:flex}.Mj927a_level{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);font:inherit;color:var(--dsw-alias-label-primary);cursor:pointer;background:0 0;border-radius:12px;flex:96px;padding:4px 12px;font-size:14px;line-height:22px}.Mj927a_level:hover:not(.Mj927a_selected){background:var(--dsw-alias-interactive-bg-hover)}.Mj927a_selected{background:var(--dsw-alias-bg-module-platform);border-color:var(--dsw-alias-brand-primary)}";
		const tagId$1 = "dsh-gooner-theme/QualityRow.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$1) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-gooner-theme";
			tag.dataset.pluginCss = tagId$1;
			tag.textContent = css$1;
			document.head.appendChild(tag);
		}
		var QualityRow_module_css_default = {
			"title": "Mj927a_title",
			"selected": "Mj927a_selected",
			"levels": "Mj927a_levels",
			"group": "Mj927a_group",
			"level": "Mj927a_level"
		};
		//#endregion
		//#region src/client/QualityRow.tsx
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
		/** Level buttons in row order. */
		const LEVELS = [
			{
				id: "full",
				labelKey: "gooner.quality.full"
			},
			{
				id: "lite",
				labelKey: "gooner.quality.lite"
			},
			{
				id: "off",
				labelKey: "gooner.quality.off"
			}
		];
		/**
		* Render the UwU quality row.
		* @param props - composed slot props.
		* @returns the row element tree, or null while gooner is not the active theme.
		*/
		function QualityRow({ t, setQuality, useStore }) {
			const active = useStore((s) => s.active);
			const quality = useStore((s) => s.quality);
			if (!active) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: QualityRow_module_css_default.group,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: QualityRow_module_css_default.title,
					children: t("gooner.quality.title")
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: QualityRow_module_css_default.levels,
					children: UWU_QUALITIES.map((id) => {
						const labelKey = LEVELS.find((entry) => entry.id === id)?.labelKey;
						if (labelKey === void 0) return null;
						return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: clsx(QualityRow_module_css_default.level, quality === id && QualityRow_module_css_default.selected),
							"aria-pressed": quality === id,
							onClick: () => {
								setQuality(id);
							},
							children: t(labelKey)
						}, id);
					})
				})]
			});
		}
		//#endregion
		//#region src/client/uwu-engine.ts
		/** Shape glyphs: hearts and sparkles. */
		const SHAPES = [
			"♥",
			"♡",
			"✦",
			"✧",
			"✿",
			"🌸"
		];
		/** Weeb chips (dropped at 'lite'). */
		const CHIPS = [
			"uwu",
			"nya~",
			"senpai",
			"ara ara~",
			"notice me",
			"kawaii",
			"sugoi",
			"daisuki",
			"(◕‿◕)",
			"₍ᐢ. .ᐢ₎",
			"UwU",
			"OwO",
			"moe"
		];
		/** Pink/purple/white fill templates. */
		const COLORS = [
			"255, 120, 190",
			"255, 168, 214",
			"224, 146, 255",
			"255, 235, 245"
		];
		/** Chance a newly spawned particle is a chip (full quality only). */
		const CHIP_CHANCE = .22;
		/** Cursor repel radius in px. */
		const REPEL_RADIUS = 90;
		/** Cursor repel strength. */
		const REPEL_STRENGTH = .55;
		/** Horizontal sway frequency range (radians per frame). */
		const SWAY_FREQ_MIN = .008;
		const SWAY_FREQ_MAX = .02;
		/** Horizontal sway amplitude range (px per frame). */
		const SWAY_AMP_MIN = .3;
		const SWAY_AMP_MAX = 1.2;
		/** Vertical speed range (px per frame, 60fps reference). */
		const VY_MIN = .5;
		const VY_MAX = 1.8;
		/** Below this y the particle is dead. */
		const DEAD_Y = -60;
		/** The faithful effect (the default level). */
		const FULL_KNOBS = {
			density: 18,
			interactive: true,
			chips: true
		};
		/** The reduced-effort level: halved density, no chips, no cursor interaction. */
		const LITE_KNOBS = {
			density: 38,
			interactive: false,
			chips: false
		};
		/**
		* Knobs per level. 'off' never reaches the engine (the backdrop entry gates
		* it), but maps defensively to the lite knobs if constructed anyway.
		*/
		const KNOBS = {
			full: FULL_KNOBS,
			lite: LITE_KNOBS,
			off: LITE_KNOBS
		};
		/** Pick one random element from an array. */
		function pick(items) {
			return items[Math.floor(Math.random() * items.length)];
		}
		/** The UwU ambient engine; one instance per mounted backdrop canvas. */
		var UwuEngine = class {
			canvas;
			ctx;
			/** Render-effort knobs for the active quality level. */
			knobs;
			particles = [];
			frame = null;
			/** Frame counter driving the sine sway. */
			tick = 0;
			/** Cursor position (interactive levels only). */
			cursorX = 0;
			cursorY = 0;
			cursorActive = false;
			/**
			* @param canvas - the backdrop canvas; a null 2D context (jsdom without the
			* canvas backend) leaves the engine inert rather than throwing.
			* @param quality - the uwu quality level driving the render-effort knobs.
			*/
			constructor(canvas, quality = "full") {
				this.canvas = canvas;
				this.ctx = canvas.getContext("2d");
				this.knobs = KNOBS[quality];
			}
			/** Start the animation loop and (at interactive levels) the cursor listener; a second start while running is a no-op. */
			start() {
				if (this.ctx === null || this.frame !== null) return;
				this.layout();
				if (this.knobs.interactive) window.addEventListener("mousemove", this.onMouseMove);
				this.frame = requestAnimationFrame(this.step);
			}
			/** Re-layout after the canvas box changed size (particles clamp to the new width). */
			resize() {
				if (this.ctx === null) return;
				this.layout();
			}
			/** Stop the animation loop and the cursor listener (the component's teardown path). */
			dispose() {
				if (this.frame !== null) {
					cancelAnimationFrame(this.frame);
					this.frame = null;
				}
				window.removeEventListener("mousemove", this.onMouseMove);
			}
			/** Track the cursor (interactive levels only). */
			onMouseMove = (event) => {
				this.cursorX = event.clientX;
				this.cursorY = event.clientY;
				this.cursorActive = true;
			};
			/** Recompute the canvas backing size (DPR-capped) and clamp existing particles. */
			layout() {
				const width = this.canvas.clientWidth;
				const height = this.canvas.clientHeight;
				const dpr = Math.min(typeof devicePixelRatio === "number" && devicePixelRatio > 0 ? devicePixelRatio : 1, 2);
				this.canvas.width = Math.max(1, Math.round(width * dpr));
				this.canvas.height = Math.max(1, Math.round(height * dpr));
				this.ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
				for (const p of this.particles) if (p.x > width) p.x = width;
			}
			/** Spawn one particle pre-distributed along its travel so a fresh mount fills instantly. */
			spawn(height, width) {
				const spawnY = height + 30;
				const isChip = this.knobs.chips && Math.random() < CHIP_CHANCE;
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
					spawnY
				});
			}
			/** One animation frame: draw, then schedule the next. */
			step = () => {
				this.draw();
				this.frame = requestAnimationFrame(this.step);
			};
			/** Advance every particle, spawn up to the target count, draw, and drop the dead. */
			draw() {
				const ctx = this.ctx;
				/* v8 ignore next -- start() gates the loop on a non-null context, so draw can only run with one */
				if (ctx === null) return;
				const width = this.canvas.clientWidth;
				const height = this.canvas.clientHeight;
				ctx.clearRect(0, 0, width, height);
				this.tick += 1;
				const t = this.tick;
				const interactive = this.knobs.interactive && this.cursorActive;
				for (const p of this.particles) {
					if (interactive) {
						const dx = p.x - this.cursorX;
						const dy = p.y - this.cursorY;
						const d2 = dx * dx + dy * dy;
						if (d2 < REPEL_RADIUS * REPEL_RADIUS) {
							const d = Math.sqrt(d2) || 1;
							const f = (1 - d / REPEL_RADIUS) * REPEL_STRENGTH;
							p.vx += dx / d * f;
							p.vy += dy / d * f;
						}
					}
					p.x += p.vx + Math.sin(t * p.swayFreq + p.swayPhase) * p.swayAmp;
					p.y -= p.vy;
					p.vx *= .92;
					p.vy = p.vy + (p.baseVy - p.vy) * .03;
					const travel = p.spawnY - p.y;
					const fadeIn = Math.min(1, travel / 70);
					const fadeOut = Math.min(1, (p.y + 190) / 150);
					const alpha = Math.max(0, Math.min(fadeIn, fadeOut));
					if (alpha <= 0 || p.y < DEAD_Y) continue;
					ctx.globalAlpha = alpha;
					ctx.fillStyle = "rgb(" + p.color + ")";
					ctx.font = (p.isChip ? "600 " : "") + p.size + "px system-ui";
					ctx.textBaseline = "middle";
					ctx.fillText(p.glyph, p.x, p.y);
				}
				ctx.globalAlpha = 1;
				const keep = (p) => {
					if (p.y < DEAD_Y) return false;
					const travel = p.spawnY - p.y;
					const fadeIn = Math.min(1, travel / 70);
					const fadeOut = Math.min(1, (p.y + 190) / 150);
					return Math.min(fadeIn, fadeOut) > 0;
				};
				this.particles = this.particles.filter(keep);
				const target = Math.max(6, Math.floor(width / this.knobs.density));
				while (this.particles.length < target) this.spawn(height, width);
			}
		};
		//#endregion
		//#region \0dsh-css:/home/rey/github/dsh-gooner-theme/src/client/GoonerBackdrop.module.css.mjs
		const css = ".mhM9dW_layer{pointer-events:none;position:absolute;inset:0;overflow:hidden}.mhM9dW_gradient{background:radial-gradient(120% 90% at 15% 10%,#ff69b452,#0000 60%),radial-gradient(130% 100% at 85% 90%,#9650ff4d,#0000 55%),linear-gradient(160deg,#260c2e 0%,#18081a 55%,#1e0a26 100%);position:absolute;inset:0}.mhM9dW_image{object-fit:cover;object-position:center 20%;filter:brightness(.9)saturate(1.15);width:100%;height:100%;animation:.6s forwards mhM9dW_goonerFadeIn;position:absolute;inset:0}@keyframes mhM9dW_goonerFadeIn{0%{opacity:0}to{opacity:1}}.mhM9dW_canvas{width:100%;height:100%;display:block;position:absolute;inset:0}.mhM9dW_veil{background:#1c08288c;position:absolute;inset:0}.mhM9dW_streak{color:#ffbee1cc;text-shadow:0 1px 4px #14061899;font-size:12px;line-height:18px;position:absolute;bottom:10px;right:16px}.mhM9dW_grass{background:#105826f0;justify-content:center;align-items:center;animation:.15s forwards mhM9dW_goonerGrassIn;display:flex;position:absolute;inset:0}@keyframes mhM9dW_goonerGrassIn{0%{opacity:0}to{opacity:1}}.mhM9dW_grassText{letter-spacing:.08em;color:#b4ffc8;text-shadow:0 2px 12px #0006;font-size:clamp(28px,6vw,56px);font-weight:700}.mhM9dW_grassField{letter-spacing:18px;text-align:center;height:30%;font-size:42px;position:absolute;bottom:0;left:0;right:0}@media (prefers-reduced-motion:reduce){.mhM9dW_image,.mhM9dW_grass{animation:none}}";
		const tagId = "dsh-gooner-theme/GoonerBackdrop.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-gooner-theme";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var GoonerBackdrop_module_css_default = {
			"goonerFadeIn": "mhM9dW_goonerFadeIn",
			"grassField": "mhM9dW_grassField",
			"grass": "mhM9dW_grass",
			"streak": "mhM9dW_streak",
			"canvas": "mhM9dW_canvas",
			"goonerGrassIn": "mhM9dW_goonerGrassIn",
			"layer": "mhM9dW_layer",
			"image": "mhM9dW_image",
			"gradient": "mhM9dW_gradient",
			"grassText": "mhM9dW_grassText",
			"veil": "mhM9dW_veil"
		};
		//#endregion
		//#region src/client/GoonerBackdrop.tsx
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
		/** Whether the environment asks for reduced motion (missing matchMedia = no). */
		function prefersReducedMotion() {
			return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
		}
		/** Waifu roulette auto-rotation period (ms). */
		const ROTATE_MS$1 = 10 * 6e4;
		/**
		* Format a second count as m:ss (h:mm:ss past an hour).
		* @param total - seconds elapsed.
		* @returns the formatted duration.
		*/
		function formatGoonTime(total) {
			const h = Math.floor(total / 3600);
			const m = Math.floor(total % 3600 / 60);
			const s = total % 60;
			const mm = m.toString().padStart(2, "0");
			const ss = s.toString().padStart(2, "0");
			return h > 0 ? h + ":" + mm + ":" + ss : mm + ":" + ss;
		}
		/**
		* Render the wallpaper + particle canvas + veil + streak caption (+ grass
		* takeover), or nothing while gooner is inactive. The veil opacity follows
		* the store.
		* @param props - composed slot props.
		* @returns the backdrop element tree.
		*/
		function GoonerBackdrop({ t, useStore }) {
			const active = useStore((s) => s.active);
			const quality = useStore((s) => s.quality);
			const opacity = useStore((s) => s.opacity);
			const wallpaper = useStore((s) => s.wallpaper);
			const customUrl = useStore((s) => s.customUrl);
			const roll = useStore((s) => s.roll);
			const grassUntil = useStore((s) => s.grassUntil);
			const startedAt = useStore((s) => s.startedAt);
			const [reduced] = (0, react.useState)(prefersReducedMotion);
			const [pic, setPic] = (0, react.useState)(0);
			const [url, setUrl] = (0, react.useState)(null);
			const [now, setNow] = (0, react.useState)(() => Date.now());
			const canvasRef = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				let cancelled = false;
				if (!active || wallpaper === "off" || wallpaper === "gradient") {
					setUrl(null);
					return;
				}
				if (wallpaper === "custom") {
					setUrl(customUrl.length > 0 ? customUrl : null);
					return;
				}
				const controller = new AbortController();
				fetchWaifuUrl(controller.signal).then((next) => {
					if (!cancelled) setUrl(next);
				});
				return () => {
					cancelled = true;
					controller.abort();
				};
			}, [
				active,
				wallpaper,
				customUrl,
				roll,
				pic
			]);
			(0, react.useEffect)(() => {
				if (!active || wallpaper !== "waifu" || reduced) return;
				const timer = setInterval(() => {
					setPic((p) => p + 1);
				}, ROTATE_MS$1);
				return () => {
					clearInterval(timer);
				};
			}, [
				active,
				wallpaper,
				reduced
			]);
			(0, react.useEffect)(() => {
				if (!active) return;
				const timer = setInterval(() => {
					setNow(Date.now());
				}, 1e3);
				return () => {
					clearInterval(timer);
				};
			}, [active]);
			(0, react.useEffect)(() => {
				if (!active || reduced || quality === "off") return;
				const canvas = canvasRef.current;
				/* v8 ignore next -- active renders the canvas in the same commit, so the ref is attached by effect time */
				if (canvas === null) return;
				const engine = new UwuEngine(canvas, quality);
				engine.start();
				const onResize = () => {
					engine.resize();
				};
				window.addEventListener("resize", onResize);
				return () => {
					window.removeEventListener("resize", onResize);
					engine.dispose();
				};
			}, [
				active,
				reduced,
				quality
			]);
			if (!active) return null;
			const grass = grassUntil > now;
			const goonSeconds = startedAt > 0 ? Math.max(0, Math.floor((now - startedAt) / 1e3)) : 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: GoonerBackdrop_module_css_default.layer,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: GoonerBackdrop_module_css_default.wallpaper,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: GoonerBackdrop_module_css_default.gradient }), url !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
							src: url,
							className: GoonerBackdrop_module_css_default.image,
							alt: "",
							"aria-hidden": "true"
						}, url)]
					}),
					!reduced && quality !== "off" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("canvas", {
						ref: canvasRef,
						className: GoonerBackdrop_module_css_default.canvas,
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: GoonerBackdrop_module_css_default.veil,
						"aria-hidden": "true",
						style: { backgroundColor: "rgba(28, 8, 40, " + opacity + ")" }
					}),
					goonSeconds > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: GoonerBackdrop_module_css_default.streak,
						"aria-hidden": "true",
						children: [
							"♡ ",
							t("gooner.streak"),
							" ",
							formatGoonTime(goonSeconds),
							" ♡"
						]
					}),
					grass && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: GoonerBackdrop_module_css_default.grass,
						"aria-hidden": "true",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: GoonerBackdrop_module_css_default.grassText,
							children: t("gooner.grass.overlay")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: GoonerBackdrop_module_css_default.grassField,
							children: "🌿🌱🍀☘️🌾🌿🌱🍀☘️🌾🌿🌱🍀"
						})]
					})
				]
			});
		}
		//#endregion
		//#region src/client/dom-backdrop.ts
		/** Custom event the store dispatches on opacity write (for same-tab updates). */
		const OPACITY_EVENT = "dsh-gooner-theme:opacity";
		/** Custom event dispatched on uwu quality write (for same-tab updates). */
		const QUALITY_EVENT = "dsh-gooner-theme:quality";
		/** Waifu roulette auto-rotation period (ms), matching GoonerBackdrop. */
		const ROTATE_MS = 10 * 6e4;
		/** Read the persisted opacity, clamped to [0, 1]; default 0.55. */
		function readOpacity() {
			if (typeof localStorage === "undefined") return .55;
			const raw = localStorage.getItem(OPACITY_STORAGE_KEY);
			if (raw === null) return .55;
			const v = Number.parseFloat(raw);
			return Number.isNaN(v) ? .55 : Math.max(0, Math.min(1, v));
		}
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
		function mountDomBackdrop(ctx) {
			if (prefersReducedMotion()) return () => {};
			const layer = document.createElement("div");
			layer.setAttribute("aria-hidden", "true");
			layer.style.cssText = "position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden";
			const gradient = document.createElement("div");
			gradient.style.cssText = "position:absolute;inset:0;background:radial-gradient(120% 90% at 15% 10%, rgba(255, 105, 180, 0.32), transparent 60%), radial-gradient(130% 100% at 85% 90%, rgba(150, 80, 255, 0.3), transparent 55%), linear-gradient(160deg, rgb(38, 12, 46) 0%, rgb(24, 8, 26) 55%, rgb(30, 10, 38) 100%)";
			const image = document.createElement("img");
			image.alt = "";
			image.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 20%;display:none;filter:brightness(0.9) saturate(1.15)";
			const canvas = document.createElement("canvas");
			canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
			const veil = document.createElement("div");
			veil.style.cssText = "position:absolute;inset:0";
			veil.style.backgroundColor = "rgba(28, 8, 40, " + readOpacity() + ")";
			const grass = document.createElement("div");
			grass.setAttribute("aria-hidden", "true");
			grass.style.cssText = "position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(16, 88, 38, 0.94)";
			const grassText = document.createElement("span");
			grassText.textContent = "GO TOUCH GRASS";
			grassText.style.cssText = "font-size:48px;font-weight:700;letter-spacing:0.08em;color:rgb(180, 255, 200);text-shadow:0 2px 12px rgba(0, 0, 0, 0.4)";
			const grassField = document.createElement("span");
			grassField.textContent = "🌿🌱🍀☘️🌾🌿🌱🍀☘️🌾🌿🌱🍀";
			grassField.style.cssText = "position:absolute;left:0;right:0;bottom:0;height:30%;font-size:42px;letter-spacing:18px;text-align:center";
			grass.append(grassText, grassField);
			layer.append(gradient, image, canvas, veil, grass);
			document.body.prepend(layer);
			const promoted = document.createElement("style");
			promoted.textContent = "body > #root{position:relative;z-index:1}";
			document.head.append(promoted);
			let engine = null;
			let quality = loadUwuQuality();
			let active = false;
			let grassTimer;
			let rotationTimer;
			const onOpacity = () => {
				veil.style.backgroundColor = "rgba(28, 8, 40, " + readOpacity() + ")";
			};
			window.addEventListener(OPACITY_EVENT, onOpacity);
			window.addEventListener("storage", onOpacity);
			const sync = () => {
				active = ctx.theme.getTheme().active.id === THEME_ID;
				layer.style.display = active ? "block" : "none";
				if (active && quality !== "off" && engine === null) {
					engine = new UwuEngine(canvas, quality);
					engine.start();
				} else if ((!active || quality === "off") && engine !== null) {
					engine.dispose();
					engine = null;
				}
			};
			sync();
			const onQuality = () => {
				quality = loadUwuQuality();
				sync();
			};
			window.addEventListener(QUALITY_EVENT, onQuality);
			window.addEventListener("storage", onQuality);
			const applyWallpaper = () => {
				const mode = loadWallpaperMode();
				if (mode === "waifu") {
					fetchWaifuUrl().then((url) => {
						if (url === null) return;
						image.src = url;
						image.style.display = "block";
					});
					return;
				}
				if (mode === "custom") {
					const custom = loadCustomUrl();
					if (custom.length === 0) {
						image.removeAttribute("src");
						image.style.display = "none";
					} else {
						image.src = custom;
						image.style.display = "block";
					}
					return;
				}
				image.removeAttribute("src");
				image.style.display = "none";
			};
			applyWallpaper();
			window.addEventListener(WALLPAPER_EVENT, applyWallpaper);
			window.addEventListener("storage", applyWallpaper);
			rotationTimer = setInterval(() => {
				if (active && loadWallpaperMode() === "waifu") applyWallpaper();
			}, ROTATE_MS);
			const onGrass = () => {
				grass.style.display = "flex";
				clearTimeout(grassTimer);
				grassTimer = setTimeout(() => {
					grass.style.display = "none";
				}, GRASS_MS);
			};
			window.addEventListener(GRASS_EVENT, onGrass);
			const offTheme = ctx.on("theme/change", sync);
			const onResize = () => {
				engine?.resize();
			};
			window.addEventListener("resize", onResize);
			return () => {
				clearInterval(rotationTimer);
				clearTimeout(grassTimer);
				window.removeEventListener("resize", onResize);
				window.removeEventListener(OPACITY_EVENT, onOpacity);
				window.removeEventListener(QUALITY_EVENT, onQuality);
				window.removeEventListener(WALLPAPER_EVENT, applyWallpaper);
				window.removeEventListener(GRASS_EVENT, onGrass);
				window.removeEventListener("storage", onOpacity);
				window.removeEventListener("storage", onQuality);
				window.removeEventListener("storage", applyWallpaper);
				offTheme();
				engine?.dispose();
				layer.remove();
				promoted.remove();
			};
		}
		/** Dispatch the custom event so the DOM fallback updates its veil on slider change. */
		function notifyOpacityChange() {
			window.dispatchEvent(new Event(OPACITY_EVENT));
		}
		/** Dispatch the custom event so the DOM fallback rebuilds its engine on quality change. */
		function notifyQualityChange() {
			window.dispatchEvent(new Event(QUALITY_EVENT));
		}
		//#endregion
		//#region src/client/locales.ts
		/** 'gooner' namespace dictionaries (the toggle, wallpaper, quality, and grass rows' copy). */
		/** Simplified Chinese dictionary (the key-set source of truth). */
		const zh = {
			"gooner.title": "绅士主题",
			"gooner.on": "已入洞",
			"gooner.off": "已出洞",
			"gooner.opacity": "洞穴调光",
			"gooner.grass": "摸摸草",
			"gooner.wallpaper.title": "老婆壁纸",
			"gooner.wallpaper.waifu": "老婆轮盘",
			"gooner.wallpaper.gradient": "樱花渐变",
			"gooner.wallpaper.custom": "自定义链接",
			"gooner.wallpaper.off": "关闭",
			"gooner.wallpaper.url": "图片链接",
			"gooner.wallpaper.next": "下一位老婆",
			"gooner.quality.title": "UwU 特效",
			"gooner.quality.full": "全力",
			"gooner.quality.lite": "省电",
			"gooner.quality.off": "关闭",
			"gooner.streak": "沉迷时长",
			"gooner.grass.overlay": "去摸草吧！"
		};
		/** English dictionary, checked complete against the zh key set. */
		const en = {
			"gooner.title": "Gooner theme",
			"gooner.on": "In the cave",
			"gooner.off": "Touching grass",
			"gooner.opacity": "Goon cave dimmer",
			"gooner.grass": "Touch grass",
			"gooner.wallpaper.title": "Waifu wallpaper",
			"gooner.wallpaper.waifu": "Waifu roulette",
			"gooner.wallpaper.gradient": "Sakura gradient",
			"gooner.wallpaper.custom": "Custom URL",
			"gooner.wallpaper.off": "Off",
			"gooner.wallpaper.url": "Image URL",
			"gooner.wallpaper.next": "Next waifu",
			"gooner.quality.title": "UwU effects",
			"gooner.quality.full": "Full send",
			"gooner.quality.lite": "Edging",
			"gooner.quality.off": "Off",
			"gooner.streak": "Gooning for",
			"gooner.grass.overlay": "GO TOUCH GRASS"
		};
		//#endregion
		//#region src/client/index.ts
		/** Dictionary namespace owned by this plugin. */
		const NS = "gooner";
		/**
		* Whether the persisted preference is the gooner theme id. The preference
		* union declares only the built-in ids, but the theme service stores any
		* registered id verbatim (its own setTheme widens the union the same way),
		* so the read is a string comparison.
		* @param preference - the persisted preference from a theme snapshot.
		*/
		const isGoonerPreference = (preference) => preference === THEME_ID;
		/** Required services: theme (register + snapshots), slots, and copy. */
		const inject = [
			"slots",
			"theme",
			"locale"
		];
		/**
		* Client plugin body: theme registration, dictionary, mirror store, and the
		* four slot entries.
		* @param ctx - client root context.
		*/
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en
			}), "ui-gooner-theme: dictionaries");
			const store = createGoonerThemeStore(loadUwuQuality(), loadWallpaperMode(), loadCustomUrl());
			let bound;
			let restoreTo;
			const sync = (snapshot) => {
				bound?.sync(isGoonerPreference(snapshot.preference), snapshot.active.id === THEME_ID, snapshot.revision);
			};
			ctx.effect(() => ctx.on("theme/change", sync), "ui-gooner-theme: theme sync");
			ctx.effect(() => ctx.theme.register(GOONER_THEME), "ui-gooner-theme: theme registration");
			const rowInject = (actions) => {
				bound = actions;
				sync(ctx.theme.getTheme());
				return {
					setGooner: (on) => {
						const preference = ctx.theme.getTheme().preference;
						if (on) {
							if (!isGoonerPreference(preference)) restoreTo = preference;
							ctx.theme.setTheme(THEME_ID);
						} else ctx.theme.setTheme(restoreTo ?? "system");
					},
					setOpacity: (opacity) => {
						actions.setOpacity(opacity);
						notifyOpacityChange();
					},
					touchGrass: () => {
						actions.setGrassUntil(Date.now() + GRASS_MS);
						notifyGrass();
					}
				};
			};
			const wallpaperInject = (actions) => {
				bound = actions;
				sync(ctx.theme.getTheme());
				return {
					setWallpaper: (mode) => {
						actions.setWallpaper(mode);
						notifyWallpaperChange();
					},
					setCustomUrl: (url) => {
						actions.setCustomUrl(url);
						notifyWallpaperChange();
					},
					nextWaifu: () => {
						actions.setRoll();
						notifyWallpaperChange();
					}
				};
			};
			const qualityInject = (actions) => {
				bound = actions;
				sync(ctx.theme.getTheme());
				return { setQuality: (quality) => {
					actions.setQuality(quality);
					notifyQualityChange();
				} };
			};
			const backdropInject = (actions) => {
				bound = actions;
				sync(ctx.theme.getTheme());
				return {};
			};
			ctx.slots.inject("settings.general.item", () => ctx.slots.register({
				name: "settings.general.item",
				id: "gooner",
				order: 13,
				store,
				locale: NS,
				inject: rowInject
			}, GoonerRow));
			ctx.slots.inject("settings.general.item", () => ctx.slots.register({
				name: "settings.general.item",
				id: "gooner-wallpaper",
				order: 14,
				store,
				locale: NS,
				inject: wallpaperInject
			}, WallpaperRow));
			ctx.slots.inject("settings.general.item", () => ctx.slots.register({
				name: "settings.general.item",
				id: "gooner-uwu-quality",
				order: 15,
				store,
				locale: NS,
				inject: qualityInject
			}, QualityRow));
			ctx.slots.inject("shell.backdrop", () => ctx.slots.register({
				name: "shell.backdrop",
				id: "gooner-cave",
				order: 0,
				store,
				locale: NS,
				inject: backdropInject
			}, GoonerBackdrop));
			ctx.effect(() => {
				let disposed = false;
				let fallbackDispose;
				const timer = setTimeout(() => {
					if (disposed || ctx.slots.spec("shell.backdrop") !== void 0) return;
					fallbackDispose = mountDomBackdrop(ctx);
				}, 0);
				return () => {
					disposed = true;
					clearTimeout(timer);
					fallbackDispose?.();
				};
			}, "ui-gooner-theme: dom fallback backdrop");
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map