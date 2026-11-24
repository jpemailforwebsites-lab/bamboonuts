import { i as __toESM } from "../_runtime.mjs";
import { a as copy, n as CONTACT_EMAIL } from "./copy-CTbZ9URE.mjs";
import { J as require_react, q as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-JEkbT7zb.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ContactForm() {
	const [sent, setSent] = (0, import_react.useState)(false);
	if (sent) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "form",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "thanks",
			role: "status",
			children: copy.contact.thanks
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "form",
		noValidate: false,
		onSubmit: (event) => {
			event.preventDefault();
			if (!event.currentTarget.reportValidity()) return;
			setSent(true);
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "hint",
				children: copy.contact.required
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "field",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "name",
					children: copy.contact.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "name",
					name: "name",
					type: "text",
					autoComplete: "name",
					required: true
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "field",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "email",
					children: copy.contact.email
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "email",
					name: "email",
					type: "email",
					autoComplete: "email",
					required: true
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "field",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "vineyard",
					children: copy.contact.vineyard
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "vineyard",
					name: "vineyard",
					type: "text",
					autoComplete: "organization",
					required: true
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "field",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "message",
					children: copy.contact.message
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					id: "message",
					name: "message",
					required: true
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "btn btn-primary",
				type: "submit",
				children: copy.contact.send
			})
		]
	});
}
function ContactPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		id: "content",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap contact-grid",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: copy.contact.eyebrow
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: copy.contact.title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "lede",
						children: copy.contact.lede
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("address", {
						className: "email-line",
						children: [
							copy.contact.emailLabel,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `mailto:${CONTACT_EMAIL}`,
								children: CONTACT_EMAIL
							})
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactForm, {})]
			})
		})
	});
}
//#endregion
export { ContactPage as component };
