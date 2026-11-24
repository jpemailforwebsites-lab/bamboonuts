import { a as copy } from "./copy-CTbZ9URE.mjs";
import { q as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as OpenAppLink } from "./router-DtID3SD2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/features-DFi6Ndtb.js
var import_jsx_runtime = require_jsx_runtime();
function PhoneFrame({ src, alt }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
		className: "device",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "device-bezel",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src,
				alt,
				width: 674,
				height: 1460
			})
		})
	});
}
function FeaturesPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "content",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section features-page",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-head",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: copy.features.eyebrow
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: copy.features.title }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "lede",
							children: copy.features.lede
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "feature-list",
					children: copy.features.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "feature-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneFrame, {
							src: item.src,
							alt: item.alt
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "feature-copy",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: item.title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "lead",
									children: item.lead
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "detail",
									children: item.detail
								})
							]
						})]
					}, item.title))
				})]
			})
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
export { FeaturesPage as component };
