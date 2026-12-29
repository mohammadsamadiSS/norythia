
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Orbit,
  Sparkles,
} from "lucide-react";
import type { Locale } from "@/types";

export default function NotFound() {
  const pathname = usePathname();
  const locale: Locale =
    pathname?.split("/")[1] === "en" ? "en" : "fa";

  const isFa = locale === "fa";

  return (
    <main className="not-found-page">
      <div className="not-found-container">
        <div className="not-found-topline">
          <Link href={`/${locale}`} className="not-found-brand">
            NORYTHIA<span>®</span>
          </Link>

          <span className="not-found-status">
            <span />
            {isFa ? "مسیر ناشناخته" : "UNKNOWN PATH"}
          </span>
        </div>

        <section className="not-found-content">
          <div className="not-found-visual">
            <div className="not-found-orbit orbit-one" />
            <div className="not-found-orbit orbit-two" />

            <div className="not-found-center">
              <Orbit size={34} strokeWidth={1.2} />
            </div>

            <span className="not-found-number">4</span>
            <span className="not-found-number not-found-zero">0</span>
            <span className="not-found-number">4</span>

            <span className="not-found-spark spark-one">
              <Sparkles size={20} />
            </span>

            <span className="not-found-spark spark-two">
              <Sparkles size={14} />
            </span>
          </div>

          <div className="not-found-copy">
            <span className="not-found-eyebrow">
              <span />
              {isFa ? "خطای ۴۰۴" : "ERROR 404"}
            </span>

            <h1>
              {isFa ? (
                <>
                  این مسیر
                  <span> پیدا نشد.</span>
                </>
              ) : (
                <>
                  This path
                  <span> doesn't exist.</span>
                </>
              )}
            </h1>

            <p>
              {isFa
                ? "به نظر می‌رسد صفحه‌ای که به دنبال آن هستید وجود ندارد یا به آدرس دیگری منتقل شده است."
                : "The page you're looking for doesn't exist or may have been moved to another address."}
            </p>

            <div className="not-found-actions">
              <Link
                href={`/${locale}`}
                className="not-found-home-button"
              >
                {isFa ? "بازگشت به صفحه اصلی" : "Back to homepage"}
                <ArrowUpRight size={17} />
              </Link>

              <button
                type="button"
                className="not-found-back-button"
                onClick={() => window.history.back()}
              >
                {isFa ? (
                  <>
                    <ArrowRight size={17} />
                    بازگشت به صفحه قبل
                  </>
                ) : (
                  <>
                    <ArrowLeft size={17} />
                    Go back
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        <div className="not-found-footer">
          <span>NORYTHIA®</span>

          <span>
            {isFa
              ? "فراتر از دیجیتال، به سوی فردا."
              : "Beyond Digital. Into Tomorrow."}
          </span>

          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </main>
  );
}
