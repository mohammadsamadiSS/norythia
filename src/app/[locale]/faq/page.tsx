
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import type { Locale } from "@/types";
import { FAQAccordion } from "@/components/faq/FAQAccordion";

type FAQQuestion = {
  q: string;
  a: string;
};

type FAQCategory = {
  title: string;
  questions: FAQQuestion[];
};

type FAQContent = {
  eyebrow: string;
  title: string;
  description: string;
  introTitle: string;
  introDescription: string;
  categories: FAQCategory[];
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
  backHome: string;
};

const content: Record<Locale, FAQContent> = {
  fa: {
    eyebrow: "پاسخ به پرسش‌های شما",
    title: "سؤالات متداول",
    description:
      "پاسخ پرسش‌هایی که ممکن است پیش از شروع یک همکاری در ذهن داشته باشید.",
    introTitle: "شفافیت، از اولین قدم",
    introDescription:
      "ما معتقدیم یک همکاری خوب با درک روشن از مسیر، انتظارات و جزئیات آغاز می‌شود. در این بخش پاسخ پرسش‌های رایج درباره خدمات و فرآیند همکاری را پیدا می‌کنید.",
    categories: [
      {
        title: "همکاری و شروع پروژه",
        questions: [
          {
            q: "چطور می‌توانیم همکاری را شروع کنیم؟",
            a: "کافی است از طریق صفحه تماس با ما اطلاعات اولیه پروژه و نیازهای خود را ارسال کنید. پس از بررسی، درباره جزئیات و مراحل بعدی با شما هماهنگ خواهیم کرد.",
          },
          {
            q: "برای شروع پروژه چه اطلاعاتی نیاز است؟",
            a: "توضیحی درباره کسب‌وکار، هدف پروژه، مخاطبان و امکانات موردنیاز نقطه شروع مناسبی است. لازم نیست از ابتدا همه جزئیات فنی را بدانید.",
          },
          {
            q: "آیا پیش از شروع، جلسه مشاوره برگزار می‌شود؟",
            a: "بسته به نوع و محدوده پروژه، می‌توان یک گفت‌وگوی اولیه برای شناخت نیازها، بررسی امکان‌پذیری و مشخص شدن مسیر مناسب انجام داد.",
          },
          {
            q: "آیا با پروژه‌های کوچک هم همکاری می‌کنید؟",
            a: "محدوده همکاری به نیاز و ظرفیت پروژه بستگی دارد. هر درخواست ابتدا بررسی می‌شود تا تناسب آن با خدمات قابل ارائه مشخص شود.",
          },
        ],
      },
      {
        title: "خدمات و تخصص",
        questions: [
          {
            q: "چه خدماتی ارائه می‌دهید؟",
            a: "تمرکز NORYTHIA بر طراحی تجربه دیجیتال، توسعه وب‌سایت و محصولات وب و راهکارهای نرم‌افزاری سفارشی است.",
          },
          {
            q: "آیا طراحی و توسعه هر دو انجام می‌شوند؟",
            a: "بله. طراحی رابط و تجربه کاربری و توسعه فنی می‌توانند در قالب یک مسیر یکپارچه و متناسب با نیاز پروژه تعریف شوند.",
          },
          {
            q: "آیا وب‌سایت‌ها برای موبایل بهینه هستند؟",
            a: "طراحی واکنش‌گرا یکی از اصول اصلی فرآیند طراحی و توسعه است تا تجربه استفاده در موبایل، تبلت و دسکتاپ مناسب باشد.",
          },
          {
            q: "آیا امکان توسعه قابلیت‌های اختصاصی وجود دارد؟",
            a: "بله. با توجه به نیاز پروژه، می‌توان قابلیت‌ها و ساختارهای اختصاصی را طراحی و پیاده‌سازی کرد.",
          },
        ],
      },
      {
        title: "زمان و هزینه",
        questions: [
          {
            q: "هزینه طراحی و توسعه چطور مشخص می‌شود؟",
            a: "هزینه بر اساس محدوده پروژه، پیچیدگی، امکانات موردنیاز و زمان تخمینی اجرا تعیین می‌شود. پس از شناخت نیازها می‌توان برآورد دقیق‌تری ارائه کرد.",
          },
          {
            q: "مدت زمان اجرای پروژه چقدر است؟",
            a: "زمان اجرا به ابعاد و پیچیدگی پروژه بستگی دارد. پس از بررسی نیازمندی‌ها، زمان‌بندی واقع‌بینانه مشخص خواهد شد.",
          },
          {
            q: "آیا امکان تغییر محدوده پروژه وجود دارد؟",
            a: "در صورت نیاز به تغییر، ابتدا تأثیر آن بر زمان‌بندی و هزینه بررسی می‌شود و سپس درباره ادامه مسیر تصمیم‌گیری خواهد شد.",
          },
          {
            q: "آیا پشتیبانی پس از تحویل ارائه می‌شود؟",
            a: "شرایط پشتیبانی و نگهداری می‌تواند متناسب با نیاز پروژه و توافق طرفین در محدوده همکاری تعریف شود.",
          },
        ],
      },
    ],
    ctaTitle: "پرسش دیگری دارید؟",
    ctaDescription:
      "اگر پاسخ موردنظرتان را پیدا نکردید، درباره پروژه خود با ما صحبت کنید.",
    ctaButton: "ارتباط با ما",
    backHome: "بازگشت به صفحه اصلی",
  },
  en: {
    eyebrow: "ANSWERS TO YOUR QUESTIONS",
    title: "Frequently Asked Questions",
    description:
      "Find answers to common questions before starting a collaboration.",
    introTitle: "Clarity from the beginning",
    introDescription:
      "We believe meaningful collaboration starts with a clear understanding of the process, expectations, and details. Explore answers to common questions about our services and workflow.",
    categories: [
      {
        title: "Working Together",
        questions: [
          {
            q: "How can we start a project?",
            a: "Simply reach out through our contact page and share your initial requirements. After reviewing your request, we can coordinate the next steps.",
          },
          {
            q: "What information should I provide?",
            a: "A brief overview of your business, project goals, audience, and required features is a great starting point. You do not need to know every technical detail.",
          },
          {
            q: "Can we have an initial consultation?",
            a: "Depending on the project scope, an initial discussion can help us understand your needs, assess feasibility, and define a suitable direction.",
          },
          {
            q: "Do you work on smaller projects?",
            a: "Every request is reviewed according to its requirements and scope to determine whether it aligns with the services we provide.",
          },
        ],
      },
      {
        title: "Services & Expertise",
        questions: [
          {
            q: "What services do you offer?",
            a: "NORYTHIA focuses on digital experience design, web and product development, and custom software solutions.",
          },
          {
            q: "Do you provide both design and development?",
            a: "Yes. Interface design, user experience, and technical development can be combined into one coherent process tailored to the project.",
          },
          {
            q: "Are websites optimized for mobile devices?",
            a: "Responsive design is a core part of our process, ensuring a suitable experience across mobile, tablet, and desktop devices.",
          },
          {
            q: "Can you build custom features?",
            a: "Yes. Custom features and structures can be designed and developed according to the specific requirements of each project.",
          },
        ],
      },
      {
        title: "Timeline & Pricing",
        questions: [
          {
            q: "How is project pricing determined?",
            a: "Pricing depends on project scope, complexity, required features, and estimated delivery time. A clearer estimate can be prepared after reviewing the requirements.",
          },
          {
            q: "How long does a project take?",
            a: "The timeline depends on the size and complexity of the project. A realistic schedule can be established after reviewing the requirements.",
          },
          {
            q: "Can the project scope change?",
            a: "If changes are needed, their impact on the timeline and budget will be reviewed before proceeding.",
          },
          {
            q: "Do you provide post-launch support?",
            a: "Support and maintenance terms can be defined according to the project's needs and the agreed scope of collaboration.",
          },
        ],
      },
    ],
    ctaTitle: "Still have questions?",
    ctaDescription:
      "If you could not find the answer you need, tell us about your project.",
    ctaButton: "Get in touch",
    backHome: "Back to homepage",
  },
};

export default async function FAQPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = content[locale];
  const isFa = locale === "fa";
  const BackArrow = isFa ? ArrowLeft : ArrowRight;

  return (
    <div className="faq-page" dir={isFa ? "rtl" : "ltr"}>
      <section className="faq-hero">
        <div className="faq-container">
          <div className="faq-hero-content">
            <div className="faq-eyebrow">
              <span className="faq-eyebrow-line" />
              <span>{t.eyebrow}</span>
            </div>

            <h1>{t.title}</h1>
            <p>{t.description}</p>

            <div className="faq-hero-bottom">
              <span>01 — 03</span>
              <span className="faq-hero-scroll">
                {isFa ? "پیدا کردن پاسخ" : "FIND YOUR ANSWER"}
                <span>↓</span>
              </span>
            </div>
          </div>

          <div className="faq-hero-art" aria-hidden="true">
            <div className="faq-art-orbit faq-art-orbit-one" />
            <div className="faq-art-orbit faq-art-orbit-two" />
            <div className="faq-art-core">
              <MessageCircle size={46} strokeWidth={1} />
            </div>
            <span className="faq-art-dot faq-art-dot-one" />
            <span className="faq-art-dot faq-art-dot-two" />
            <span className="faq-art-label">N / 01</span>
          </div>
        </div>
      </section>

      <section className="faq-intro">
        <div className="faq-container faq-intro-grid">
          <div className="faq-section-index">
            <span>01</span>
            <span className="faq-index-line" />
            <span>FAQ</span>
          </div>

          <div className="faq-intro-content">
            <h2>{t.introTitle}</h2>
            <p>{t.introDescription}</p>
          </div>

          <div className="faq-intro-symbol" aria-hidden="true">
            <Sparkles size={30} strokeWidth={1} />
          </div>
        </div>
      </section>

      <section className="faq-main">
        <div className="faq-container">
          <div className="faq-main-heading">
            <div>
              <span className="faq-small-label">
                {isFa ? "مرکز پاسخ‌گویی" : "HELP CENTER"}
              </span>
              <h2>
                {isFa ? "چطور می‌توانیم کمک کنیم؟" : "How can we help?"}
              </h2>
            </div>
            <span className="faq-main-count">12 / 03</span>
          </div>

          <FAQAccordion categories={t.categories} locale={locale} />
        </div>
      </section>

      <section className="faq-cta">
        <div className="faq-container faq-cta-inner">
          <div className="faq-cta-symbol">
            <MessageCircle size={28} strokeWidth={1.2} />
          </div>

          <div className="faq-cta-copy">
            <span className="faq-small-label">
              {isFa ? "گفت‌وگو را شروع کنیم" : "LET'S TALK"}
            </span>
            <h2>{t.ctaTitle}</h2>
            <p>{t.ctaDescription}</p>
          </div>

          <Link className="faq-cta-button" href={`/${locale}/contact`}>
            <span>{t.ctaButton}</span>
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

      <div className="faq-bottom">
        <div className="faq-container">
          <Link href={`/${locale}`} className="faq-back-link">
            <BackArrow size={16} />
            <span>{t.backHome}</span>
          </Link>
          <span>NORYTHIA® — BEYOND DIGITAL.</span>
        </div>
      </div>
    </div>
  );
}
