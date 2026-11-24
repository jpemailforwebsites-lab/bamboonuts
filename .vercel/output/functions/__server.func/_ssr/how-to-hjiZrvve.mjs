import { i as __toESM } from "../_runtime.mjs";
import { a as copy, i as VIDEO_URL, r as VIDEO_POSTER } from "./copy-CTbZ9URE.mjs";
import { J as require_react, q as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/how-to-hjiZrvve.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PlayIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
			points: "8,5 19,12 8,19",
			fill: "currentColor"
		})
	});
}
function VideoSlot({ url, title, poster, feature = false }) {
	const ref = (0, import_react.useRef)(null);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	function play() {
		const video = ref.current;
		if (!video) return;
		setPlaying(true);
		video.play();
	}
	const media = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
		ref,
		playsInline: true,
		preload: "metadata",
		poster,
		controls: playing,
		"aria-label": title,
		onPlay: () => setPlaying(true),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", {
			src: url,
			type: "video/mp4"
		})
	});
	if (feature) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "device-bezel",
		children: [media, playing ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "play-scrim",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "play",
			type: "button",
			"aria-label": title,
			onClick: play,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayIcon, {})
		})] })]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "poster",
		children: [media, playing ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "play-scrim",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "play",
			type: "button",
			"aria-label": title,
			onClick: play,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayIcon, {})
		})] })]
	});
}
function HowToPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		id: "content",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-head",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: copy.howTo.eyebrow
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: copy.howTo.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "lede",
								children: copy.pages.howTo.description
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "season-walk",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "video-tile",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoSlot, {
								url: VIDEO_URL,
								poster: VIDEO_POSTER,
								title: copy.howTo.seasonTitle
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "body",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: copy.howTo.seasonTitle })
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "video-grid",
						children: copy.howTo.videos.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "video-tile",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoSlot, {
								url: item.src,
								poster: item.poster,
								title: item.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "body",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: item.title })
							})]
						}, item.id))
					})
				]
			})
		})
	});
}
//#endregion
export { HowToPage as component };
