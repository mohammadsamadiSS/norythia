
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpLeft,
  ArrowUpRight,
  MessageCircle,
  Compass,
  PenTool,
  Code2,
  FlaskConical,
  Rocket,
  Check,
  Layers3,
} from "lucide-react";
import type { Locale } from "@/types";

const content = {
  fa: {
    hero: {
      eyebrow: "NORYTHIA / فرآیند همکاری",
      title: "از ایده تا اجرا؛",
      accent: "با یک مسیر روشن.",
      description:
        "هر محصول دیجیتال موفق، نتیجه تصمیم‌های درست در مسیر توسعه است. ما این مسیر را به مراحل مشخص، شفاف و هدفمند تقسیم می‌کنیم.",
      button: "مراحل همکاری",
    },
    intro: {
      eyebrow: "OUR APPROACH / رویکرد ما",
      title: "ساختن، فقط نوشتن کد نیست.",
      description:
        "پیش از هر خط کد، باید مسئله را شناخت، مسیر را طراحی کرد و هدف را مشخص ساخت. فرآیند ما بر پایه همین تفکر شکل گرفته است.",
    },
    steps: [
      {
        number: "01",
        title: "شناخت و گفتگو",
        subtitle: "DISCOVERY",
        description:
          "در ابتدا درباره ایده، اهداف، مخاطبان و نیازهای پروژه گفتگو می‌کنیم تا مسئله و انتظارات به‌درستی مشخص شوند.",
        points: [
          "شناخت نیازها و اهداف",
          "بررسی مخاطبان پروژه",
          "تعیین محدوده اولیه کار",
        ],
        duration: "شروع همکاری",
      },
      {
        number: "02",
        title: "استراتژی و برنامه‌ریزی",
        subtitle: "STRATEGY",
        description:
          "بر اساس اطلاعات مرحله قبل، ساختار پروژه، اولویت‌ها و مسیر اجرایی را مشخص می‌کنیم تا توسعه هدفمند پیش برود.",
        points: [
          "تعیین ساختار و معماری",
          "مشخص‌کردن اولویت‌ها",
          "برنامه‌ریزی مراحل اجرا",
        ],
        duration: "تعیین مسیر",
      },
      {
        number: "03",
        title: "طراحی تجربه و رابط",
        subtitle: "DESIGN",
        description:
          "تجربه کاربری و رابط بصری را با توجه به هویت برند و نیاز کاربران طراحی می‌کنیم تا محصول هم کاربردی باشد و هم منسجم.",
        points: [
          "طراحی تجربه کاربری",
          "طراحی رابط بصری",
          "آماده‌سازی طرح نهایی",
        ],
        duration: "تبدیل ایده به طرح",
      },
      {
        number: "04",
        title: "توسعه و پیاده‌سازی",
        subtitle: "DEVELOPMENT",
        description:
          "طرح تأییدشده به یک محصول دیجیتال واقعی تبدیل می‌شود. در این مرحله روی کیفیت کد، عملکرد و واکنش‌گرایی تمرکز می‌کنیم.",
        points: [
          "پیاده‌سازی ساختار فنی",
          "توسعه بخش‌های اصلی",
          "بهینه‌سازی تجربه کاربری",
        ],
        duration: "ساخت محصول",
      },
      {
        number: "05",
        title: "بررسی و بهینه‌سازی",
        subtitle: "QUALITY ASSURANCE",
        description:
          "بخش‌های مختلف محصول را بررسی می‌کنیم تا مشکلات احتمالی شناسایی و تجربه نهایی در دستگاه‌ها و اندازه‌های مختلف یکپارچه شود.",
        points: [
          "بررسی عملکرد و جزئیات",
          "تست واکنش‌گرایی",
          "رفع ایرادهای شناسایی‌شده",
        ],
        duration: "کنترل کیفیت",
      },
      {
        number: "06",
        title: "تحویل و ادامه مسیر",
        subtitle: "DELIVERY",
        description:
          "پس از تکمیل بررسی‌ها، محصول آماده تحویل می‌شود. همچنین مسیر توسعه و بهبودهای احتمالی آینده مشخص خواهد شد.",
        points: [
          "آماده‌سازی نسخه نهایی",
          "تحویل خروجی پروژه",
          "بررسی مسیر توسعه آینده",
        ],
        duration: "تکمیل پروژه",
      },
    ],
    principles: {
      eyebrow: "OUR PRINCIPLES / اصول همکاری",
      title: "در تمام مراحل، چه چیزهایی مهم‌اند؟",
      items: [
        {
          title: "شفافیت",
          description: "هر مرحله و هدف آن باید برای طرفین روشن باشد.",
        },
        {
          title: "ارتباط مستمر",
          description: "تصمیم‌های مهم با گفتگو و هماهنگی پیش می‌روند.",
        },
        {
          title: "کیفیت",
          description: "جزئیات فنی و بصری بخشی از کیفیت محصول هستند.",
        },
        {
          title: "هدفمندی",
          description: "هر تصمیم باید در خدمت نیاز واقعی پروژه باشد.",
        },
      ],
    },
    cta: {
      eyebrow: "YOUR PROJECT / پروژه شما",
      title: "آماده شروع یک مسیر تازه هستید؟",
      description:
        "ایده‌تان را با ما مطرح کنید تا درباره نیازها و مسیر مناسب اجرای آن گفتگو کنیم.",
      button: "شروع گفتگو",
      secondary: "مشاهده خدمات",
    },
  },
  en: {
    hero: {
      eyebrow: "NORYTHIA / OUR PROCESS",
      title: "From idea to execution,",
      accent: "with a clear direction.",
      description:
        "Every successful digital product is shaped by thoughtful decisions. We organize the journey into clear, purposeful stages.",
      button: "Explore the process",
    },
    intro: {
      eyebrow: "OUR APPROACH",
      title: "Building is more than writing code.",
      description:
        "Before the first line of code, we need to understand the problem, define the direction, and establish a clear goal. Our process begins with that mindset.",
    },
    steps: [
      {
        number: "01",
        title: "Discovery & Conversation",
        subtitle: "DISCOVERY",
        description:
          "We begin by discussing the idea, goals, audience, and project requirements to establish a shared understanding.",
        points: [
          "Understand needs and goals",
          "Identify the target audience",
          "Define the initial scope",
        ],
        duration: "Getting started",
      },
      {
        number: "02",
        title: "Strategy & Planning",
        subtitle: "STRATEGY",
        description:
          "Using the insights gathered, we define the project structure, priorities, and execution roadmap.",
        points: [
          "Define structure and architecture",
          "Set project priorities",
          "Plan execution stages",
        ],
        duration: "Setting direction",
      },
      {
        number: "03",
        title: "Experience & Interface Design",
        subtitle: "DESIGN",
        description:
          "We design the user experience and visual interface around the brand identity and user needs.",
        points: [
          "Design user experience",
          "Create the visual interface",
          "Prepare the final design",
        ],
        duration: "From idea to design",
      },
      {
        number: "04",
        title: "Development & Implementation",
        subtitle: "DEVELOPMENT",
        description:
          "The approved design becomes a working digital product, with a focus on code quality, performance, and responsiveness.",
        points: [
          "Implement the technical structure",
          "Develop core features",
          "Optimize the user experience",
        ],
        duration: "Building the product",
      },
      {
        number: "05",
        title: "Review & Optimization",
        subtitle: "QUALITY ASSURANCE",
        description:
          "We review the product to identify potential issues and ensure a consistent experience across devices and screen sizes.",
        points: [
          "Review functionality and details",
          "Test responsive behavior",
          "Resolve identified issues",
        ],
        duration: "Quality review",
      },
      {
        number: "06",
        title: "Delivery & What's Next",
        subtitle: "DELIVERY",
        description:
          "After the final review, the product is prepared for delivery and potential future improvements are considered.",
        points: [
          "Prepare the final version",
          "Deliver project outputs",
          "Explore future improvements",
        ],
        duration: "Project completion",
      },
    ],
    principles: {
      eyebrow: "OUR PRINCIPLES",
      title: "What matters throughout the journey?",
      items: [
        {
          title: "Transparency",
          description: "Every stage and its purpose should be clear to everyone.",
        },
        {
          title: "Communication",
          description: "Important decisions are made through collaboration.",
        },
        {
          title: "Quality",
          description: "Technical and visual details are part of product quality.",
        },
        {
          title: "Purpose",
          description: "Every decision should serve a real project need.",
        },
      ],
    },
    cta: {
      eyebrow: "YOUR PROJECT",
      title: "Ready to begin something new?",
      description:
        "Share your idea with us and let's discuss the right direction for bringing it to life.",
      button: "Start a conversation",
      secondary: "Explore services",
    },
  },
};

const stepIcons = [
  MessageCircle,
  Compass,
  PenTool,
  Code2,
  FlaskConical,
  Rocket,
];

export default async function ProcessPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = content[locale];
  const isFa = locale === "fa";
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

  return (
    <div className={`process-page ${isFa ? "process-fa" : "process-en"}`}>
      <section className="process-hero">
        <div className="process-hero-grid" aria-hidden="true" />

        <div className="process-container process-hero-inner">
          <span className="process-eyebrow">
            <span className="process-eyebrow-dot" />
            {t.hero.eyebrow}
          </span>

          <h1>
            {t.hero.title}
            <span>{t.hero.accent}</span>
          </h1>

          <p>{t.hero.description}</p>

          <a href="#process-steps" className="process-hero-button">
            {t.hero.button}
            <ArrowDown size={17} />
          </a>
        </div>

        <div className="process-hero-symbol" aria-hidden="true">
          <div className="process-symbol-ring ring-one" />
          <div className="process-symbol-ring ring-two" />
          <div className="process-symbol-ring ring-three" />
          <div className="process-symbol-core">
            <Layers3 size={43} strokeWidth={1.2} />
          </div>
          <span className="process-symbol-number">N° / 06</span>
        </div>
      </section>

      <section className="process-intro section-wrap">
        <div className="process-container process-intro-grid">
          <div>
            <span className="process-eyebrow">{t.intro.eyebrow}</span>
            <h2>{t.intro.title}</h2>
          </div>

          <p>{t.intro.description}</p>
        </div>
      </section>

      <section
        className="process-steps section-wrap"
        id="process-steps"
      >
        <div className="process-container">
          <div className="process-steps-heading">
            <span className="process-eyebrow">
              NORYTHIA / 06 STAGES
            </span>
            <h2>{isFa ? "مسیر شکل‌گیری یک محصول" : "The journey of a product"}</h2>
            <p>
              {isFa
                ? "هر مرحله بخشی از یک مسیر منسجم است؛ از شناخت مسئله تا تحویل راهکار."
                : "Each stage is part of a connected journey, from understanding the problem to delivering the solution."}
            </p>
          </div>

          <div className="process-timeline">
            {t.steps.map((step, index) => {
              const Icon = stepIcons[index];

              return (
                <article className="process-step" key={step.number}>
                  <div className="process-step-marker">
                    <span>{step.number}</span>
                    <div className="process-step-icon">
                      <Icon size={22} strokeWidth={1.5} />
                    </div>
                  </div>

                  <div className="process-step-card">
                    <div className="process-step-topline">
                      <span>{step.subtitle}</span>
                      <span>{step.duration}</span>
                    </div>

                    <h3>{step.title}</h3>
                    <p className="process-step-description">
                      {step.description}
                    </p>

                    <div className="process-step-points">
                      {step.points.map((point) => (
                        <div className="process-step-point" key={point}>
                          <Check size={15} />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <span className="process-step-index" aria-hidden="true">
                    {step.number}
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="process-principles section-wrap">
        <div className="process-container">
          <div className="process-principles-heading">
            <span className="process-eyebrow">{t.principles.eyebrow}</span>
            <h2>{t.principles.title}</h2>
          </div>

          <div className="process-principles-grid">
            {t.principles.items.map((item, index) => (
              <article className="process-principle" key={item.title}>
                <span className="process-principle-number">
                  0{index + 1}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="process-cta section-wrap">
        <div className="process-container">
          <div className="process-cta-card">
            <div className="process-cta-content">
              <span className="process-eyebrow">{t.cta.eyebrow}</span>
              <h2>{t.cta.title}</h2>
              <p>{t.cta.description}</p>

              <div className="process-cta-actions">
                <Link
                  href={`/${locale}/contact`}
                  className="process-cta-primary"
                >
                  {t.cta.button}
                  <Arrow size={17} />
                </Link>

                <Link
                  href={`/${locale}/services`}
                  className="process-cta-secondary"
                >
                  {t.cta.secondary}
                </Link>
              </div>
            </div>

            <div className="process-cta-decoration" aria-hidden="true">
              <div className="process-cta-orbit" />
              <div className="process-cta-orbit inner" />
              <div className="process-cta-center">N.</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
