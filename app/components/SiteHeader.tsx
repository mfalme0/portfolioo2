"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme/ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/experience", label: "Experience" },
  { href: "/homelab", label: "Homelab" },
  { href: "/projects", label: "Projects" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header" aria-label="Primary navigation">
      <div className="brand">
        <Link className="brand-mark" href="/" aria-label="Joseph Gitau Chege home">
          Joseph Gitau Chege
        </Link>
        <span className="brand-tag">Nairobi, Kenya</span>
      </div>
      <nav className="nav">
        {links.map((link) => {
          const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link"
              aria-current={isActive ? "page" : undefined}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
      <ThemeToggle />
    </header>
  );
}
