
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  Layers3,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import type { Locale } from "@/types";

const content = {
  fa: {
    eyebrow: "مجله NORYTHIA",
    title: "ایده‌هایی برای",
    accent: "ساختن آینده.",
    description:
      "نگاهی عمیق‌تر به طراحی، فناوری و تفکر محصول؛ جایی برای کشف ایده‌هایی که تجربه‌های دیجیتال بهتری می‌سازند.",
    featuredLabel: "نگاه ویژه",
    featuredCategory: "طراحی و تجربه کاربری",
    featuredTitle: "طراحی خوب فقط زیبا نیست؛ باید معنا داشته باشد.",
    featuredDescription:
      "چطور تصمیم‌های کوچک در طراحی تجربه کاربری می‌توانند مسیر تعامل مخاطب با یک محصول دیجیتال را تغییر دهند؟",
    featuredRead: "مطالعه مقاله",
    articlesLabel: "تازه‌ها و دیدگاه‌ها",
    articlesTitle: "از ایده تا بینش",
    articlesDescription:
      "موضوعاتی که به ما کمک می‌کنند محصولات دیجیتال را هوشمندانه‌تر طراحی و توسعه دهیم.",
    readMore: "ادامه مطلب",
    readTime: "زمان مطالعه",
    minutes: "دقیقه",
    categories: ["همه مطالب", "طراحی", "توسعه وب", "محصول دیجیتال"],
    articles: [
      {
        number: "01",
        category: "طراحی",
        title: "چرا سادگی در طراحی رابط کاربری اهمیت دارد؟",
        description:
          "سادگی به معنای حذف جزئیات نیست؛ بلکه پیدا کردن تعادل میان زیبایی، وضوح و کاربردپذیری است.",
        time: "۵",
        icon: "design",
        slug: "simplicity-in-ui-design",
      },
      {
        number: "02",
        category: "توسعه وب",
        title: "معماری مناسب؛ پایه یک وب‌سایت قابل توسعه",
        description:
          "انتخاب ساختار مناسب از ابتدا، نگهداری و گسترش پروژه را در آینده آسان‌تر می‌کند.",
        time: "۷",
        icon: "code",
        slug: "scalable-website-architecture",
      },
      {
        number: "03",
        category: "محصول دیجیتال",
        title: "از ایده خام تا یک محصول دیجیتال هدفمند",
        description:
          "پیش از شروع طراحی و توسعه، باید مسئله واقعی و ارزشی که محصول ایجاد می‌کند را شناخت.",
        time: "۶",
        icon: "product",
        slug: "from-idea-to-digital-product",
      },
    ],
    perspectivesLabel: "رویکرد ما",
    perspectivesTitle: "دانش، زمانی ارزشمند است که به تجربه تبدیل شود.",
    perspectivesDescription:
      "در NORYTHIA به ارتباط میان تفکر استراتژیک، طراحی دقیق و مهندسی نرم‌افزار باور داریم. این مجله فضایی برای به اشتراک گذاشتن همین نگاه است.",
    perspectiveItems: [
      "تفکر پیش از اجرا",
      "طراحی با هدف مشخص",
      "توسعه با نگاه بلندمدت",
    ],
    ctaEyebrow: "ادامه یک گفتگو",
    ctaTitle: "ایده‌ای در ذهن دارید؟",
    ctaDescription:
      "اگر درباره پروژه یا یک تجربه دیجیتال ایده‌ای دارید، خوشحال می‌شویم درباره آن گفتگو کنیم.",
    ctaButton: "شروع گفتگو",
    backHome: "بازگشت به صفحه اصلی",
    conceptNote: "محتوای این بخش در حال توسعه است.",
  },
  en: {
    eyebrow: "THE NORYTHIA JOURNAL",
    title: "Ideas for",
    accent: "building tomorrow.",
    description:
      "A closer look at design, technology, and product thinking — exploring ideas that shape better digital experiences.",
    featuredLabel: "FEATURED PERSPECTIVE",
    featuredCategory: "Design & User Experience",
    featuredTitle: "Good design is not just beautiful. It has a purpose.",
    featuredDescription:
      "How can small user experience decisions transform the way people interact with a digital product?",
    featuredRead: "Read the article",
    articlesLabel: "LATEST INSIGHTS",
    articlesTitle: "From ideas to insights",
    articlesDescription:
      "Perspectives that help us design and develop digital products with greater intention.",
    readMore: "Read more",
    readTime: "Reading time",
    minutes: "min",
    categories: ["All articles", "Design", "Web Development", "Digital Product"],
    articles: [
      {
        number: "01",
        category: "Design",
        title: "Why simplicity matters in interface design",
        description:
          "Simplicity is not about removing every detail. It is about balancing clarity, aesthetics, and usability.",
        time: "5",
        icon: "design",
        slug: "simplicity-in-ui-design",
      },
      {
        number: "02",
        category: "Web Development",
        title: "The right architecture for a scalable website",
        description:
          "Choosing the right structure early makes maintaining and expanding a project easier over time.",
        time: "7",
        icon: "code",
        slug: "scalable-website-architecture",
      },
      {
        number: "03",
        category: "Digital Product",
        title: "From a raw idea to a purposeful digital product",
        description:
          "Before design and development begin, it is essential to understand the real problem and the value a product creates.",
        time: "6",
        icon: "product",
        slug: "from-idea-to-digital-product",
      },
    ],
    perspectivesLabel: "OUR PERSPECTIVE",
    perspectivesTitle: "Knowledge matters when it becomes experience.",
    perspectivesDescription:
      "At NORYTHIA, we believe in the connection between strategic thinking, thoughtful design, and software engineering. This journal is a space to explore that perspective.",
    perspectiveItems: [
      "Think before building",
      "Design with purpose",
      "Develop for the long term",
    ],
    ctaEyebrow: "CONTINUE THE CONVERSATION",
    ctaTitle: "Have an idea in mind?",
    ctaDescription:
      "Have a project or a digital experience in mind? We would be glad to hear about it.",
    ctaButton: "Start a conversation",
    backHome: "Back to homepage",
    conceptNote: "This section is currently under development.",
  },
};

function ArticleVisual({ icon }: { icon: string }) {
  const Icon =
    icon === "design"
      ? Sparkles
      : icon === "code"
        ? Layers3
        : Lightbulb;

  return (
    <div className={`insight-visual insight-visual-${icon}`} aria-hidden="true">
      <div className="insight-visual-orbit insight-visual-orbit-one" />
      <div className="insight-visual-orbit insight-visual-orbit-two" />
      <div className="insight-visual-core">
        <Icon size={34} strokeWidth={1.2} />
      </div>
      <span className="insight-visual-index">N / 0{icon === "design" ? "1" : icon === "code" ? "2" : "3"}</span>
    </div>
  );
}

export default async function InsightsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = content[locale];
  const isFa = locale === "fa";

  return (
    <div className="insights-page">
      <section className="insights-hero">
        <div className="insights-hero-content">
          <div className="insights-eyebrow">
            <span />
            {t.eyebrow}
          </div>

          <h1 className="insights-hero-title">
            {t.title}
            <span>{t.accent}</span>
          </h1>

          <p className="insights-hero-description">{t.description}</p>

          <a className="insights-scroll" href="#insights-featured">
            <span>{t.featuredLabel}</span>
            <ArrowDown size={16} />
          </a>
        </div>

        <div className="insights-hero-art" aria-hidden="true">
          <div className="insights-art-orbit insights-art-orbit-one" />
          <div className="insights-art-orbit insights-art-orbit-two" />
          <div className="insights-art-core">
            <BookOpen size={54} strokeWidth={1} />
          </div>
          <span className="insights-art-caption">THINK / CREATE / EXPLORE</span>
          <span className="insights-art-index">N° 001</span>
        </div>

        <span className="insights-hero-index">01 — JOURNAL</span>
      </section>

      <section
        className="insights-featured"
        id="insights-featured"
      >
        <div className="insights-section-label">
          <span>01</span>
          {t.featuredLabel}
        </div>

        <div className="insights-featured-card">
          <div className="insights-featured-visual">
            <div className="insights-featured-visual-grid" />
            <div className="insights-featured-symbol">
              <Compass size={72} strokeWidth={0.9} />
            </div>
            <span className="insights-featured-mark">NORYTHIA / INSIGHT</span>
          </div>

          <div className="insights-featured-content">
            <span className="insights-category">
              {t.featuredCategory}
            </span>

            <h2>{t.featuredTitle}</h2>

            <p>{t.featuredDescription}</p>

            <span className="insights-concept-note">
              {t.conceptNote}
            </span>
          </div>
        </div>
      </section>

      <section className="insights-articles">
        <div className="insights-section-heading">
          <div>
            <div className="insights-section-label">
              <span>02</span>
              {t.articlesLabel}
            </div>
            <h2>{t.articlesTitle}</h2>
          </div>

          <p>{t.articlesDescription}</p>
        </div>

        <div className="insights-category-list" aria-label={isFa ? "دسته‌بندی مطالب" : "Article categories"}>
          {t.categories.map((category, index) => (
            <span
              className={`insights-category-filter ${index === 0 ? "active" : ""}`}
              key={category}
            >
              {category}
            </span>
          ))}
        </div>

        <div className="insights-articles-grid">
          {t.articles.map((article) => (
            <article className="insights-article-card" key={article.number}>
              <ArticleVisual icon={article.icon} />

              <div className="insights-article-content">
                <div className="insights-article-meta">
                  <span>{article.category}</span>
                  <span>
                    {t.readTime}: {article.time} {t.minutes}
                  </span>
                </div>

                <h3>{article.title}</h3>
                <p>{article.description}</p>

                <span className="insights-article-coming">
                  {t.conceptNote}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="insights-perspective">
        <div className="insights-perspective-content">
          <div className="insights-section-label">
            <span>03</span>
            {t.perspectivesLabel}
          </div>

          <h2>{t.perspectivesTitle}</h2>
          <p>{t.perspectivesDescription}</p>

          <div className="insights-perspective-list">
            {t.perspectiveItems.map((item, index) => (
              <div className="insights-perspective-item" key={item}>
                <span>0{index + 1}</span>
                <strong>{item}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="insights-perspective-art" aria-hidden="true">
          <div className="insights-perspective-circle">
            <div className="insights-perspective-circle-inner">
              <Sparkles size={42} strokeWidth={1} />
            </div>
          </div>
          <span>IDEAS BECOME EXPERIENCES</span>
        </div>
      </section>

      <section className="insights-cta">
        <div className="insights-cta-content">
          <span>{t.ctaEyebrow}</span>
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaDescription}</p>

          <Link className="insights-cta-button" href={`/${locale}/contact`}>
            {t.ctaButton}
            {isFa ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
          </Link>
        </div>
      </section>

      <div className="insights-bottom-link">
        <Link href={`/${locale}`}>
          {isFa ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
          {t.backHome}
        </Link>
        <span>NORYTHIA®</span>
      </div>
    </div>
  );
}
