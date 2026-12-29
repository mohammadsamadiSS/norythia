
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { Locale } from "@/types";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

export function SiteHeader({ locale }: { locale: Locale }) {
  const isFa = locale === "fa";
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const labels = isFa
    ? {
        about: "درباره ما",
        services: "خدمات",
        work: "نمونه‌کارها",
        process: "فرآیند همکاری",
        insights: "مجله",
        faq: "سؤالات متداول",
        contact: "شروع همکاری",
        openMenu: "باز کردن منو",
        closeMenu: "بستن منو",
        navigation: "منوی اصلی",
        home: "صفحه اصلی NORYTHIA",
      }
    : {
        about: "About",
        services: "Services",
        work: "Our Work",
        process: "Our Process",
        insights: "Insights",
        faq: "FAQ",
        contact: "Start a Project",
        openMenu: "Open menu",
        closeMenu: "Close menu",
        navigation: "Main navigation",
        home: "NORYTHIA home",
      };

  const links = [
    { href: `/${locale}/about`, label: labels.about },
    { href: `/${locale}/services`, label: labels.services },
    { href: `/${locale}/work`, label: labels.work },
    { href: `/${locale}/process`, label: labels.process },
    { href: `/${locale}/insights`, label: labels.insights },
    { href: `/${locale}/faq`, label: labels.faq },
  ];

  // Preserve the current page when switching languages.
  const pathWithoutLocale = pathname.replace(/^\/(fa|en)(?=\/|$)/, "");
  const targetLocale = isFa ? "en" : "fa";
  const languageHref = `/${targetLocale}${pathWithoutLocale}`;

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          className="brand"
          href={`/${locale}`}
          aria-label={labels.home}
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark">N</span>
          <span className="brand-name">
            NORYTHIA<span>®</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label={labels.navigation}>
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link
            className="language-link"
            href={languageHref}
            onClick={() => setMenuOpen(false)}
            aria-label={isFa ? "Switch to English" : "تغییر زبان به فارسی"}
          >
            {isFa ? "EN" : "فا"}
          </Link>

          <ThemeToggle />

          <Link
            className="header-contact"
            href={`/${locale}/contact`}
            onClick={() => setMenuOpen(false)}
          >
            {labels.contact}
            <ArrowUpRight size={15} />
          </Link>

          <button
            className="mobile-menu-toggle"
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={menuOpen ? labels.closeMenu : labels.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav ${menuOpen ? "is-open" : ""}`}
        aria-label={labels.navigation}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}

        <Link
          href={`/${locale}/contact`}
          onClick={() => setMenuOpen(false)}
        >
          {labels.contact}
          <ArrowUpRight size={16} />
        </Link>
      </nav>
    </header>
  );
}
