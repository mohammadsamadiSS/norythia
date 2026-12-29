
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { LocaleAttributes } from "@/components/shared/LocaleAttributes";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import type { Locale } from "@/types";

const supportedLocales: Locale[] = ["fa", "en"];

export const metadata: Metadata = {
  title: {
    default: "NORYTHIA — Beyond Digital. Into Tomorrow.",
    template: "%s | NORYTHIA",
  },
  description:
    "NORYTHIA is a digital product and web development agency focused on creating thoughtful digital experiences and modern web solutions.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export function generateStaticParams() {
  return supportedLocales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!supportedLocales.includes(locale as Locale)) {
    notFound();
  }

  const currentLocale = locale as Locale;

  return (
    <>
      <LocaleAttributes locale={currentLocale} />

      <ThemeProvider>
        <div className="site-shell">
          <SiteHeader locale={currentLocale} />
          <main>{children}</main>
          <SiteFooter locale={currentLocale} />
        </div>
      </ThemeProvider>
    </>
  );
}
