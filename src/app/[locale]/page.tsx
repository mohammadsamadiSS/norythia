import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Layers3,
  Orbit,
  Sparkles,
  Building2,
  ShoppingBag,
  LayoutDashboard,
  Search,
  PenTool,
  Code2,
  Rocket,
} from "lucide-react";

import type { Locale } from "@/types";

const copy = {
  fa: {
    eyebrow: "استودیوی طراحی و توسعه محصولات دیجیتال",
    title: "فراتر از دیجیتال؛",
    accent: "به‌سوی فردا.",
    description:
      "ما تجربه‌های دیجیتال را با ترکیب تفکر استراتژیک، طراحی دقیق و مهندسی نرم‌افزار شکل می‌دهیم.",
    primary: "شروع یک پروژه",
    secondary: "شناخت NORYTHIA",
    scroll: "برای کشف بیشتر حرکت کنید",
    label: "زیرساخت اولیه برند",

    cardTitle: "ایده‌ها را به تجربه تبدیل می‌کنیم.",
    cardText: "طراحی هدفمند. توسعه قابل اتکا. نگاهی رو به آینده.",

    services: "حوزه‌های تخصصی",
    service1: "طراحی تجربه دیجیتال",
    service2: "توسعه وب‌سایت و محصول",
    service3: "راهکارهای نرم‌افزاری",

    servicesTitle: "راهکارهایی برای ساختن آینده دیجیتال",
    servicesDescription:
      "از شکل‌گیری ایده تا توسعه محصول؛ در هر مرحله کنار کسب‌وکارها هستیم.",
    serviceDetails: "مشاهده خدمات",

    serviceDescriptions: [
      "طراحی و توسعه وب‌سایت‌های حرفه‌ای، سریع و متناسب با هویت برند شما.",
      "ساخت فروشگاه‌های آنلاین با تجربه خرید روان و زیرساخت قابل توسعه.",
      "طراحی تجربه کاربری و توسعه نرم‌افزارهای تحت وب متناسب با نیاز کسب‌وکار.",
    ],

    projectsEyebrow: "پروژه‌های منتخب",
    projectsTitle: "ایده‌هایی که شکل دیجیتال گرفته‌اند.",
    projectsDescription:
      "نگاهی به مسیر طراحی ما؛ از هویت بصری و تجربه کاربری تا ساخت محصولات دیجیتال.",

    concept: "پروژه مفهومی",

    project1Category: "معماری و طراحی داخلی",
    project1Title: "AUREL Architecture",
    project1Description:
      "تجربه‌ای مینیمال و متمایز برای معرفی یک استودیوی معماری معاصر.",

    project2Category: "تجارت الکترونیک",
    project2Title: "FORME Objects",
    project2Description:
      "فروشگاهی مدرن با رویکردی Editorial برای نمایش محصولات طراحی‌شده.",

    project3Category: "محصول نرم‌افزاری",
    project3Title: "NEXORA Dashboard",
    project3Description:
      "داشبوردی یکپارچه برای مدیریت داده‌ها و ساده‌سازی تصمیم‌گیری.",

    projectView: "مشاهده پروژه",

    processEyebrow: "مسیر همکاری",
    processTitle: "از ایده تا تجربه‌ای ماندگار.",
    processDescription:
      "هر محصول موفق با یک مسیر روشن آغاز می‌شود. ما این مسیر را با دقت، شفافیت و تمرکز بر نتیجه پیش می‌بریم.",

    processSteps: [
      {
        title: "شناخت و کشف",
        description:
          "نیازها، اهداف و چالش‌های پروژه را بررسی می‌کنیم تا مسئله را به‌درستی بشناسیم.",
      },
      {
        title: "استراتژی و طراحی",
        description:
          "ساختار محصول، مسیر تجربه کاربری و زبان بصری مناسب را شکل می‌دهیم.",
      },
      {
        title: "توسعه و اجرا",
        description:
          "طرح تأییدشده را با کدنویسی اصولی و توجه به کیفیت فنی به محصول تبدیل می‌کنیم.",
      },
      {
        title: "آزمایش و تحویل",
        description:
          "عملکرد و جزئیات را بررسی می‌کنیم و نسخه نهایی را برای انتشار آماده می‌سازیم.",
      },
    ],

    ctaEyebrow: "گام بعدی",
    ctaTitle: "آینده دیجیتال شما از اینجا آغاز می‌شود.",
    ctaDescription:
      "اگر ایده‌ای برای ساختن دارید، بیایید درباره تبدیل آن به یک تجربه دیجیتال متمایز صحبت کنیم.",
    ctaButton: "شروع گفت‌وگو",
    ctaFootnote:
      "هر همکاری بزرگ، با یک گفت‌وگوی ساده آغاز می‌شود.",

    note: "این وب‌سایت در حال ساخت است",
  },

  en: {
    eyebrow: "Digital Product & Web Development Studio",
    title: "Beyond digital.",
    accent: "Into tomorrow.",
    description:
      "We shape digital experiences through strategic thinking, considered design, and thoughtful software engineering.",
    primary: "Start a project",
    secondary: "Discover NORYTHIA",
    scroll: "Scroll to explore",
    label: "Brand foundation",

    cardTitle: "Turning ideas into experiences.",
    cardText:
      "Intentional design. Reliable development. A future-focused mindset.",

    services: "What we focus on",
    service1: "Digital experience design",
    service2: "Web & product development",
    service3: "Custom software solutions",

    servicesTitle: "Digital solutions built for what's next.",
    servicesDescription:
      "From the first idea to a fully developed product, we help businesses move forward.",
    serviceDetails: "Explore service",

    serviceDescriptions: [
      "Professional, fast websites shaped around your brand identity.",
      "Online stores built around seamless shopping experiences and scalable foundations.",
      "User-centered experiences and web applications tailored to business needs.",
    ],

    projectsEyebrow: "Selected projects",
    projectsTitle: "Ideas shaped into digital experiences.",
    projectsDescription:
      "A look into our design direction, from visual identity and user experience to digital product development.",

    concept: "Concept Project",

    project1Category: "Architecture & Interior",
    project1Title: "AUREL Architecture",
    project1Description:
      "A minimal and distinctive digital presence for a contemporary architecture studio.",

    project2Category: "E-commerce",
    project2Title: "FORME Objects",
    project2Description:
      "An editorial-inspired online store designed to showcase thoughtfully curated products.",

    project3Category: "Digital Product",
    project3Title: "NEXORA Dashboard",
    project3Description:
      "A unified dashboard concept for managing data and simplifying business decisions.",

    projectView: "Explore project",

    processEyebrow: "Our process",
    processTitle: "From an idea to a lasting experience.",
    processDescription:
      "Every successful product starts with a clear direction. We move through each stage with care, clarity, and a focus on outcomes.",

    processSteps: [
      {
        title: "Discovery",
        description:
          "We explore your goals, requirements, and challenges to understand the problem clearly.",
      },
      {
        title: "Strategy & Design",
        description:
          "We shape the product structure, user journey, and visual language around your needs.",
      },
      {
        title: "Development",
        description:
          "We turn the approved direction into a product through thoughtful engineering and implementation.",
      },
      {
        title: "Testing & Delivery",
        description:
          "We review functionality and details, then prepare the final product for launch.",
      },
    ],

    ctaEyebrow: "WHAT'S NEXT",
    ctaTitle: "Your next digital chapter starts here.",
    ctaDescription:
      "Have an idea worth building? Let's talk about turning it into a distinctive digital experience.",
    ctaButton: "Start a conversation",
    ctaFootnote:
      "Every great collaboration begins with a conversation.",

    note: "This website is under development",
  },
} as const;

const processIcons = [
  <Search size={23} key="discovery" />,
  <PenTool size={23} key="design" />,
  <Code2 size={23} key="development" />,
  <Rocket size={23} key="delivery" />,
];

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

if (locale !== "fa" && locale !== "en") {
  notFound();
}

const t = copy[locale];

  const projects = [
    {
      number: "01",
      title: t.project1Title,
      category: t.project1Category,
      description: t.project1Description,
      type: "architecture",
      icon: <Building2 size={18} />,
    },
    {
      number: "02",
      title: t.project2Title,
      category: t.project2Category,
      description: t.project2Description,
      type: "commerce",
      icon: <ShoppingBag size={18} />,
    },
    {
      number: "03",
      title: t.project3Title,
      category: t.project3Category,
      description: t.project3Description,
      type: "dashboard",
      icon: <LayoutDashboard size={18} />,
    },
  ];

  const services = [
    {
      number: "01",
      title: t.service1,
      description: t.serviceDescriptions[0],
      icon: <Layers3 size={23} />,
    },
    {
      number: "02",
      title: t.service2,
      description: t.serviceDescriptions[1],
      icon: <Orbit size={23} />,
    },
    {
      number: "03",
      title: t.service3,
      description: t.serviceDescriptions[2],
      icon: <Sparkles size={23} />,
    },
  ];

  return (
    <div className="home-page">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="hero-section section-wrap">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            {t.eyebrow}
          </div>

          <h1>
            {t.title}
            <span>{t.accent}</span>
          </h1>

          <p className="hero-description">
            {t.description}
          </p>

          <div className="hero-actions">
            <Link
              className="button button-primary"
              href={`/${locale}/contact`}
            >
              {t.primary}
              <ArrowUpRight size={17} />
            </Link>

            <Link
              className="button button-quiet"
              href={`/${locale}/about`}
            >
              {t.secondary}
            </Link>
          </div>

          <div className="scroll-hint">
            <ArrowDown size={15} />
            <span>{t.scroll}</span>
          </div>
        </div>

        <div
          className="hero-art"
          aria-label="Abstract NORYTHIA brand artwork"
        >
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-orbit orbit-three" />

          <div className="art-core">
            <span>N</span>
          </div>

          <div className="art-caption">
            <span className="caption-line" />
            <span>{t.label}</span>
          </div>

          <div className="art-index">N° / 001</div>
        </div>

        <div className="hero-bottom-line">
          <span>NORYTHIA®</span>
          <span>DESIGN · TECHNOLOGY · DIRECTION</span>
          <span>EST. CONCEPT / 2026</span>
        </div>
      </section>


      {/* =====================================
          INTRODUCTION SECTION
      ===================================== */}

      <section className="intro-section section-wrap">
        <div className="section-kicker">
          <span>01</span>
          <span>{t.services}</span>
        </div>

        <div className="intro-content">
          <h2>{t.cardTitle}</h2>
          <p>{t.cardText}</p>
        </div>

        <div className="focus-grid">
          <article className="focus-card">
            <div className="focus-icon">
              <Sparkles size={21} />
            </div>

            <span className="focus-number">01 / 03</span>
            <h3>{t.service1}</h3>
          </article>

          <article className="focus-card">
            <div className="focus-icon">
              <Orbit size={21} />
            </div>

            <span className="focus-number">02 / 03</span>
            <h3>{t.service2}</h3>
          </article>

          <article className="focus-card">
            <div className="focus-icon">
              <Layers3 size={21} />
            </div>

            <span className="focus-number">03 / 03</span>
            <h3>{t.service3}</h3>
          </article>
        </div>
      </section>


      {/* =====================================
          SERVICES SECTION
      ===================================== */}

      <section className="services-section section-wrap">
        <div className="services-heading">
          <div className="section-kicker">
            <span>02</span>
            <span>
              {locale === "fa" ? "خدمات ما" : "OUR SERVICES"}
            </span>
          </div>

          <div className="services-heading-content">
            <h2>{t.servicesTitle}</h2>
            <p>{t.servicesDescription}</p>
          </div>
        </div>

        <div className="services-list">
          {services.map((service) => (
            <Link
              href={`/${locale}/services`}
              className="service-row"
              key={service.number}
            >
              <span className="service-row-number">
                {service.number}
              </span>

              <span className="service-row-icon">
                {service.icon}
              </span>

              <span className="service-row-content">
                <strong>{service.title}</strong>
                <span>{service.description}</span>
              </span>

              <span className="service-row-link">
                {t.serviceDetails}
                <ArrowUpRight size={18} />
              </span>
            </Link>
          ))}
        </div>
      </section>


      {/* =====================================
          FEATURED PROJECTS SECTION
      ===================================== */}

      <section className="projects-section section-wrap">
        <div className="projects-heading">
          <div className="section-kicker">
            <span>03</span>
            <span>{t.projectsEyebrow}</span>
          </div>

          <div className="projects-heading-content">
            <h2>{t.projectsTitle}</h2>
            <p>{t.projectsDescription}</p>
          </div>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <Link
              href={`/${locale}/work`}
              className="project-card"
              key={project.number}
            >
              <div
                className={`project-visual project-visual-${project.type}`}
              >
                <div className="project-visual-top">
                  <span>{project.number} / 03</span>

                  <span className="project-concept">
                    {t.concept}
                  </span>
                </div>

                {project.type === "architecture" && (
                  <div className="architecture-art">
                    <div className="architecture-frame">
                      <div className="architecture-sun" />

                      <div className="architecture-building building-one" />

                      <div className="architecture-building building-two" />

                      <div className="architecture-ground" />

                      <span className="architecture-word">
                        AUREL
                      </span>
                    </div>
                  </div>
                )}

                {project.type === "commerce" && (
                  <div className="commerce-art">
                    <div className="commerce-heading">
                      <span>FORME</span>
                      <span>OBJECTS / 2026</span>
                    </div>

                    <div className="commerce-products">
                      <div className="commerce-product product-one">
                        <div className="product-shape shape-one" />
                        <span>01</span>
                      </div>

                      <div className="commerce-product product-two">
                        <div className="product-shape shape-two" />
                        <span>02</span>
                      </div>

                      <div className="commerce-product product-three">
                        <div className="product-shape shape-three" />
                        <span>03</span>
                      </div>
                    </div>

                    <div className="commerce-bottom">
                      <span>OBJECTS FOR LIVING</span>
                      <span>EST. 2026</span>
                    </div>
                  </div>
                )}

                {project.type === "dashboard" && (
                  <div className="dashboard-art">
                    <div className="dashboard-window">
                      <div className="dashboard-sidebar">
                        <span className="dashboard-logo">N.</span>

                        <span className="dashboard-side-item active" />
                        <span className="dashboard-side-item" />
                        <span className="dashboard-side-item" />
                        <span className="dashboard-side-item" />
                      </div>

                      <div className="dashboard-main">
                        <div className="dashboard-topbar">
                          <span />
                          <span />
                        </div>

                        <div className="dashboard-welcome">
                          <span />
                          <span />
                        </div>

                        <div className="dashboard-stats">
                          <div />
                          <div />
                          <div />
                        </div>

                        <div className="dashboard-chart">
                          <div className="chart-lines">
                            <span />
                            <span />
                            <span />
                          </div>

                          <div className="chart-bars">
                            {[
                              35, 55, 42, 75, 58, 88, 65, 95,
                            ].map((height, index) => (
                              <span
                                key={index}
                                style={{ height: `${height}%` }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="project-visual-icon">
                  {project.icon}
                </div>
              </div>

              <div className="project-card-content">
                <div className="project-category">
                  {project.category}
                </div>

                <div className="project-title-row">
                  <h3>{project.title}</h3>

                  <span className="project-arrow">
                    <ArrowUpRight size={19} />
                  </span>
                </div>

                <p>{project.description}</p>

                <div className="project-card-footer">
                  <span>{t.concept}</span>
                  <span>{t.projectView}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>


      {/* =====================================
          OUR PROCESS SECTION
      ===================================== */}

      <section className="process-section section-wrap">
        <div className="process-heading">
          <div className="section-kicker">
            <span>04</span>
            <span>{t.processEyebrow}</span>
          </div>

          <div className="process-heading-content">
            <h2>{t.processTitle}</h2>
            <p>{t.processDescription}</p>
          </div>
        </div>

        <div className="process-grid">
          {t.processSteps.map((step, index) => (
            <article
              className="process-card"
              key={step.title}
            >
              <div className="process-card-top">
                <span className="process-number">
                  0{index + 1}
                </span>

                <span className="process-icon">
                  {processIcons[index]}
                </span>
              </div>

              <div className="process-connector">
                <span />
              </div>

              <div className="process-card-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="process-bottom-line">
          <span>NORYTHIA®</span>

          <span>
            {locale === "fa"
              ? "از نخستین ایده تا آخرین جزئیات"
              : "FROM THE FIRST IDEA TO THE FINAL DETAIL"}
          </span>
        </div>
      </section>


      {/* =====================================
          FINAL CTA SECTION
      ===================================== */}

      <section className="final-cta-section section-wrap">
        <div className="final-cta-card">
          <div className="final-cta-glow" />

          <div className="final-cta-top">
            <span className="final-cta-eyebrow">
              <span />
              {t.ctaEyebrow}
            </span>

            <span className="final-cta-index">
              N° / 005
            </span>
          </div>

          <div className="final-cta-content">
            <h2>{t.ctaTitle}</h2>

            <p>{t.ctaDescription}</p>

            <Link
              href={`/${locale}/contact`}
              className="final-cta-button"
            >
              <span>{t.ctaButton}</span>
              <ArrowUpRight size={20} />
            </Link>
          </div>

          <div className="final-cta-bottom">
            <span>NORYTHIA®</span>
            <span>{t.ctaFootnote}</span>
          </div>
        </div>
      </section>


      {/* =====================================
          DEVELOPMENT NOTE
      ===================================== */}

      <div className="development-note">
        {t.note}
      </div>

    </div>
  );
}