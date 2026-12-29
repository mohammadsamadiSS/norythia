
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Layers3,
  Orbit,
  Sparkles,
  Code2,
  MonitorSmartphone,
  Search,
  PenTool,
  Rocket,
  Check,
} from "lucide-react";
import type { Locale } from "@/types";

const content = {
  fa: {
    eyebrow: "NORYTHIA / خدمات",
    title: "ایده‌های بزرگ،",
    accent: "تجربه‌های دیجیتال متمایز.",
    description:
      "از طراحی تجربه کاربری تا توسعه محصولات دیجیتال؛ راهکارهایی می‌سازیم که زیبا، کاربردی و متناسب با اهداف کسب‌وکار باشند.",
    primary: "شروع یک پروژه",
    secondary: "مشاهده نمونه‌کارها",
    introLabel: "رویکرد ما",
    introTitle: "فقط محصول نمی‌سازیم؛ برای هر ایده، مسیر درستی طراحی می‌کنیم.",
    introDescription:
      "هر پروژه با شناخت نیازها آغاز می‌شود. سپس با طراحی هدفمند و توسعه اصولی، ایده را به تجربه‌ای قابل استفاده تبدیل می‌کنیم.",
    servicesLabel: "خدمات تخصصی",
    servicesTitle: "از ایده تا محصول نهایی، کنار شما هستیم.",
    servicesDescription:
      "سه حوزه اصلی فعالیت ما، برای ساخت و توسعه تجربه‌های دیجیتال.",
    services: [
      {
        number: "01",
        title: "طراحی تجربه دیجیتال",
        subtitle: "Digital Experience Design",
        description:
          "طراحی رابط کاربری و تجربه کاربری با تمرکز بر سادگی، زیبایی، دسترس‌پذیری و نیاز واقعی مخاطبان.",
        items: [
          "تحقیق و شناخت کاربران",
          "طراحی ساختار و مسیر کاربر",
          "طراحی رابط کاربری",
          "طراحی سیستم بصری",
        ],
        icon: "design",
        slug: "digital-experience-design",
        action: "مشاهده جزئیات خدمت",
      },
      {
        number: "02",
        title: "توسعه وب‌سایت و محصول",
        subtitle: "Web & Product Development",
        description:
          "توسعه وب‌سایت‌های مدرن و محصولات تحت وب با تمرکز بر عملکرد، واکنش‌گرایی و کیفیت فنی.",
        items: [
          "طراحی و توسعه وب‌سایت",
          "توسعه فروشگاه اینترنتی",
          "پیاده‌سازی رابط کاربری",
          "بهینه‌سازی عملکرد و سرعت",
        ],
        icon: "development",
        slug: "web-product-development",
        action: "مشاهده جزئیات خدمت",
      },
      {
        number: "03",
        title: "راهکارهای نرم‌افزاری",
        subtitle: "Custom Software Solutions",
        description:
          "ساخت راهکارهای دیجیتال متناسب با نیازهای خاص کسب‌وکارها و ساده‌سازی فرآیندهای پیچیده.",
        items: [
          "طراحی داشبوردهای مدیریتی",
          "توسعه اپلیکیشن‌های تحت وب",
          "طراحی تجربه محصولات دیجیتال",
          "ساختاردهی و مدیریت داده‌ها",
        ],
        icon: "software",
        slug: "custom-software-solutions",
        action: "مشاهده جزئیات خدمت",
      },
    ],
    processLabel: "فرآیند همکاری",
    processTitle: "یک مسیر روشن برای رسیدن به نتیجه.",
    steps: [
      {
        number: "01",
        title: "شناخت",
        description: "اهداف، نیازها و مسئله اصلی پروژه را بررسی می‌کنیم.",
      },
      {
        number: "02",
        title: "طراحی",
        description: "ساختار و تجربه بصری محصول را شکل می‌دهیم.",
      },
      {
        number: "03",
        title: "توسعه",
        description: "طرح نهایی را با کدنویسی اصولی پیاده‌سازی می‌کنیم.",
      },
      {
        number: "04",
        title: "تحویل",
        description: "جزئیات را بررسی و محصول را آماده انتشار می‌کنیم.",
      },
    ],
    principlesLabel: "استانداردهای ما",
    principlesTitle: "کیفیت، بخشی از فرآیند است؛ نه مرحله آخر آن.",
    principles: [
      "طراحی متناسب با هویت و هدف برند",
      "توجه به تجربه کاربری و دسترس‌پذیری",
      "ساختار فنی قابل توسعه",
      "توجه به عملکرد و واکنش‌گرایی",
    ],
    faqLabel: "پرسش‌های متداول",
    faqTitle: "پیش از شروع همکاری",
    faqs: [
      {
        q: "آیا امکان سفارش فقط طراحی یا فقط توسعه وجود دارد؟",
        a: "بله. بسته به نیاز پروژه، امکان همکاری در بخش طراحی، توسعه یا هر دو وجود دارد.",
      },
      {
        q: "فرآیند شروع یک پروژه چگونه است؟",
        a: "ابتدا درباره ایده، اهداف و نیازهای پروژه گفت‌وگو می‌کنیم. سپس محدوده کار و مسیر اجرایی مشخص می‌شود.",
      },
      {
        q: "آیا وب‌سایت‌ها برای موبایل هم بهینه می‌شوند؟",
        a: "بله. طراحی واکنش‌گرا و سازگاری با اندازه‌های مختلف صفحه‌نمایش، بخشی از رویکرد توسعه ماست.",
      },
      {
        q: "چطور می‌توانیم همکاری را آغاز کنیم؟",
        a: "از طریق صفحه تماس با ما اطلاعات اولیه پروژه را ارسال کنید تا گفت‌وگو را آغاز کنیم.",
      },
    ],
    ctaTitle: "ایده‌ای برای ساختن دارید؟",
    ctaDescription:
      "بیایید درباره نیازها و مسیر تبدیل ایده شما به یک محصول دیجیتال صحبت کنیم.",
    ctaButton: "شروع گفت‌وگو",
    workButton: "دیدن پروژه‌ها",
  },
  en: {
    eyebrow: "NORYTHIA / SERVICES",
    title: "Bold ideas.",
    accent: "Distinctive digital experiences.",
    description:
      "From user experience design to digital product development, we build solutions that are thoughtful, functional, and aligned with business goals.",
    primary: "Start a project",
    secondary: "Explore our work",
    introLabel: "Our approach",
    introTitle:
      "We don't just build products. We create the right direction for every idea.",
    introDescription:
      "Every project begins with understanding. Through intentional design and thoughtful development, we turn ideas into meaningful digital experiences.",
    servicesLabel: "What we do",
    servicesTitle: "From the first idea to the final product.",
    servicesDescription:
      "Our three core disciplines come together to shape better digital experiences.",
    services: [
      {
        number: "01",
        title: "Digital Experience Design",
        subtitle: "UX & UI Design",
        description:
          "User interface and experience design focused on clarity, usability, accessibility, and the needs of real people.",
        items: [
          "User research and discovery",
          "Information architecture",
          "User interface design",
          "Visual design systems",
        ],
        icon: "design",
        slug: "digital-experience-design",
        action: "Explore service details",
      },
      {
        number: "02",
        title: "Web & Product Development",
        subtitle: "Web Engineering",
        description:
          "Modern websites and web products developed with attention to performance, responsiveness, and technical quality.",
        items: [
          "Website design and development",
          "E-commerce development",
          "Frontend implementation",
          "Performance optimization",
        ],
        icon: "development",
        slug: "web-product-development",
        action: "Explore service details",
      },
      {
        number: "03",
        title: "Custom Software Solutions",
        subtitle: "Digital Products",
        description:
          "Purpose-built digital solutions that address specific business needs and simplify complex workflows.",
        items: [
          "Management dashboards",
          "Web application development",
          "Digital product experiences",
          "Data structure and management",
        ],
        icon: "software",
        slug: "custom-software-solutions",
        action: "Explore service details",
      },
    ],
    processLabel: "Our process",
    processTitle: "A clear path from idea to outcome.",
    steps: [
      {
        number: "01",
        title: "Discovery",
        description: "We understand the goals, needs, and core challenges.",
      },
      {
        number: "02",
        title: "Design",
        description: "We shape the product structure and visual experience.",
      },
      {
        number: "03",
        title: "Development",
        description: "We bring the approved direction to life through code.",
      },
      {
        number: "04",
        title: "Delivery",
        description: "We review the details and prepare the product for launch.",
      },
    ],
    principlesLabel: "Our standards",
    principlesTitle:
      "Quality is built into the process, not added at the end.",
    principles: [
      "Design aligned with brand identity and goals",
      "Attention to usability and accessibility",
      "Scalable technical foundations",
      "Performance and responsive design",
    ],
    faqLabel: "FAQ",
    faqTitle: "Before we get started",
    faqs: [
      {
        q: "Can I request design or development separately?",
        a: "Yes. Depending on your project, we can work on design, development, or both.",
      },
      {
        q: "How does a project get started?",
        a: "We begin with a conversation about your idea, goals, and requirements. Then we define the scope and execution plan.",
      },
      {
        q: "Are websites optimized for mobile devices?",
        a: "Yes. Responsive layouts and compatibility across screen sizes are part of our development approach.",
      },
      {
        q: "How can I start working with NORYTHIA?",
        a: "Send us your initial project details through the contact page and we can begin the conversation.",
      },
    ],
    ctaTitle: "Have an idea worth building?",
    ctaDescription:
      "Let's discuss your needs and find the right path to turn your idea into a digital product.",
    ctaButton: "Start a conversation",
    workButton: "Explore projects",
  },
} as const;

const serviceIcons = [
  <Layers3 size={25} key="design" />,
  <Code2 size={25} key="development" />,
  <Orbit size={25} key="software" />,
];

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = content[locale];

  return (
    <div className="services-page section-wrap">
      <section className="services-hero">
        <div className="services-hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            {t.eyebrow}
          </div>

          <h1>
            {t.title}
            <span>{t.accent}</span>
          </h1>

          <p>{t.description}</p>

          <div className="services-hero-actions">
            <Link
              className="button button-primary"
              href={`/${locale}/contact`}
            >
              {t.primary}
              <ArrowUpRight size={17} />
            </Link>

            <Link
              className="button button-quiet"
              href={`/${locale}/work`}
            >
              {t.secondary}
            </Link>
          </div>
        </div>

        <div className="services-hero-art" aria-hidden="true">
          <div className="services-art-orbit orbit-a" />
          <div className="services-art-orbit orbit-b" />
          <div className="services-art-orbit orbit-c" />
          <div className="services-art-core">
            <span>N</span>
          </div>
          <div className="services-art-caption">
            <Sparkles size={16} />
            <span>NORYTHIA®</span>
          </div>
          <span className="services-art-index">N° / 002</span>
        </div>

        <a className="services-scroll" href="#our-services">
          <ArrowDown size={15} />
          <span>{t.servicesLabel}</span>
        </a>
      </section>

      <section className="services-intro">
        <div className="services-section-label">
          <span>01</span>
          <span>{t.introLabel}</span>
        </div>

        <div className="services-intro-content">
          <h2>{t.introTitle}</h2>
          <p>{t.introDescription}</p>
        </div>

        <div className="services-intro-symbol" aria-hidden="true">
          <Orbit size={34} />
        </div>
      </section>

      <section className="services-offerings" id="our-services">
        <div className="services-section-heading">
          <div className="services-section-label">
            <span>02</span>
            <span>{t.servicesLabel}</span>
          </div>

          <div>
            <h2>{t.servicesTitle}</h2>
            <p>{t.servicesDescription}</p>
          </div>
        </div>

        <div className="services-offering-list">
          {t.services.map((service, index) => (
            <Link
              className="services-offering-card"
              key={service.number}
              href={`/${locale}/services/${service.slug}`}
              aria-label={`${service.title} — ${service.action}`}
            >
              <div className="offering-top">
                <span>{service.number} / 03</span>
                <span className="offering-icon">{serviceIcons[index]}</span>
              </div>

              <div className="offering-content">
                <span className="offering-subtitle">{service.subtitle}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <ul>
                  {service.items.map((item) => (
                    <li key={item}>
                      <Check size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="offering-bottom">
                <span>{service.action}</span>
                <ArrowUpRight size={19} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="services-process">
        <div className="services-section-heading">
          <div className="services-section-label">
            <span>03</span>
            <span>{t.processLabel}</span>
          </div>

          <div>
            <h2>{t.processTitle}</h2>
          </div>
        </div>

        <div className="services-steps">
          {t.steps.map((step, index) => (
            <article className="services-step" key={step.number}>
              <div className="services-step-top">
                <span>{step.number}</span>
                {index === 0 && <Search size={20} />}
                {index === 1 && <PenTool size={20} />}
                {index === 2 && <Code2 size={20} />}
                {index === 3 && <Rocket size={20} />}
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="services-principles">
        <div className="services-section-label">
          <span>04</span>
          <span>{t.principlesLabel}</span>
        </div>

        <div className="services-principles-content">
          <h2>{t.principlesTitle}</h2>

          <div className="services-principles-list">
            {t.principles.map((principle, index) => (
              <div className="services-principle" key={principle}>
                <span>0{index + 1}</span>
                <p>{principle}</p>
                <Check size={17} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="services-faq">
        <div className="services-section-heading">
          <div className="services-section-label">
            <span>05</span>
            <span>{t.faqLabel}</span>
          </div>

          <div>
            <h2>{t.faqTitle}</h2>
          </div>
        </div>

        <div className="services-faq-list">
          {t.faqs.map((faq, index) => (
            <details className="services-faq-item" key={faq.q}>
              <summary>
                <span className="faq-number">0{index + 1}</span>
                <span>{faq.q}</span>
                <span className="faq-plus">+</span>
              </summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="services-final-cta">
        <div className="services-cta-glow" aria-hidden="true" />

        <div className="services-cta-top">
          <span>NORYTHIA®</span>
          <span>N° / 002</span>
        </div>

        <div className="services-cta-content">
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaDescription}</p>

          <Link
            href={`/${locale}/contact`}
            className="button button-primary"
          >
            {t.ctaButton}
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="services-cta-bottom">
          <Link href={`/${locale}/work`}>{t.workButton}</Link>
          <MonitorSmartphone size={19} />
        </div>
      </section>
    </div>
  );
}
