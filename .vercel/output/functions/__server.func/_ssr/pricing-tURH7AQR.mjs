import { a as copy } from "./copy-CTbZ9URE.mjs";
import { q as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pricing-tURH7AQR.js
var import_jsx_runtime = require_jsx_runtime();
function PricingPage() {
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
								children: copy.pricing.eyebrow
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: copy.pricing.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "lede",
								children: copy.pricing.lede
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pricing-grid",
						children: copy.pricing.plans.map((plan) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "price-col",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "badge",
									children: copy.pricing.badge
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "plan-name",
									children: plan.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "plan-price",
									children: plan.price
								})
							]
						}, plan.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "price-note",
						children: copy.pricing.note
					})
				]
			})
		})
	});
}
//#endregion
export { PricingPage as component };
