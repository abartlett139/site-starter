import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-shell site-footer__inner">
        <p>&copy; {new Date().getFullYear()} {siteConfig.name}.</p>

        <nav className="footer-nav" aria-label="Footer navigation">
          {siteConfig.footerLinks.map((item) => (
            <Link key={item.label} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="site-shell footer-credit">
        Site template created by{" "}
        <a href={siteConfig.creator.url} target="_blank" rel="noreferrer">
          {siteConfig.creator.name}
        </a>
        .
      </div>
    </footer>
  );
}
