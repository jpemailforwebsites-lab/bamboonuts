import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { OpenAppLink } from "@/components/open-app";
import { copy, nav } from "@/content/copy";

function MenuIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <a className="skip" href="#content">
        {copy.nav.skip}
      </a>
      <div className="wrap bar">
        <Link to="/" className="brand" aria-label={copy.siteName}>
          <img src="/logo-icon.png" width={40} height={40} alt="" />
          <span className="wordmark">{copy.siteName}</span>
        </Link>
        <ul className="nav" aria-label={copy.nav.primary}>
          {nav.map((item) => (
            <li key={item.to}>
              <Link to={item.to} activeOptions={{ exact: item.to === "/" }}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <OpenAppLink className="btn btn-primary header-cta" />
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <MenuIcon open={open} />
          <span className="sr-only">{open ? copy.nav.closeMenu : copy.nav.openMenu}</span>
        </button>
      </div>
      {open ? (
        <div id="site-menu" className="mobile-panel">
          <nav className="wrap" aria-label={copy.nav.primary}>
            {nav.map((item) => (
              <Link key={item.to} to={item.to} activeOptions={{ exact: item.to === "/" }}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
