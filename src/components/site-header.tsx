import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-shell site-header__inner">
        <Link className="brand-mark" href="/" aria-label={`${siteConfig.name} home`}>
          <span className="brand-mark__icon" aria-hidden="true">
            S
          </span>
          <span>{siteConfig.name}</span>
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          {siteConfig.navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
