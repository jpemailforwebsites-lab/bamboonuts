import { i as __toESM } from "../_runtime.mjs";
import { a as copy } from "./copy-CTbZ9URE.mjs";
import { J as require_react, b as Link, q as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as OpenAppLink } from "./router-DtID3SD2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-B4MyLsLo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* One continuous Home demo.
* Each frame is fully visible for 4s, then crossfades for 1.2s, including into the next part.
*/
var HOLD = 4e3;
var FADE = 1200;
var EASE = {
	x1: .4,
	y1: 0,
	x2: .2,
	y2: 1
};
function sample(t, p1, p2) {
	const u = 1 - t;
	return 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t;
}
/** cubic-bezier(0.4, 0, 0.2, 1) */
function ease(amount) {
	const x = Math.min(1, Math.max(0, amount));
	let lo = 0;
	let hi = 1;
	for (let i = 0; i < 14; i += 1) {
		const mid = (lo + hi) / 2;
		if (sample(mid, EASE.x1, EASE.x2) < x) lo = mid;
		else hi = mid;
	}
	return sample((lo + hi) / 2, EASE.y1, EASE.y2);
}
var parts = [
	{
		id: "track",
		label: "1 Track",
		frames: [
			{
				src: "/demo/1-track/02.webp",
				caption: "Set your rows"
			},
			{
				src: "/demo/1-track/05.webp",
				caption: "Every vine tracked"
			},
			{
				src: "/demo/1-track/08.webp",
				caption: "Your block at a glance"
			}
		]
	},
	{
		id: "lab",
		label: "2 Lab tests",
		frames: [
			{
				src: "/demo/2-lab/01.webp",
				caption: "Upload your petiole test"
			},
			{
				src: "/demo/2-lab/03.webp",
				caption: "Add the petiole lab report"
			},
			{
				src: "/demo/3-plan/04.webp",
				caption: "Soil report uploaded"
			},
			{
				src: "/demo/2-lab/06.webp",
				caption: "Petiole and soil both in"
			}
		]
	},
	{
		id: "plan",
		label: "3 Plan",
		frames: [{
			src: "/demo/3-plan/01.webp",
			caption: "Your season plan"
		}, {
			src: "/demo/3-plan/07.webp",
			caption: "Potassium set to 100 lb/ac"
		}]
	},
	{
		id: "apply",
		label: "4 Apply",
		frames: [{
			src: "/demo/4-apply/01.webp",
			caption: "Apply at the right stage"
		}, {
			src: "/demo/4-apply/05.webp",
			caption: "Products at a glance"
		}]
	}
];
var partStarts = [];
var beats = [];
var cursor = 0;
parts.forEach((part, partIndex) => {
	partStarts.push(cursor);
	part.frames.forEach((frame) => {
		beats.push({
			part: partIndex,
			src: frame.src,
			caption: frame.caption,
			start: cursor,
			end: cursor + HOLD + FADE
		});
		cursor += 5200;
	});
});
var TOTAL = cursor;
function shotAt(time) {
	const t = (time % TOTAL + TOTAL) % TOTAL;
	let index = beats.findIndex((beat) => t >= beat.start && t < beat.end);
	if (index < 0) index = beats.length - 1;
	const beat = beats[index];
	const next = beats[(index + 1) % beats.length];
	const local = t - beat.start;
	const drift = 1 + .03 * (Math.min(local, HOLD) / HOLD);
	const partStart = partStarts[beat.part];
	const partEnd = beat.part + 1 < partStarts.length ? partStarts[beat.part + 1] : TOTAL;
	const progress = Math.min(1, (t - partStart) / (partEnd - partStart));
	if (local < 4e3) return {
		part: beat.part,
		progress,
		layers: [{
			key: beat.src,
			src: beat.src,
			opacity: 1,
			scale: drift
		}],
		captions: [{
			key: beat.caption,
			text: beat.caption,
			opacity: 1
		}]
	};
	const faded = ease((local - HOLD) / FADE);
	return {
		part: beat.part,
		progress,
		layers: [{
			key: `${beat.src}-out`,
			src: beat.src,
			opacity: 1 - faded,
			scale: drift
		}, {
			key: `${next.src}-in`,
			src: next.src,
			opacity: faded,
			scale: 1
		}],
		captions: [{
			key: `${beat.caption}-out`,
			text: beat.caption,
			opacity: 1 - faded
		}, {
			key: `${next.caption}-in`,
			text: next.caption,
			opacity: faded
		}]
	};
}
function still(part) {
	const frame = parts[part].frames[0];
	return {
		part,
		progress: 1,
		layers: [{
			key: frame.src,
			src: frame.src,
			opacity: 1,
			scale: 1
		}],
		captions: [{
			key: frame.caption,
			text: frame.caption,
			opacity: 1
		}]
	};
}
function useReducedMotion() {
	const [reduced, setReduced] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const query = window.matchMedia("(prefers-reduced-motion: reduce)");
		const sync = () => setReduced(query.matches);
		sync();
		query.addEventListener("change", sync);
		return () => query.removeEventListener("change", sync);
	}, []);
	return reduced;
}
function HomeDemo() {
	const reduced = useReducedMotion();
	const [shot, setShot] = (0, import_react.useState)(() => shotAt(0));
	const commandRef = (0, import_react.useRef)(null);
	const swipe = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (reduced) {
			setShot(still(0));
			return;
		}
		let frameId = 0;
		let last = performance.now();
		let time = 0;
		const tick = (now) => {
			const delta = document.hidden ? 0 : Math.min(48, now - last);
			last = now;
			if (commandRef.current != null) {
				time = partStarts[commandRef.current];
				commandRef.current = null;
			}
			time += delta;
			if (time >= TOTAL) time %= TOTAL;
			setShot(shotAt(time));
			frameId = requestAnimationFrame(tick);
		};
		frameId = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frameId);
	}, [
		reduced,
		HOLD,
		FADE,
		TOTAL
	]);
	function pick(index) {
		const next = (index + parts.length) % parts.length;
		if (reduced) {
			setShot(still(next));
			return;
		}
		commandRef.current = next;
	}
	const sources = parts.flatMap((part) => part.frames.map((frame) => frame.src));
	const caption = shot.captions.reduce((best, item) => item.opacity > best.opacity ? item : best, shot.captions[0]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "demo-module",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "demo-preload",
			"aria-hidden": "true",
			children: sources.map((src) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src,
				alt: ""
			}, src))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "demo-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "demo-steps",
				role: "tablist",
				"aria-label": "Demo progress",
				children: parts.map((part, index) => {
					const selected = index === shot.part;
					const fill = index < shot.part ? 1 : selected ? shot.progress : 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: selected ? "demo-step is-active" : "demo-step",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							"aria-selected": selected,
							onClick: () => pick(index),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "demo-label",
								children: part.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "demo-progress",
								role: "progressbar",
								"aria-valuemin": 0,
								"aria-valuemax": 100,
								"aria-valuenow": Math.round(fill * 100),
								"aria-label": part.label,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { transform: `scaleX(${fill})` } })
							})]
						})
					}, part.id);
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "demo-phone",
				onPointerDown: (event) => {
					swipe.current = {
						x: event.clientX,
						y: event.clientY
					};
				},
				onPointerUp: (event) => {
					const start = swipe.current;
					swipe.current = null;
					if (!start) return;
					const dx = event.clientX - start.x;
					const dy = event.clientY - start.y;
					if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
					pick(shot.part + (dx < 0 ? 1 : parts.length - 1));
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "demo-bezel",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "demo-screen",
						children: [shot.layers.map((layer) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "demo-layer",
							style: {
								opacity: layer.opacity,
								transform: `scale(${layer.scale})`
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								className: "demo-frame",
								src: layer.src,
								alt: "",
								draggable: false
							})
						}, layer.key)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: caption.text
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "demo-caption-stack",
					children: shot.captions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "demo-caption",
						style: { opacity: item.opacity },
						children: item.text
					}, item.key))
				})]
			})]
		})]
	});
}
function HomePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "content",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "hero",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hero-bg",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/mood/vineyard-dusk.jpg",
					alt: ""
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap hero-grid",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hero-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: copy.home.eyebrow
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "display",
							children: copy.home.headline.split(", ").map((part, index, all) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [part, index < all.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [",", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {})] }) : null] }, part))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "lede",
							children: copy.home.lede
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "btn-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OpenAppLink, { className: "btn btn-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/features",
								className: "btn btn-secondary",
								children: copy.home.allFeatures
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeDemo, {})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "band",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "band-bg",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/mood/vineyard-texture.jpg",
					alt: ""
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: copy.home.closeTitle }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "lede",
						children: copy.home.closeBody
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "btn-row",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OpenAppLink, { className: "btn btn-primary" })
					})
				]
			})]
		})]
	});
}
//#endregion
export { HomePage as component };
