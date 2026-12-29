
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Layers3,
  Code2,
  Orbit,
  Search,
  PenTool,
  Rocket,
  Sparkles,
  Workflow,
} from "lucide-react";
import type { Locale } from "@/types";

type ServiceSlug =
  | "digital-experience-design"
  | "web-product-development"
  | "custom-software-solutions";

const services = {
  "digital-experience-design": {
    fa: {
      eyebrow: "NORYTHIA / طراحی تجربه دیجیتال",
      title: "تجربه‌ای که",
      accent: "با دقت طراحی می‌شود.",
      description:
        "طراحی تجربه‌های دیجیتال فراتر از ظاهر است. ما ساختار، رفتار و رابط محصول را با تمرکز بر نیاز کاربران و اهداف کسب‌وکار شکل می‌دهیم.",
      overviewTitle: "طراحی با شناخت آغاز می‌شود.",
      overview:
        "پیش از طراحی هر صفحه، باید بدانیم کاربران چه کسانی هستند، چه انتظاری دارند و چگونه با محصول تعامل می‌کنند. این شناخت، پایه تصمیم‌های طراحی ماست.",
      challengeLabel: "مسئله‌ای که حل می‌کنیم",
      challengeTitle: "پیچیدگی را به تجربه‌ای روشن تبدیل می‌کنیم.",
      challenge:
        "رابط‌های نامنسجم، مسیرهای مبهم و تجربه کاربری دشوار می‌توانند ارتباط کاربران با یک محصول را مختل کنند. هدف ما ایجاد تجربه‌ای قابل فهم، منسجم و هدفمند است.",
      deliverablesTitle: "خروجی‌های طراحی",
      deliverables: [
        "شناخت نیازها و رفتار کاربران",
        "معماری اطلاعات و ساختار صفحات",
        "طراحی مسیرهای کاربری",
        "طراحی رابط کاربری UI",
        "سیستم طراحی و اجزای بصری",
        "نمونه اولیه برای بررسی تجربه",
      ],
      processTitle: "از شناخت تا طراحی نهایی",
      steps: [
        ["01", "تحقیق و شناخت", "بررسی نیازها، مخاطبان و اهداف محصول."],
        ["02", "ساختاردهی", "تعیین معماری اطلاعات و مسیرهای کاربری."],
        ["03", "طراحی بصری", "ساخت رابط کاربری و سیستم طراحی."],
        ["04", "بازبینی", "ارزیابی طرح و اصلاح جزئیات تجربه."],
      ],
      benefitsTitle: "اصول طراحی ما",
      benefits: [
        "سادگی در کنار هویت بصری متمایز",
        "توجه به دسترس‌پذیری و خوانایی",
        "هماهنگی میان تمام صفحات و اجزا",
        "طراحی متناسب با نیاز واقعی محصول",
      ],
      faqTitle: "سؤالات متداول",
      faqs: [
        [
          "آیا فقط طراحی UI انجام می‌دهید؟",
          "بله. امکان همکاری مستقل در طراحی رابط کاربری یا طراحی کامل تجربه و رابط کاربری وجود دارد.",
        ],
        [
          "آیا طراحی در Figma انجام می‌شود؟",
          "بسته به نیاز پروژه، طراحی و نمونه‌سازی رابط می‌تواند در ابزارهایی مانند Figma انجام شود.",
        ],
        [
          "آیا پس از طراحی امکان توسعه هم وجود دارد؟",
          "بله. در صورت نیاز می‌توانیم مرحله توسعه و پیاده‌سازی محصول را نیز انجام دهیم.",
        ],
      ],
      ctaTitle: "بیایید تجربه بهتری طراحی کنیم.",
      ctaDescription:
        "اگر برای محصول خود به تجربه‌ای منسجم و کاربردی نیاز دارید، گفت‌وگو را آغاز کنیم.",
      ctaButton: "درخواست همکاری",
      back: "بازگشت به خدمات",
      related: "سایر خدمات",
      icon: "design",
      index: "N° / 001",
    },
    en: {
      eyebrow: "NORYTHIA / DIGITAL EXPERIENCE DESIGN",
      title: "Experiences",
      accent: "designed with intention.",
      description:
        "Digital experience design goes beyond appearance. We shape the structure, behavior, and interface of products around user needs and business goals.",
      overviewTitle: "Good design begins with understanding.",
      overview:
        "Before designing a screen, we need to understand who the users are, what they expect, and how they interact with a product. That understanding guides every design decision.",
      challengeLabel: "The challenge",
      challengeTitle: "Turning complexity into clarity.",
      challenge:
        "Inconsistent interfaces, unclear journeys, and difficult interactions can interrupt the relationship between people and digital products. We aim to create experiences that feel clear, consistent, and purposeful.",
      deliverablesTitle: "Design deliverables",
      deliverables: [
        "User needs and behavior discovery",
        "Information architecture",
        "User journey definition",
        "User interface design",
        "Visual design systems",
        "Interactive prototypes",
      ],
      processTitle: "From discovery to final design",
      steps: [
        ["01", "Discovery", "Understanding users, needs, and product goals."],
        ["02", "Structure", "Defining information architecture and user journeys."],
        ["03", "Visual design", "Creating interfaces and design systems."],
        ["04", "Review", "Evaluating the design and refining the experience."],
      ],
      benefitsTitle: "Our design principles",
      benefits: [
        "Simplicity with a distinctive visual identity",
        "Attention to accessibility and readability",
        "Consistency across screens and components",
        "Design aligned with real product needs",
      ],
      faqTitle: "Frequently asked questions",
      faqs: [
        [
          "Can I request UI design only?",
          "Yes. You can request standalone interface design or a complete UX and UI design process.",
        ],
        [
          "Do you use Figma?",
          "Depending on project needs, interface design and prototyping can be created with tools such as Figma.",
        ],
        [
          "Can you develop the product after design?",
          "Yes. We can also handle the development and implementation phase when needed.",
        ],
      ],
      ctaTitle: "Let's design a better experience.",
      ctaDescription:
        "If your product needs a more coherent and useful experience, let's start a conversation.",
      ctaButton: "Start a project",
      back: "Back to services",
      related: "Explore other services",
      icon: "design",
      index: "N° / 001",
    },
  },

  "web-product-development": {
    fa: {
      eyebrow: "NORYTHIA / توسعه وب‌سایت و محصول",
      title: "ایده‌ها را",
      accent: "به محصول تبدیل می‌کنیم.",
      description:
        "از وب‌سایت‌های شرکتی تا محصولات تحت وب؛ راهکارهایی توسعه می‌دهیم که سریع، واکنش‌گرا، قابل توسعه و متناسب با نیاز پروژه باشند.",
      overviewTitle: "توسعه اصولی، پایه یک محصول قابل اعتماد است.",
      overview:
        "یک وب‌سایت خوب فقط ظاهر مناسبی ندارد. ساختار فنی، سرعت، سازگاری با دستگاه‌های مختلف و قابلیت توسعه، بخش مهمی از کیفیت محصول هستند.",
      challengeLabel: "مسئله‌ای که حل می‌کنیم",
      challengeTitle: "تبدیل طرح و ایده به تجربه‌ای واقعی.",
      challenge:
        "فاصله میان یک طرح زیبا و یک محصول قابل استفاده، با پیاده‌سازی دقیق و تصمیم‌های فنی درست پر می‌شود. ما بر کیفیت کد و تجربه نهایی تمرکز می‌کنیم.",
      deliverablesTitle: "خروجی‌های توسعه",
      deliverables: [
        "وب‌سایت‌های شرکتی و معرفی برند",
        "فروشگاه‌های اینترنتی",
        "پیاده‌سازی رابط کاربری",
        "صفحات واکنش‌گرا برای موبایل و دسکتاپ",
        "بهینه‌سازی عملکرد و سرعت",
        "ساختار فنی قابل نگهداری و توسعه",
      ],
      processTitle: "از طرح تا محصول قابل استفاده",
      steps: [
        ["01", "برنامه‌ریزی", "تعیین نیازها، ساختار و محدوده فنی پروژه."],
        ["02", "پیاده‌سازی", "توسعه رابط و قابلیت‌های موردنیاز."],
        ["03", "آزمایش", "بررسی سازگاری، عملکرد و کیفیت صفحات."],
        ["04", "تحویل", "آماده‌سازی نسخه نهایی برای انتشار."],
      ],
      benefitsTitle: "استانداردهای توسعه",
      benefits: [
        "ساختار کدنویسی منظم و قابل نگهداری",
        "طراحی واکنش‌گرا در اندازه‌های مختلف",
        "توجه به سرعت و عملکرد",
        "رعایت اصول پایه SEO و دسترس‌پذیری",
      ],
      faqTitle: "سؤالات متداول",
      faqs: [
        [
          "آیا وب‌سایت از ابتدا طراحی و توسعه می‌شود؟",
          "بله. امکان طراحی و توسعه کامل وب‌سایت متناسب با نیاز پروژه وجود دارد.",
        ],
        [
          "آیا فروشگاه اینترنتی هم توسعه می‌دهید؟",
          "بله. ساختار فروشگاه و تجربه خرید می‌تواند متناسب با نوع کسب‌وکار طراحی و پیاده‌سازی شود.",
        ],
        [
          "آیا وب‌سایت در موبایل هم درست نمایش داده می‌شود؟",
          "بله. واکنش‌گرایی و سازگاری با اندازه‌های مختلف صفحه‌نمایش بخشی از فرآیند توسعه است.",
        ],
      ],
      ctaTitle: "آماده ساخت محصول بعدی هستید؟",
      ctaDescription:
        "درباره ایده، نیازها و امکانات مورد انتظار پروژه خود با ما صحبت کنید.",
      ctaButton: "شروع یک پروژه",
      back: "بازگشت به خدمات",
      related: "سایر خدمات",
      icon: "development",
      index: "N° / 002",
    },
    en: {
      eyebrow: "NORYTHIA / WEB & PRODUCT DEVELOPMENT",
      title: "Turning ideas",
      accent: "into digital products.",
      description:
        "From corporate websites to web-based products, we build solutions that are responsive, maintainable, performant, and aligned with project needs.",
      overviewTitle: "Thoughtful engineering builds reliable products.",
      overview:
        "A good website is more than its appearance. Technical structure, speed, cross-device compatibility, and maintainability are essential parts of product quality.",
      challengeLabel: "The challenge",
      challengeTitle: "Turning concepts into working experiences.",
      challenge:
        "The distance between a visual design and a usable product is bridged by careful implementation and sound technical decisions. We focus on code quality and the final experience.",
      deliverablesTitle: "Development deliverables",
      deliverables: [
        "Corporate and brand websites",
        "E-commerce websites",
        "Frontend implementation",
        "Responsive mobile and desktop layouts",
        "Performance optimization",
        "Maintainable technical foundations",
      ],
      processTitle: "From design to a working product",
      steps: [
        ["01", "Planning", "Defining requirements, structure, and technical scope."],
        ["02", "Implementation", "Building the interface and required functionality."],
        ["03", "Testing", "Reviewing compatibility, performance, and quality."],
        ["04", "Delivery", "Preparing the final version for launch."],
      ],
      benefitsTitle: "Our development standards",
      benefits: [
        "Clean and maintainable code structure",
        "Responsive layouts across screen sizes",
        "Attention to speed and performance",
        "Core SEO and accessibility practices",
      ],
      faqTitle: "Frequently asked questions",
      faqs: [
        [
          "Can you design and develop a website from scratch?",
          "Yes. We can handle the complete website design and development based on project requirements.",
        ],
        [
          "Do you build e-commerce websites?",
          "Yes. Store structure and shopping experience can be designed and implemented around the business model.",
        ],
        [
          "Will the website work on mobile devices?",
          "Yes. Responsive behavior across screen sizes is part of our development process.",
        ],
      ],
      ctaTitle: "Ready to build your next product?",
      ctaDescription:
        "Let's discuss your idea, requirements, and the functionality your project needs.",
      ctaButton: "Start a project",
      back: "Back to services",
      related: "Explore other services",
      icon: "development",
      index: "N° / 002",
    },
  },

  "custom-software-solutions": {
    fa: {
      eyebrow: "NORYTHIA / راهکارهای نرم‌افزاری",
      title: "راهکارهایی",
      accent: "متناسب با نیاز شما.",
      description:
        "برای نیازهای خاص کسب‌وکار، راهکارهای نرم‌افزاری و محصولات تحت وب طراحی می‌کنیم تا فرآیندهای پیچیده، ساده‌تر و قابل مدیریت‌تر شوند.",
      overviewTitle: "هر مسئله، راهکار مناسب خودش را می‌خواهد.",
      overview:
        "گاهی ابزارهای آماده پاسخ‌گوی نیاز یک کسب‌وکار نیستند. در چنین شرایطی، راهکار اختصاصی می‌تواند جریان‌های کاری را منظم‌تر و تجربه استفاده را ساده‌تر کند.",
      challengeLabel: "مسئله‌ای که حل می‌کنیم",
      challengeTitle: "فرآیندهای پراکنده را به یک تجربه منسجم تبدیل می‌کنیم.",
      challenge:
        "اطلاعات پراکنده، کارهای تکراری و ابزارهای نامرتبط می‌توانند مدیریت فعالیت‌ها را دشوار کنند. راهکار مناسب باید با مسئله واقعی و ساختار کاری هماهنگ باشد.",
      deliverablesTitle: "خروجی‌های نرم‌افزاری",
      deliverables: [
        "داشبوردهای مدیریتی و تحلیلی",
        "اپلیکیشن‌های تحت وب",
        "سامانه‌های داخلی کسب‌وکار",
        "رابط‌های مدیریت داده",
        "جریان‌های کاری اختصاصی",
        "ساختاردهی و نمایش اطلاعات",
      ],
      processTitle: "از مسئله تا راهکار اختصاصی",
      steps: [
        ["01", "تحلیل نیاز", "شناخت مسئله و فرآیندهای موجود."],
        ["02", "طراحی راهکار", "تعیین ساختار، قابلیت‌ها و جریان‌های کاری."],
        ["03", "توسعه", "پیاده‌سازی بخش‌های اصلی راهکار."],
        ["04", "ارزیابی", "بررسی عملکرد و اصلاح جزئیات."],
      ],
      benefitsTitle: "ویژگی‌های راهکار مناسب",
      benefits: [
        "هماهنگی با فرآیند واقعی کسب‌وکار",
        "ساختار قابل توسعه و نگهداری",
        "تجربه کاربری ساده و روشن",
        "توجه به امنیت و مدیریت داده‌ها",
      ],
      faqTitle: "سؤالات متداول",
      faqs: [
        [
          "آیا راهکارها کاملاً اختصاصی هستند؟",
          "ساختار و قابلیت‌ها بر اساس نیاز و محدوده هر پروژه تعریف می‌شوند.",
        ],
        [
          "آیا امکان ساخت داشبورد مدیریتی وجود دارد؟",
          "بله. داشبوردهای مدیریتی و تحلیلی می‌توانند متناسب با داده‌ها و نیازهای کسب‌وکار طراحی شوند.",
        ],
        [
          "آیا امکان توسعه در آینده وجود دارد؟",
          "بله. از ابتدا به ساختار قابل نگهداری و توسعه‌پذیری توجه می‌کنیم.",
        ],
      ],
      ctaTitle: "برای مسئله خود راهکار می‌خواهید؟",
      ctaDescription:
        "درباره فرآیندها و نیازهای کسب‌وکار خود صحبت کنیم تا مسیر مناسبی تعریف شود.",
      ctaButton: "درخواست مشاوره",
      back: "بازگشت به خدمات",
      related: "سایر خدمات",
      icon: "software",
      index: "N° / 003",
    },
    en: {
      eyebrow: "NORYTHIA / CUSTOM SOFTWARE SOLUTIONS",
      title: "Purpose-built",
      accent: "solutions for your needs.",
      description:
        "We shape software solutions and web products around specific business needs, helping make complex workflows clearer and easier to manage.",
      overviewTitle: "Every challenge deserves the right solution.",
      overview:
        "Off-the-shelf tools do not always address the needs of every business. A tailored solution can bring structure to workflows and make everyday operations easier to manage.",
      challengeLabel: "The challenge",
      challengeTitle: "Bringing scattered workflows into one experience.",
      challenge:
        "Scattered information, repetitive tasks, and disconnected tools can make operations difficult. The right solution should reflect the actual problem and working structure.",
      deliverablesTitle: "Software deliverables",
      deliverables: [
        "Management and analytics dashboards",
        "Web applications",
        "Internal business systems",
        "Data management interfaces",
        "Custom workflow tools",
        "Structured information views",
      ],
      processTitle: "From challenge to tailored solution",
      steps: [
        ["01", "Discovery", "Understanding the problem and existing workflows."],
        ["02", "Solution design", "Defining structure, features, and workflows."],
        ["03", "Development", "Building the core parts of the solution."],
        ["04", "Evaluation", "Reviewing performance and refining details."],
      ],
      benefitsTitle: "What makes a good solution",
      benefits: [
        "Aligned with real business workflows",
        "Maintainable and scalable foundations",
        "Clear and usable interfaces",
        "Attention to security and data management",
      ],
      faqTitle: "Frequently asked questions",
      faqs: [
        [
          "Are the solutions fully customized?",
          "Structure and functionality are defined around each project's needs and scope.",
        ],
        [
          "Can you build management dashboards?",
          "Yes. Management and analytics dashboards can be designed around business data and requirements.",
        ],
        [
          "Can the solution grow over time?",
          "Yes. We consider maintainability and future development from the beginning.",
        ],
      ],
      ctaTitle: "Looking for a solution to a real challenge?",
      ctaDescription:
        "Let's discuss your workflows and business needs to define a suitable direction.",
      ctaButton: "Discuss your project",
      back: "Back to services",
      related: "Explore other services",
      icon: "software",
      index: "N° / 003",
    },
  },
} as const;

const serviceSlugs = [
  "digital-experience-design",
  "web-product-development",
  "custom-software-solutions",
] as const;

const iconMap = {
  design: Layers3,
  development: Code2,
  software: Orbit,
} as const;

const relatedLabels = {
  fa: {
    "digital-experience-design": "طراحی تجربه دیجیتال",
    "web-product-development": "توسعه وب‌سایت و محصول",
    "custom-software-solutions": "راهکارهای نرم‌افزاری",
  },
  en: {
    "digital-experience-design": "Digital Experience Design",
    "web-product-development": "Web & Product Development",
    "custom-software-solutions": "Custom Software Solutions",
  },
} as const;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!serviceSlugs.includes(slug as ServiceSlug)) {
    return {};
  }

  const service = services[slug as ServiceSlug][locale];

  return {
    title: `${service.title} ${service.accent}`,
    description: service.description,
    alternates: {
      canonical: `/${locale}/services/${slug}`,
      languages: {
        fa: `/fa/services/${slug}`,
        en: `/en/services/${slug}`,
      },
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!serviceSlugs.includes(slug as ServiceSlug)) {
    notFound();
  }

  const currentSlug = slug as ServiceSlug;
  const t = services[currentSlug][locale];
  const Icon = iconMap[t.icon];
  const isFa = locale === "fa";
  const BackIcon = isFa ? ArrowRight : ArrowLeft;

  return (
    <main className="service-detail-page section-wrap">
      <section className="service-detail-hero">
        <div className="service-detail-hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            {t.eyebrow}
          </div>

          <h1>
            {t.title}
            <span>{t.accent}</span>
          </h1>

          <p>{t.description}</p>

          <div className="service-detail-actions">
            <Link
              className="button button-primary"
              href={`/${locale}/contact`}
            >
              {t.ctaButton}
              <ArrowUpRight size={17} />
            </Link>

            <Link
              className="button button-quiet"
              href={`/${locale}/services`}
            >
              <BackIcon size={16} />
              {t.back}
            </Link>
          </div>
        </div>

        <div className="service-detail-art" aria-hidden="true">
          <div className="service-detail-orbit orbit-one" />
          <div className="service-detail-orbit orbit-two" />
          <div className="service-detail-orbit orbit-three" />

          <div className="service-detail-core">
            <Icon size={38} strokeWidth={1.3} />
          </div>

          <div className="service-detail-art-caption">
            <Sparkles size={15} />
            <span>NORYTHIA®</span>
          </div>

          <span className="service-detail-art-index">{t.index}</span>
        </div>

        <a
          className="service-detail-scroll"
          href="#service-deliverables"
        >
          <span>{t.deliverablesTitle}</span>
          <ArrowUpRight size={15} />
        </a>
      </section>

      <section className="service-detail-overview">
        <div className="service-detail-section-label">
          <span>01</span>
          <span>{isFa ? "نگاه ما" : "OUR PERSPECTIVE"}</span>
        </div>

        <div className="service-detail-overview-content">
          <h2>{t.overviewTitle}</h2>
          <p>{t.overview}</p>
        </div>

        <div
          className="service-detail-overview-mark"
          aria-hidden="true"
        >
          <Workflow size={34} />
        </div>
      </section>

      <section className="service-detail-challenge">
        <div className="service-detail-section-label">
          <span>02</span>
          <span>{t.challengeLabel}</span>
        </div>

        <div className="service-detail-challenge-content">
          <h2>{t.challengeTitle}</h2>
          <p>{t.challenge}</p>
        </div>
      </section>

      <section
        className="service-detail-deliverables"
        id="service-deliverables"
      >
        <div className="service-detail-section-heading">
          <div className="service-detail-section-label">
            <span>03</span>
            <span>{isFa ? "دامنه خدمات" : "SCOPE OF WORK"}</span>
          </div>

          <div>
            <h2>{t.deliverablesTitle}</h2>
          </div>
        </div>

        <div className="service-detail-deliverable-grid">
          {t.deliverables.map((item, index) => (
            <article
              className="service-detail-deliverable"
              key={item}
            >
              <span>0{index + 1}</span>
              <p>{item}</p>
              <Check size={17} />
            </article>
          ))}
        </div>
      </section>

      <section className="service-detail-process">
        <div className="service-detail-section-heading">
          <div className="service-detail-section-label">
            <span>04</span>
            <span>{isFa ? "مراحل اجرا" : "HOW WE WORK"}</span>
          </div>

          <div>
            <h2>{t.processTitle}</h2>
          </div>
        </div>

        <div className="service-detail-steps">
          {t.steps.map(([number, title, description], index) => (
            <article
              className="service-detail-step"
              key={number}
            >
              <div className="service-detail-step-top">
                <span>{number}</span>
                {index === 0 && <Search size={20} />}
                {index === 1 && <PenTool size={20} />}
                {index === 2 && <Code2 size={20} />}
                {index === 3 && <Rocket size={20} />}
              </div>

              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="service-detail-benefits">
        <div className="service-detail-section-label">
          <span>05</span>
          <span>{isFa ? "تعهد ما" : "OUR COMMITMENT"}</span>
        </div>

        <div className="service-detail-benefits-content">
          <h2>{t.benefitsTitle}</h2>

          <div className="service-detail-benefits-list">
            {t.benefits.map((benefit, index) => (
              <div
                className="service-detail-benefit"
                key={benefit}
              >
                <span>0{index + 1}</span>
                <p>{benefit}</p>
                <Check size={17} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="service-detail-faq">
        <div className="service-detail-section-heading">
          <div className="service-detail-section-label">
            <span>06</span>
            <span>FAQ</span>
          </div>

          <div>
            <h2>{t.faqTitle}</h2>
          </div>
        </div>

        <div className="service-detail-faq-list">
          {t.faqs.map(([question, answer], index) => (
            <details
              className="service-detail-faq-item"
              key={question}
            >
              <summary>
                <span>0{index + 1}</span>
                <span>{question}</span>
                <span className="service-detail-faq-plus">+</span>
              </summary>

              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="service-detail-cta">
        <div
          className="service-detail-cta-glow"
          aria-hidden="true"
        />

        <div className="service-detail-cta-top">
          <span>NORYTHIA®</span>
          <span>{t.index}</span>
        </div>

        <div className="service-detail-cta-content">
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

        <div className="service-detail-related">
          <span>{t.related}</span>

          <div>
            {serviceSlugs
              .filter(
                (serviceSlug) => serviceSlug !== currentSlug
              )
              .map((serviceSlug) => (
                <Link
                  key={serviceSlug}
                  href={`/${locale}/services/${serviceSlug}`}
                >
                  {relatedLabels[locale][serviceSlug]}
                  <ArrowUpRight size={14} />
                </Link>
              ))}
          </div>
        </div>
      </section>
    </main>
  );
}
