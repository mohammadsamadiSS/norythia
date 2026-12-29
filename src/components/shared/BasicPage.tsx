import Link from "next/link";
import type { Locale } from "@/types";

const pageCopy = {
  fa: {
    eyebrow: "NORYTHIA / در حال توسعه",
    title: "این بخش در حال ساخت است.",
    description: "زیرساخت این صفحه آماده شده و محتوای نهایی آن در مرحله بعدی توسعه اضافه می‌شود.",
    back: "بازگشت به صفحه اصلی",
  },
  en: {
    eyebrow: "NORYTHIA / IN DEVELOPMENT",
    title: "This section is taking shape.",
    description: "The route is ready. Its complete content and experience will be added in a later development phase.",
    back: "Back to home",
  },
} as const;

export function BasicPage({
  locale,
  section,
}: {
  locale: Locale;
  section: string;
}) {
  const t = pageCopy[locale];

  return (
    <section className="section-wrap basic-page">
      <span className="eyebrow"><span className="eyebrow-dot" />{t.eyebrow}</span>
      <p className="basic-page-label">{section}</p>
      <h1>{t.title}</h1>
      <p className="hero-description">{t.description}</p>
      <Link className="button button-primary" href={`/${locale}`}>{t.back}</Link>
    </section>
  );
}
