
import Link from "next/link";
import {
  ArrowUpLeft,
  ArrowUpRight,
  MessageCircle,
  Sparkles,
  Clock3,
} from "lucide-react";
import type { Locale } from "@/types";
import { ContactForm } from "../contact/ContactForm";

const content = {
  fa: {
    hero: {
      eyebrow: "NORYTHIA / ارتباط با ما",
      title: "هر ایده بزرگی،",
      accent: "با یک گفتگو شروع می‌شود.",
      description:
        "ایده یا پروژه‌ای در ذهن دارید؟ درباره آن با ما صحبت کنید. اولین قدم برای ساخت یک تجربه دیجیتال ارزشمند، همین‌جاست.",
    },
    form: {
      eyebrow: "SEND AN INQUIRY / ارسال درخواست",
      title: "درباره پروژه‌تان بگویید.",
      description:
        "اطلاعات اولیه را وارد کنید تا درخواست شما در این مرحله بررسی و آماده پیگیری شود.",
    },
    side: {
      eyebrow: "LET'S CONNECT / در ارتباط باشیم",
      title: "گفتگو، نقطه شروع است.",
      description:
        "چه یک ایده اولیه داشته باشید و چه به دنبال توسعه یک محصول مشخص باشید، می‌توانیم درباره نیازها و مسیر مناسب آن گفتگو کنیم.",
      items: [
        {
          title: "شروع با شفافیت",
          description: "نیازها و انتظارات پروژه را از ابتدا مشخص می‌کنیم.",
        },
        {
          title: "تمرکز بر راهکار",
          description: "به جای پیچیده‌کردن مسیر، راه‌حل مناسب را بررسی می‌کنیم.",
        },
        {
          title: "نگاه به نتیجه",
          description: "هدف، ساخت تجربه‌ای کاربردی و قابل توسعه است.",
        },
      ],
      noteTitle: "یک قدم تا شروع",
      noteDescription:
        "فرم را تکمیل کنید و اطلاعات اولیه پروژه را ثبت کنید.",
    },
    footer: {
      title: "هنوز در حال بررسی ایده‌تان هستید؟",
      description:
        "می‌توانید ابتدا با خدمات و نمونه‌کارهای مفهومی NORYTHIA آشنا شوید.",
      services: "مشاهده خدمات",
      work: "دیدن نمونه‌کارها",
    },
  },
  en: {
    hero: {
      eyebrow: "NORYTHIA / CONTACT",
      title: "Every great idea",
      accent: "starts with a conversation.",
      description:
        "Have an idea or a project in mind? Let's talk about it. The first step toward building a meaningful digital experience starts here.",
    },
    form: {
      eyebrow: "SEND AN INQUIRY",
      title: "Tell us about your project.",
      description:
        "Share a few initial details so your inquiry can be prepared for follow-up.",
    },
    side: {
      eyebrow: "LET'S CONNECT",
      title: "Every conversation is a starting point.",
      description:
        "Whether you have an early idea or a clearly defined product, we can discuss your needs and explore the right direction.",
      items: [
        {
          title: "Start with clarity",
          description: "Define project needs and expectations from the beginning.",
        },
        {
          title: "Focus on solutions",
          description: "Explore the right approach without unnecessary complexity.",
        },
        {
          title: "Think about outcomes",
          description: "The goal is to create a useful and adaptable experience.",
        },
      ],
      noteTitle: "One step to begin",
      noteDescription: "Complete the form to record your initial project details.",
    },
    footer: {
      title: "Still exploring your idea?",
      description:
        "You can first explore NORYTHIA's services and conceptual projects.",
      services: "Explore services",
      work: "View selected work",
    },
  },
};

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = content[locale];
  const isFa = locale === "fa";
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

  return (
    <div className={`contact-page ${isFa ? "contact-fa" : "contact-en"}`}>
      <section className="contact-hero">
        <div className="contact-hero-grid" aria-hidden="true" />

        <div className="contact-container contact-hero-inner">
          <span className="contact-eyebrow">
            <span className="contact-eyebrow-dot" />
            {t.hero.eyebrow}
          </span>

          <h1>
            {t.hero.title}
            <span>{t.hero.accent}</span>
          </h1>

          <p>{t.hero.description}</p>

          <a href="#contact-main" className="contact-hero-link">
            {isFa ? "ثبت درخواست" : "Send an inquiry"}
            <Arrow size={17} />
          </a>
        </div>

        <div className="contact-hero-decoration" aria-hidden="true">
          <div className="contact-orbit orbit-a" />
          <div className="contact-orbit orbit-b" />
          <div className="contact-orbit orbit-c" />
          <div className="contact-orbit-center">
            <MessageCircle size={42} strokeWidth={1} />
          </div>
          <Sparkles className="contact-sparkle" size={24} />
        </div>
      </section>

      <section className="contact-main section-wrap" id="contact-main">
        <div className="contact-container contact-main-grid">
          <div className="contact-form-panel">
            <div className="contact-section-heading">
              <span className="contact-eyebrow">{t.form.eyebrow}</span>
              <h2>{t.form.title}</h2>
              <p>{t.form.description}</p>
            </div>

            <ContactForm locale={locale} />
          </div>

          <aside className="contact-side">
            <span className="contact-eyebrow">{t.side.eyebrow}</span>
            <h2>{t.side.title}</h2>
            <p className="contact-side-description">{t.side.description}</p>

            <div className="contact-side-list">
              {t.side.items.map((item, index) => {
                const icons = [MessageCircle, Sparkles, Clock3];
                const Icon = icons[index];

                return (
                  <div className="contact-side-item" key={item.title}>
                    <div className="contact-side-icon">
                      <Icon size={20} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="contact-side-note">
              <span className="contact-note-line" />
              <div>
                <h3>{t.side.noteTitle}</h3>
                <p>{t.side.noteDescription}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="contact-footer-section section-wrap">
        <div className="contact-container">
          <div className="contact-footer-card">
            <div className="contact-footer-content">
              <span className="contact-eyebrow">NORYTHIA® / NEXT STEP</span>
              <h2>{t.footer.title}</h2>
              <p>{t.footer.description}</p>

              <div className="contact-footer-links">
                <Link
                  href={`/${locale}/services`}
                  className="contact-footer-primary"
                >
                  {t.footer.services}
                  <Arrow size={16} />
                </Link>

                <Link
                  href={`/${locale}/work`}
                  className="contact-footer-secondary"
                >
                  {t.footer.work}
                </Link>
              </div>
            </div>

            <div className="contact-footer-mark" aria-hidden="true">
              N.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
