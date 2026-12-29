
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import type { Locale } from "@/types";

const content = {
  fa: {
    eyebrow: "اطلاعات و شفافیت",
    title: "حریم خصوصی شما اهمیت دارد.",
    description:
      "در NORYTHIA، احترام به حریم خصوصی و شفافیت درباره نحوه استفاده از اطلاعات، بخشی از اصول همکاری ماست.",
    updated: "آخرین به‌روزرسانی: ۲۹ دسامبر ۲۰۲۶",
    introTitle: "مقدمه",
    intro:
      "این سند توضیح می‌دهد که وب‌سایت NORYTHIA چه اطلاعاتی ممکن است دریافت کند و این اطلاعات چگونه مدیریت می‌شوند. استفاده از این وب‌سایت به معنای آگاهی شما از مفاد این سیاست است.",
    sections: [
      {
        title: "۱. اطلاعاتی که دریافت می‌کنیم",
        body: "هنگامی که از طریق فرم تماس با ما ارتباط برقرار می‌کنید، ممکن است اطلاعاتی مانند نام، آدرس ایمیل، موضوع پیام و توضیحات پروژه را دریافت کنیم. همچنین ممکن است اطلاعات فنی عمومی مانند نوع مرورگر، دستگاه و داده‌های مربوط به بازدید، توسط زیرساخت میزبانی ثبت شوند.",
      },
      {
        title: "۲. نحوه استفاده از اطلاعات",
        body: "اطلاعات ارائه‌شده ممکن است برای پاسخ‌گویی به پیام‌ها، بررسی درخواست‌های همکاری، ارتباط درباره پروژه‌ها و بهبود تجربه استفاده از وب‌سایت مورد استفاده قرار گیرند. اطلاعات شما برای اهداف نامرتبط با این موارد استفاده نخواهند شد.",
      },
      {
        title: "۳. نگهداری و امنیت اطلاعات",
        body: "ما برای محافظت از اطلاعات در برابر دسترسی غیرمجاز، افشا یا تغییر، اقدامات متناسب و معقول در نظر می‌گیریم. با این حال، هیچ روش انتقال یا نگهداری اطلاعات در اینترنت امنیت مطلق را تضمین نمی‌کند.",
      },
      {
        title: "۴. کوکی‌ها و فناوری‌های مشابه",
        body: "وب‌سایت یا زیرساخت‌های مورد استفاده ممکن است برای عملکرد صحیح، حفظ تنظیمات یا تحلیل فنی از کوکی‌ها و فناوری‌های مشابه استفاده کنند. در صورت اضافه شدن ابزارهای تحلیلی یا تبلیغاتی، این سیاست متناسب با آن به‌روزرسانی خواهد شد.",
      },
      {
        title: "۵. اشتراک‌گذاری اطلاعات",
        body: "اطلاعات شخصی شما فروخته یا اجاره داده نمی‌شوند. ممکن است برای میزبانی، نگهداری یا ارائه خدمات فنی، اطلاعات لازم در اختیار ارائه‌دهندگان خدمات مورد اعتماد قرار گیرد؛ این دسترسی باید محدود به نیاز ارائه همان خدمات باشد.",
      },
      {
        title: "۶. لینک‌های وب‌سایت‌های دیگر",
        body: "ممکن است وب‌سایت شامل لینک‌هایی به سرویس‌ها یا وب‌سایت‌های شخص ثالث باشد. NORYTHIA مسئول سیاست‌های حریم خصوصی یا محتوای آن سرویس‌ها نیست و توصیه می‌کنیم سیاست‌های آن‌ها را جداگانه مطالعه کنید.",
      },
      {
        title: "۷. حقوق و درخواست‌های کاربران",
        body: "بسته به قوانین قابل اجرا، ممکن است حق درخواست دسترسی، اصلاح یا حذف اطلاعات شخصی خود را داشته باشید. برای ثبت چنین درخواستی می‌توانید از طریق صفحه تماس با ما ارتباط برقرار کنید.",
      },
      {
        title: "۸. تغییرات این سیاست",
        body: "ممکن است این سیاست در صورت تغییر خدمات، فناوری‌ها یا الزامات قانونی به‌روزرسانی شود. نسخه جدید از طریق همین صفحه منتشر خواهد شد و تاریخ آخرین به‌روزرسانی تغییر می‌کند.",
      },
    ],
    contactTitle: "درباره حریم خصوصی سؤالی دارید؟",
    contactDescription:
      "برای ارسال درخواست یا طرح پرسش درباره اطلاعات شخصی خود با ما در ارتباط باشید.",
    contactButton: "تماس با ما",
    home: "بازگشت به صفحه اصلی",
  },
  en: {
    eyebrow: "INFORMATION & TRANSPARENCY",
    title: "Your privacy matters.",
    description:
      "At NORYTHIA, respecting privacy and being transparent about information handling are fundamental principles.",
    updated: "Last updated: December 29, 2026",
    introTitle: "Introduction",
    intro:
      "This document explains what information the NORYTHIA website may collect and how that information is handled. By using this website, you acknowledge this policy.",
    sections: [
      {
        title: "1. Information We Collect",
        body: "When you contact us through our contact form, we may receive information such as your name, email address, message subject, and project description. General technical information, such as browser type, device information, and visit data, may also be recorded by the hosting infrastructure.",
      },
      {
        title: "2. How We Use Information",
        body: "Submitted information may be used to respond to messages, review project inquiries, communicate about potential collaborations, and improve the website experience. Your information will not be used for unrelated purposes.",
      },
      {
        title: "3. Data Storage and Security",
        body: "We take reasonable and appropriate measures to protect information against unauthorized access, disclosure, or alteration. However, no method of internet transmission or storage can guarantee absolute security.",
      },
      {
        title: "4. Cookies and Similar Technologies",
        body: "The website or its infrastructure may use cookies and similar technologies for essential functionality, preference settings, or technical analysis. If analytics or advertising tools are introduced, this policy will be updated accordingly.",
      },
      {
        title: "5. Sharing Information",
        body: "Your personal information is not sold or rented. Necessary information may be shared with trusted service providers for hosting, maintenance, or technical services, with access limited to what is required to provide those services.",
      },
      {
        title: "6. Third-Party Links",
        body: "This website may contain links to third-party services or websites. NORYTHIA is not responsible for their privacy practices or content. We encourage you to review their policies separately.",
      },
      {
        title: "7. User Rights and Requests",
        body: "Depending on applicable laws, you may have the right to request access to, correction of, or deletion of your personal information. You can contact us through the contact page to submit such a request.",
      },
      {
        title: "8. Policy Updates",
        body: "This policy may be updated when our services, technologies, or legal requirements change. The latest version will be published on this page, along with an updated revision date.",
      },
    ],
    contactTitle: "Questions about your privacy?",
    contactDescription:
      "Contact us if you have a request or question about your personal information.",
    contactButton: "Contact us",
    home: "Back to homepage",
  },
};

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = content[locale];
  const isFa = locale === "fa";
  const BackArrow = isFa ? ArrowLeft : ArrowRight;

  return (
    <div className="legal-page privacy-page" dir={isFa ? "rtl" : "ltr"}>
      <section className="legal-hero">
        <div className="legal-container">
          <div className="legal-hero-content">
            <div className="legal-eyebrow">
              <span className="legal-eyebrow-line" />
              {t.eyebrow}
            </div>

            <div className="legal-icon">
              <ShieldCheck size={35} strokeWidth={1.2} />
            </div>

            <h1>{t.title}</h1>
            <p>{t.description}</p>

            <span className="legal-updated">{t.updated}</span>
          </div>

          <div className="legal-hero-index" aria-hidden="true">
            <span>N / 04</span>
            <div className="legal-index-circle">
              <ShieldCheck size={65} strokeWidth={0.8} />
            </div>
            <span>PRIVACY & TRUST</span>
          </div>
        </div>
      </section>

      <section className="legal-content-section">
        <div className="legal-container legal-content-layout">
          <aside className="legal-sidebar">
            <span className="legal-small-label">
              {isFa ? "دسترسی سریع" : "QUICK ACCESS"}
            </span>
            <span className="legal-sidebar-line" />
            <span className="legal-sidebar-count">08 SECTIONS</span>
          </aside>

          <div className="legal-content">
            <div className="legal-intro">
              <span className="legal-section-number">00 —</span>
              <h2>{t.introTitle}</h2>
              <p>{t.intro}</p>
            </div>

            {t.sections.map((section, index) => (
              <article className="legal-section" key={section.title}>
                <span className="legal-section-number">
                  {String(index + 1).padStart(2, "0")} —
                </span>
                <div>
                  <h2>{section.title}</h2>
                  <p>{section.body}</p>
                </div>
              </article>
            ))}

            <div className="legal-note">
              <span className="legal-note-mark">N</span>
              <p>
                {isFa
                  ? "شفافیت، پایه اعتماد در هر همکاری دیجیتال است."
                  : "Transparency is the foundation of every digital collaboration."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="legal-cta">
        <div className="legal-container legal-cta-inner">
          <div>
            <span className="legal-small-label">
              {isFa ? "ارتباط مستقیم" : "GET IN TOUCH"}
            </span>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactDescription}</p>
          </div>

          <Link className="legal-cta-button" href={`/${locale}/contact`}>
            <span>{t.contactButton}</span>
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      <div className="legal-bottom">
        <div className="legal-container">
          <Link href={`/${locale}`} className="legal-back-link">
            <BackArrow size={16} />
            <span>{t.home}</span>
          </Link>
          <span>NORYTHIA® — BEYOND DIGITAL.</span>
        </div>
      </div>
    </div>
  );
}
