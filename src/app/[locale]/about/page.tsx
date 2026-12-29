
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpLeft,
  ArrowUpRight,
  Aperture,
  Compass,
  Layers3,
  Lightbulb,
  MoveUpRight,
  Target,
  Workflow,
} from "lucide-react";
import type { Locale } from "@/types";

const content = {
  fa: {
    hero: {
      eyebrow: "NORYTHIA / درباره ما",
      title: "ما فقط وب‌سایت نمی‌سازیم؛",
      accent: "به آینده شکل می‌دهیم.",
      description:
        "NORYTHIA یک استودیوی مستقل طراحی و توسعه محصولات دیجیتال است؛ جایی که ایده‌ها با تفکر استراتژیک، طراحی هدفمند و فناوری به تجربه‌هایی معنادار تبدیل می‌شوند.",
      explore: "با فلسفه ما آشنا شوید",
      contact: "شروع یک گفتگو",
    },
    philosophy: {
      eyebrow: "OUR PHILOSOPHY / فلسفه ما",
      title: "فناوری به‌تنهایی کافی نیست.",
      description:
        "یک محصول دیجیتال موفق فقط مجموعه‌ای از کدها و المان‌های بصری نیست. ارزش واقعی زمانی شکل می‌گیرد که طراحی، عملکرد و هدف در کنار یکدیگر قرار بگیرند.",
      highlight:
        "ما به ساخت تجربه‌هایی باور داریم که هم زیبا هستند، هم کاربردی و هم برای آینده آماده‌اند.",
      sideTitle: "فراتر از ظاهر.",
      sideDescription:
        "هر تصمیم طراحی باید دلیلی داشته باشد؛ از کوچک‌ترین جزئیات رابط کاربری تا ساختار کلی یک محصول.",
    },
    vision: {
      eyebrow: "OUR VISION / چشم‌انداز ما",
      title: "نگاهی رو به فردا.",
      description:
        "دنیای دیجیتال دائماً در حال تغییر است. نگاه ما این است که محصولات دیجیتال باید فراتر از نیازهای امروز فکر کنند و با تغییرات آینده نیز همراه شوند.",
      cards: [
        {
          number: "01",
          title: "تفکر آینده‌نگر",
          description:
            "طراحی و توسعه با در نظر گرفتن مقیاس‌پذیری، انعطاف‌پذیری و مسیر رشد محصول.",
        },
        {
          number: "02",
          title: "تجربه معنادار",
          description:
            "ساخت تجربه‌هایی ساده، قابل فهم و متمرکز بر نیاز واقعی کاربران.",
        },
        {
          number: "03",
          title: "توسعه هوشمند",
          description:
            "انتخاب راهکارهای فنی متناسب با مسئله، نه صرفاً استفاده از فناوری‌های جدید.",
        },
      ],
    },
    values: {
      eyebrow: "WHAT GUIDES US / اصول ما",
      title: "چهار اصل، یک مسیر.",
      description:
        "این اصول، چارچوب تصمیم‌گیری ما در طراحی و توسعه هر تجربه دیجیتال هستند.",
      items: [
        {
          icon: "clarity",
          title: "شفافیت",
          description:
            "سادگی در ارتباط، وضوح در تصمیم‌ها و دوری از پیچیدگی‌های غیرضروری.",
        },
        {
          icon: "purpose",
          title: "هدفمندی",
          description:
            "هر بخش از محصول باید نقش مشخصی داشته باشد و به هدف نهایی کمک کند.",
        },
        {
          icon: "craft",
          title: "کیفیت در اجرا",
          description:
            "توجه به جزئیات، ساختار منظم و تجربه‌ای یکپارچه در تمام بخش‌ها.",
        },
        {
          icon: "evolution",
          title: "تکامل مداوم",
          description:
            "یادگیری، بازبینی و بهبود مستمر برای ساخت راهکارهای بهتر.",
        },
      ],
    },
    approach: {
      eyebrow: "OUR APPROACH / رویکرد ما",
      title: "از ایده تا تجربه.",
      description:
        "ما مسیر ساخت یک محصول دیجیتال را به مراحل مشخص تقسیم می‌کنیم تا هر تصمیم، پایه‌ای برای مرحله بعد باشد.",
      steps: [
        {
          number: "01",
          title: "شناخت",
          description: "درک مسئله، نیازها و هدف اصلی پروژه.",
        },
        {
          number: "02",
          title: "طراحی",
          description: "تبدیل ایده‌ها به ساختاری روشن و تجربه‌ای قابل استفاده.",
        },
        {
          number: "03",
          title: "توسعه",
          description: "پیاده‌سازی دقیق با تمرکز بر عملکرد و کیفیت فنی.",
        },
        {
          number: "04",
          title: "بهبود",
          description: "بررسی جزئیات و آماده‌سازی محصول برای گام بعدی.",
        },
      ],
    },
    closing: {
      eyebrow: "THE NEXT STEP / قدم بعدی",
      title: "ایده‌ای برای ساختن دارید؟",
      description:
        "بیایید درباره آنچه می‌تواند به یک تجربه دیجیتال ارزشمند تبدیل شود، گفتگو کنیم.",
      contact: "با ما در ارتباط باشید",
      services: "مشاهده خدمات",
    },
  },
  en: {
    hero: {
      eyebrow: "NORYTHIA / ABOUT US",
      title: "We don't just build websites;",
      accent: "we shape what's next.",
      description:
        "NORYTHIA is an independent digital design and development studio where ideas become meaningful experiences through strategic thinking, purposeful design, and technology.",
      explore: "Explore our philosophy",
      contact: "Start a conversation",
    },
    philosophy: {
      eyebrow: "OUR PHILOSOPHY",
      title: "Technology alone is not enough.",
      description:
        "A successful digital product is more than a collection of code and visual elements. Real value emerges when design, functionality, and purpose work together.",
      highlight:
        "We believe in building experiences that are beautiful, functional, and ready for what comes next.",
      sideTitle: "Beyond appearance.",
      sideDescription:
        "Every design decision should have a reason, from the smallest interface detail to the overall structure of a product.",
    },
    vision: {
      eyebrow: "OUR VISION",
      title: "A perspective beyond today.",
      description:
        "The digital world never stands still. We believe digital products should look beyond today's needs and remain adaptable to tomorrow's possibilities.",
      cards: [
        {
          number: "01",
          title: "Future-minded",
          description:
            "Designing and developing with scalability, flexibility, and long-term growth in mind.",
        },
        {
          number: "02",
          title: "Meaningful experiences",
          description:
            "Creating simple, intuitive experiences centered around real user needs.",
        },
        {
          number: "03",
          title: "Thoughtful development",
          description:
            "Choosing technical solutions that fit the problem, not simply chasing new technology.",
        },
      ],
    },
    values: {
      eyebrow: "WHAT GUIDES US",
      title: "Four principles. One direction.",
      description:
        "These principles shape how we approach decisions throughout the design and development process.",
      items: [
        {
          icon: "clarity",
          title: "Clarity",
          description:
            "Clear communication, thoughtful decisions, and no unnecessary complexity.",
        },
        {
          icon: "purpose",
          title: "Purpose",
          description:
            "Every part of a product should serve a clear role and contribute to its goals.",
        },
        {
          icon: "craft",
          title: "Craft",
          description:
            "Attention to detail, clean structure, and a consistent experience across every touchpoint.",
        },
        {
          icon: "evolution",
          title: "Evolution",
          description:
            "Continuous learning, reviewing, and refining to create better solutions.",
        },
      ],
    },
    approach: {
      eyebrow: "OUR APPROACH",
      title: "From idea to experience.",
      description:
        "We break the process of building a digital product into clear stages, allowing every decision to inform the next.",
      steps: [
        {
          number: "01",
          title: "Discover",
          description: "Understanding the problem, needs, and core project goals.",
        },
        {
          number: "02",
          title: "Design",
          description: "Turning ideas into a clear structure and usable experience.",
        },
        {
          number: "03",
          title: "Develop",
          description: "Building with precision and a focus on technical quality.",
        },
        {
          number: "04",
          title: "Refine",
          description: "Reviewing the details and preparing the product for its next step.",
        },
      ],
    },
    closing: {
      eyebrow: "THE NEXT STEP",
      title: "Have an idea worth building?",
      description:
        "Let's talk about what it could become as a meaningful digital experience.",
      contact: "Get in touch",
      services: "Explore our services",
    },
  },
} as const;

const valueIcons = [Target, Lightbulb, Layers3, Compass];

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = content[locale];
  const isFa = locale === "fa";
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

  return (
    <div className={`about-page ${isFa ? "about-fa" : "about-en"}`}>
      <section className="about-hero">
        <div className="about-hero-grid" aria-hidden="true" />
        <div className="about-hero-glow" aria-hidden="true" />

        <div className="about-container about-hero-inner">
          <div className="about-hero-copy">
            <span className="about-eyebrow">
              <span className="about-eyebrow-dot" />
              {t.hero.eyebrow}
            </span>

            <h1>
              {t.hero.title}
              <span>{t.hero.accent}</span>
            </h1>

            <p>{t.hero.description}</p>

            <div className="about-hero-actions">
              <a href="#about-philosophy" className="about-primary-link">
                {t.hero.explore}
                <Arrow size={17} />
              </a>

              <Link href={`/${locale}/contact`} className="about-text-link">
                {t.hero.contact}
              </Link>
            </div>
          </div>

          <div className="about-visual" aria-hidden="true">
            <div className="about-visual-orbit orbit-one" />
            <div className="about-visual-orbit orbit-two" />
            <div className="about-visual-orbit orbit-three" />

            <div className="about-visual-center">
              <Aperture size={76} strokeWidth={0.8} />
              <span>N</span>
            </div>

            <div className="about-visual-label visual-label-top">
              <span>01</span>
              <span>THINK BEYOND</span>
            </div>

            <div className="about-visual-label visual-label-bottom">
              <span>02</span>
              <span>BUILD FOR TOMORROW</span>
            </div>

            <span className="about-visual-cross cross-one">+</span>
            <span className="about-visual-cross cross-two">+</span>
          </div>
        </div>

        <div className="about-hero-bottom about-container">
          <span>NORYTHIA®</span>
          <a href="#about-philosophy">
            <span>{isFa ? "پیمایش" : "SCROLL TO EXPLORE"}</span>
            <ArrowDown size={15} />
          </a>
          <span>BEYOND DIGITAL. INTO TOMORROW.</span>
        </div>
      </section>

      <section
        className="about-philosophy section-wrap"
        id="about-philosophy"
      >
        <div className="about-container philosophy-grid">
          <div className="about-section-heading">
            <span className="about-eyebrow">{t.philosophy.eyebrow}</span>
            <h2>{t.philosophy.title}</h2>
          </div>

          <div className="philosophy-content">
            <p className="philosophy-description">
              {t.philosophy.description}
            </p>

            <div className="philosophy-highlight">
              <span className="philosophy-highlight-mark">“</span>
              <p>{t.philosophy.highlight}</p>
            </div>

            <div className="philosophy-side">
              <div className="philosophy-side-icon">
                <MoveUpRight size={22} />
              </div>
              <div>
                <h3>{t.philosophy.sideTitle}</h3>
                <p>{t.philosophy.sideDescription}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-vision">
        <div className="about-container">
          <div className="about-vision-heading">
            <div>
              <span className="about-eyebrow">{t.vision.eyebrow}</span>
              <h2>{t.vision.title}</h2>
            </div>
            <p>{t.vision.description}</p>
          </div>

          <div className="about-vision-grid">
            {t.vision.cards.map((card) => (
              <article className="about-vision-card" key={card.number}>
                <span className="about-card-number">{card.number}</span>
                <div className="about-card-arrow">
                  <Arrow size={20} />
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-values section-wrap">
        <div className="about-container">
          <div className="about-values-heading">
            <span className="about-eyebrow">{t.values.eyebrow}</span>
            <h2>{t.values.title}</h2>
            <p>{t.values.description}</p>
          </div>

          <div className="about-values-grid">
            {t.values.items.map((item, index) => {
              const Icon = valueIcons[index];

              return (
                <article className="about-value-card" key={item.title}>
                  <span className="about-value-index">
                    0{index + 1}
                  </span>
                  <div className="about-value-icon">
                    <Icon size={25} strokeWidth={1.5} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="about-approach">
        <div className="about-container">
          <div className="about-approach-heading">
            <span className="about-eyebrow">{t.approach.eyebrow}</span>
            <h2>{t.approach.title}</h2>
            <p>{t.approach.description}</p>
          </div>

          <div className="about-steps">
            {t.approach.steps.map((step) => (
              <article className="about-step" key={step.number}>
                <span className="about-step-number">{step.number}</span>
                <div className="about-step-line" />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-closing section-wrap">
        <div className="about-container">
          <div className="about-closing-card">
            <div className="about-closing-decoration" aria-hidden="true">
              <Workflow size={170} strokeWidth={0.5} />
            </div>

            <div className="about-closing-content">
              <span className="about-eyebrow">{t.closing.eyebrow}</span>
              <h2>{t.closing.title}</h2>
              <p>{t.closing.description}</p>

              <div className="about-closing-actions">
                <Link
                  href={`/${locale}/contact`}
                  className="about-primary-link"
                >
                  {t.closing.contact}
                  <Arrow size={17} />
                </Link>

                <Link
                  href={`/${locale}/services`}
                  className="about-closing-secondary"
                >
                  {t.closing.services}
                </Link>
              </div>
            </div>

            <span className="about-closing-brand">NORYTHIA®</span>
          </div>
        </div>
      </section>
    </div>
  );
}
