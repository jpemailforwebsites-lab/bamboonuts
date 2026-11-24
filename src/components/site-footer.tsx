import { Link } from "@tanstack/react-router";
import { OpenAppLink } from "@/components/open-app";
import { copy, nav } from "@/content/copy";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-bar">
          <Link to="/" className="brand">
            <img src="/logo-icon.png" width={40} height={40} alt="" />
            <span className="wordmark">{copy.siteName}</span>
          </Link>
          <ul className="footer-nav">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} activeOptions={{ exact: item.to === "/" }}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <OpenAppLink className="btn btn-primary" />
        </div>
        <div className="footer-meta">
          <span>{copy.footer.copyright}</span>
          <span>{copy.footer.languages}</span>
        </div>
      </div>
    </footer>
  );
}
