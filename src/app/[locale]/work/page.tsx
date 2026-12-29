
import Link from "next/link";
import {
  ArrowUpLeft,
  ArrowUpRight,
  Layers3,
  Compass,
  Code2,
  Sparkles,
} from "lucide-react";
import type { Locale } from "@/types";

const content = {
  fa: {
    hero: {
      eyebrow: "NORYTHIA / منتخب پروژه‌ها",
      title: "ایده‌ها،",
      accent: "در قالب تجربه.",
      description:
        "مجموعه‌ای از پروژه‌های مفهومی در حوزه طراحی و توسعه محصولات دیجیتال؛ هرکدام با هویت بصری، رویکرد و هدفی مستقل.",
      note: "سه مسیر متفاوت. یک استاندارد مشترک.",
    },
    intro: {
      eyebrow: "SELECTED CONCEPTS / پروژه‌های منتخب",
      title: "طراحی با هدف، توسعه با دقت.",
      description:
        "در این مجموعه، سه ایده متفاوت را بررسی می‌کنیم تا توانایی‌های طراحی رابط کاربری، تجربه کاربری و توسعه وب را در سناریوهای گوناگون نشان دهیم.",
    },
    projects: [
      {
        number: "01",
        category: "طراحی وب‌سایت / معماری",
        title: "FORMA",
        subtitle: "Architecture & Interior",
        description:
          "یک تجربه دیجیتال مینیمال برای استودیوی معماری؛ با تمرکز بر نمایش پروژه‌ها، ترکیب‌بندی بصری و روایت تصویری.",
        tags: ["UI/UX Design", "Web Development", "Responsive"],
        visual: "architecture",
        status: "پروژه مفهومی",
        accent: "فضا، فرم، سکوت.",
      },
      {
        number: "02",
        category: "تجارت الکترونیک",
        title: "VELORA",
        subtitle: "Premium E-commerce",
        description:
          "یک فروشگاه آنلاین با رویکردی لوکس و مدرن؛ طراحی‌شده برای ارائه محصول، تجربه خرید روان و هویت بصری متمایز.",
        tags: ["E-commerce", "UI Design", "Frontend"],
        visual: "commerce",
        status: "پروژه مفهومی",
        accent: "جزئیات، تجربه، انتخاب.",
      },
      {
        number: "03",
        category: "محصول نرم‌افزاری / SaaS",
        title: "NEXORA",
        subtitle: "Analytics Dashboard",
        description:
          "یک داشبورد مدیریتی مفهومی با ساختار داده‌محور؛ برای نمایش اطلاعات، تحلیل شاخص‌ها و مدیریت ساده‌تر فرایندها.",
        tags: ["Dashboard", "Data Visualization", "Frontend"],
        visual: "dashboard",
        status: "پروژه مفهومی",
        accent: "داده‌ها، شفافیت، کنترل.",
      },
    ],
    approach: {
      eyebrow: "BEHIND THE WORK / پشت هر پروژه",
      title: "فقط ظاهر نیست؛ تفکر پشت طراحی مهم است.",
      description:
        "هر پروژه از شناخت مسئله شروع می‌شود. سپس ساختار، تجربه کاربری و زبان بصری آن شکل می‌گیرد و در نهایت به یک محصول منسجم تبدیل می‌شود.",
      items: [
        {
          title: "تفکر طراحی",
          description: "شناخت مسئله و انتخاب راه‌حل مناسب.",
        },
        {
          title: "تجربه کاربری",
          description: "ساخت مسیرهای ساده و قابل فهم برای کاربران.",
        },
        {
          title: "توسعه دقیق",
          description: "تبدیل طرح به محصولی سریع و واکنش‌گرا.",
        },
      ],
    },
    closing: {
      eyebrow: "HAVE A PROJECT IN MIND?",
      title: "شاید پروژه بعدی، متعلق به شما باشد.",
      description:
        "اگر ایده‌ای برای ساخت یک تجربه دیجیتال دارید، می‌توانیم درباره مسیر تبدیل آن به محصول گفتگو کنیم.",
      contact: "شروع همکاری",
      services: "مشاهده خدمات",
    },
  },
  en: {
    hero: {
      eyebrow: "NORYTHIA / SELECTED WORK",
      title: "Ideas,",
      accent: "shaped into experiences.",
      description:
        "A collection of conceptual projects exploring digital design and development, each with its own identity, approach, and purpose.",
      note: "Three different directions. One shared standard.",
    },
    intro: {
      eyebrow: "SELECTED CONCEPTS",
      title: "Designed with purpose. Built with precision.",
      description:
        "This collection explores three different ideas, demonstrating interface design, user experience, and web development across distinct scenarios.",
    },
    projects: [
      {
        number: "01",
        category: "WEB DESIGN / ARCHITECTURE",
        title: "FORMA",
        subtitle: "Architecture & Interior",
        description:
          "A minimal digital experience for an architecture studio, focused on project presentation, visual composition, and storytelling.",
        tags: ["UI/UX Design", "Web Development", "Responsive"],
        visual: "architecture",
        status: "CONCEPT PROJECT",
        accent: "Space, form, silence.",
      },
      {
        number: "02",
        category: "COMMERCE / E-COMMERCE",
        title: "VELORA",
        subtitle: "Premium E-commerce",
        description:
          "A refined online store concept designed around product presentation, a smooth shopping experience, and a distinctive visual identity.",
        tags: ["E-commerce", "UI Design", "Frontend"],
        visual: "commerce",
        status: "CONCEPT PROJECT",
        accent: "Detail, experience, choice.",
      },
      {
        number: "03",
        category: "SOFTWARE / SAAS",
        title: "NEXORA",
        subtitle: "Analytics Dashboard",
        description:
          "A conceptual management dashboard with a data-driven structure for monitoring information, analyzing metrics, and simplifying workflows.",
        tags: ["Dashboard", "Data Visualization", "Frontend"],
        visual: "dashboard",
        status: "CONCEPT PROJECT",
        accent: "Data, clarity, control.",
      },
    ],
    approach: {
      eyebrow: "BEHIND THE WORK",
      title: "It is not just about how it looks.",
      description:
        "Every project begins with understanding the problem. Its structure, user experience, and visual language follow, coming together as one coherent product.",
      items: [
        {
          title: "Design thinking",
          description: "Understanding the problem and choosing the right solution.",
        },
        {
          title: "User experience",
          description: "Creating clear and intuitive journeys for users.",
        },
        {
          title: "Precise development",
          description: "Turning designs into responsive, reliable products.",
        },
      ],
    },
    closing: {
      eyebrow: "HAVE A PROJECT IN MIND?",
      title: "Perhaps the next project is yours.",
      description:
        "If you have an idea for a digital experience, let's discuss how it can become a product.",
      contact: "Start a conversation",
      services: "Explore services",
    },
  },
} as const;

const projectIcons = [Compass, Sparkles, Layers3];

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = content[locale];
  const isFa = locale === "fa";
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

  return (
    <div className={`work-page ${isFa ? "work-fa" : "work-en"}`}>
      <section className="work-hero">
        <div className="work-hero-grid" aria-hidden="true" />
        <div className="work-container work-hero-inner">
          <div className="work-hero-copy">
            <span className="work-eyebrow">
              <span className="work-eyebrow-dot" />
              {t.hero.eyebrow}
            </span>

            <h1>
              {t.hero.title}
              <span>{t.hero.accent}</span>
            </h1>

            <p>{t.hero.description}</p>

            <a href="#selected-work" className="work-explore-link">
              {isFa ? "مشاهده پروژه‌ها" : "Explore selected work"}
              <Arrow size={17} />
            </a>
          </div>

          <div className="work-hero-art" aria-hidden="true">
            <div className="work-art-ring ring-one" />
            <div className="work-art-ring ring-two" />
            <div className="work-art-ring ring-three" />
            <div className="work-art-core">
              <Layers3 size={55} strokeWidth={0.9} />
              <span>N.</span>
            </div>
            <span className="work-art-label label-one">DESIGN / 001</span>
            <span className="work-art-label label-two">DIGITAL / 2026</span>
            <span className="work-art-cross">+</span>
          </div>
        </div>

        <div className="work-container work-hero-bottom">
          <span>NORYTHIA®</span>
          <span>{t.hero.note}</span>
          <span>01 — 03</span>
        </div>
      </section>

      <section className="work-intro section-wrap" id="selected-work">
        <div className="work-container work-intro-inner">
          <div>
            <span className="work-eyebrow">{t.intro.eyebrow}</span>
            <h2>{t.intro.title}</h2>
          </div>
          <p>{t.intro.description}</p>
        </div>
      </section>

      <section className="work-projects">
        <div className="work-container">
          <div className="work-project-list">
            {t.projects.map((project, index) => {
              const Icon = projectIcons[index];

              return (
                <article
                  className={`work-project work-project-${project.visual}`}
                  key={project.number}
                >
                  <div className="work-project-visual">
                    <div className="work-visual-top">
                      <span>{project.number} / 03</span>
                      <span>{project.status}</span>
                    </div>

                    {project.visual === "architecture" && (
                      <div className="forma-scene">
                        <div className="forma-sun" />
                        <div className="forma-building building-back" />
                        <div className="forma-building building-front">
                          <div className="forma-window" />
                          <div className="forma-window" />
                          <div className="forma-window" />
                        </div>
                        <div className="forma-ground" />
                        <span className="forma-caption">F O R M A</span>
                        <span className="forma-caption-small">ARCHITECTURE STUDIO</span>
                      </div>
                    )}

                    {project.visual === "commerce" && (
                      <div className="velora-scene">
                        <div className="velora-orb" />
                        <div className="velora-product">
                          <div className="velora-bottle-cap" />
                          <div className="velora-bottle">
                            <span>V</span>
                            <small>VELORA</small>
                          </div>
                        </div>
                        <div className="velora-side-product" />
                        <span className="velora-caption">THE ART OF DETAILS</span>
                      </div>
                    )}

                    {project.visual === "dashboard" && (
                      <div className="nexora-scene">
                        <div className="nexora-window">
                          <div className="nexora-sidebar">
                            <span className="nexora-logo">N.</span>
                            <i />
                            <i />
                            <i />
                            <i />
                          </div>
                          <div className="nexora-main">
                            <div className="nexora-topbar">
                              <span>Overview</span>
                              <span>•••</span>
                            </div>
                            <div className="nexora-metrics">
                              <div><small>Revenue</small><b>$24.8k</b></div>
                              <div><small>Growth</small><b>+18.4%</b></div>
                            </div>
                            <div className="nexora-chart">
                              <span />
                              <span />
                              <span />
                              <span />
                              <span />
                              <span />
                              <span />
                              <span />
                              <span />
                              <span />
                              <span />
                              <span />
                            </div>
                            <div className="nexora-chart-label">PERFORMANCE OVERVIEW</div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="work-visual-bottom">
                      <span>{project.accent}</span>
                      <Icon size={20} strokeWidth={1.4} />
                    </div>
                  </div>

                  <div className="work-project-info">
                    <div className="work-project-meta">
                      <span>{project.category}</span>
                      <span>{project.number}</span>
                    </div>

                    <h3>{project.title}</h3>
                    <span className="work-project-subtitle">
                      {project.subtitle}
                    </span>

                    <p>{project.description}</p>

                    <div className="work-project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <div className="work-project-status">
                      <span className="work-status-dot" />
                      {project.status}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="work-approach">
        <div className="work-container">
          <div className="work-approach-heading">
            <span className="work-eyebrow">{t.approach.eyebrow}</span>
            <h2>{t.approach.title}</h2>
            <p>{t.approach.description}</p>
          </div>

          <div className="work-approach-grid">
            {t.approach.items.map((item, index) => {
              const icons = [Compass, Sparkles, Code2];
              const Icon = icons[index];

              return (
                <article className="work-approach-card" key={item.title}>
                  <span>0{index + 1}</span>
                  <Icon size={27} strokeWidth={1.4} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="work-closing section-wrap">
        <div className="work-container">
          <div className="work-closing-card">
            <div className="work-closing-orbit" aria-hidden="true" />
            <div className="work-closing-content">
              <span className="work-eyebrow">{t.closing.eyebrow}</span>
              <h2>{t.closing.title}</h2>
              <p>{t.closing.description}</p>

              <div className="work-closing-actions">
                <Link
                  href={`/${locale}/contact`}
                  className="work-primary-link"
                >
                  {t.closing.contact}
                  <Arrow size={17} />
                </Link>
                <Link
                  href={`/${locale}/services`}
                  className="work-secondary-link"
                >
                  {t.closing.services}
                </Link>
              </div>
            </div>
            <span className="work-closing-brand">NORYTHIA®</span>
          </div>
        </div>
      </section>
    </div>
  );
}
