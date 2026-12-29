
import Link from "next/link";
import {
  ArrowUpRight,
  Orbit,
  Sparkles,
} from "lucide-react";
import { BackToTop } from "../BackToTop";
import type { Locale } from "@/types";

export function SiteFooter({ locale }: { locale: Locale }) {
  const isFa = locale === "fa";

  const content = {
    fa: {
      description:
        "ما در NORYTHIA تجربه‌های دیجیتال را با ترکیبی از طراحی خلاقانه، فناوری مدرن و نگاه آینده‌نگر خلق می‌کنیم.",
      navigation: "دسترسی سریع",
      services: "حوزه‌های تخصصی",
      contact: "شروع یک همکاری",
      links: [
        { label: "صفحه اصلی", href: `/${locale}` },
        { label: "درباره ما", href: `/${locale}/about` },
        { label: "خدمات", href: `/${locale}/services` },
        { label: "نمونه‌کارها", href: `/${locale}/work` },
        { label: "مجله", href: `/${locale}/insights` },
        { label: "سؤالات متداول", href: `/${locale}/faq` },
        { label: "تماس با ما", href: `/${locale}/contact` },
        { label: "حریم خصوصی", href: `/${locale}/privacy` },
        { label: "قوانین و شرایط استفاده", href: `/${locale}/terms` },
      ],
      serviceLinks: [
        "طراحی وب‌سایت",
        "توسعه وب",
        "طراحی محصولات دیجیتال",
        "تجربه کاربری و رابط کاربری",
      ],
      contactText: "ایده‌ای در ذهن دارید؟",
      contactButton: "شروع گفت‌وگو",
      bottomNote: "ساخته‌شده با نگاه به آینده.",
      concept: "پروژه مفهومی",
      backToTop: "بازگشت به بالا",
    },
    en: {
      description:
        "At NORYTHIA, we create digital experiences through thoughtful design, modern technology, and a forward-thinking perspective.",
      navigation: "Explore",
      services: "Expertise",
      contact: "Start a project",
      links: [
        { label: "Home", href: `/${locale}` },
        { label: "About", href: `/${locale}/about` },
        { label: "Services", href: `/${locale}/services` },
        { label: "Selected Work", href: `/${locale}/work` },
        { label: "Insights", href: `/${locale}/insights` },
        { label: "FAQ", href: `/${locale}/faq` },
        { label: "Contact", href: `/${locale}/contact` },
        { label: "Privacy Policy", href: `/${locale}/privacy` },
        { label: "Terms of Service", href: `/${locale}/terms` },
      ],
      serviceLinks: [
        "Website Design",
        "Web Development",
        "Digital Product Design",
        "UI / UX Design",
      ],
      contactText: "Have an idea in mind?",
      contactButton: "Let's Talk",
      bottomNote: "Built with tomorrow in mind.",
      concept: "Concept Project",
      backToTop: "Back to top",
    },
  };

  const t = content[locale];

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-column">
          <Link className="footer-brand" href={`/${locale}`}>
            NORYTHIA<span>®</span>
          </Link>

          <p className="footer-description">
            {t.description}
          </p>

          <div className="footer-social-note">
            <span className="footer-status-dot" />
            <span>
              {isFa
                ? "نگاهی تازه به دنیای دیجیتال"
                : "A fresh perspective on digital"}
            </span>
          </div>
        </div>

        <div className="footer-links-column">
          <h3>{t.navigation}</h3>

          <ul>
            {t.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>
                  {link.label}
                  <ArrowUpRight size={14} />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-links-column">
          <h3>{t.services}</h3>

          <ul>
            {t.serviceLinks.map((service) => (
              <li key={service}>
                <span>{service}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-contact-column">
          <span className="footer-contact-kicker">
            <Sparkles size={15} />
            {t.contact}
          </span>

          <h3>{t.contactText}</h3>

          <Link
            href={`/${locale}/contact`}
            className="footer-contact-button"
          >
            {t.contactButton}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-brand">
          <span className="footer-bottom-mark">
            <Orbit size={16} />
          </span>
          <span>NORYTHIA®</span>
          <span className="footer-separator">/</span>
          <span>{t.concept}</span>
        </div>

        <p className="footer-bottom-note">
          {t.bottomNote}
        </p>

        <BackToTop label={t.backToTop} />

        <span className="footer-copyright">
          © {new Date().getFullYear()} NORYTHIA
        </span>
      </div>
    </footer>
  );
}
