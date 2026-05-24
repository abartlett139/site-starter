import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-shell site-footer__inner">
        <p>&copy; {new Date().getFullYear()} {siteConfig.name}. Built for reuse.</p>

        <nav className="footer-nav" aria-label="Footer navigation">
          {siteConfig.footerLinks.map((item) => (
            <Link key={item.label} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
