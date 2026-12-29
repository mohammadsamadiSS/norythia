
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FileCheck2,
} from "lucide-react";
import type { Locale } from "@/types";

const content = {
  fa: {
    eyebrow: "چارچوب همکاری و استفاده",
    title: "شرایط استفاده از خدمات NORYTHIA",
    description:
      "این شرایط برای ایجاد شفافیت در نحوه استفاده از وب‌سایت و چارچوب کلی تعامل با NORYTHIA تدوین شده‌اند.",
    updated: "آخرین به‌روزرسانی: ۲۹ دسامبر ۲۰۲۶",
    introTitle: "مقدمه",
    intro:
      "با ورود و استفاده از وب‌سایت NORYTHIA، شما موافقت می‌کنید که از خدمات و محتوای آن مطابق شرایط توضیح‌داده‌شده در این صفحه استفاده کنید. در صورت عدم موافقت با این شرایط، لطفاً از استفاده از وب‌سایت خودداری کنید.",
    sections: [
      {
        title: "۱. استفاده از وب‌سایت",
        body: "شما متعهد می‌شوید از این وب‌سایت صرفاً برای اهداف قانونی و به شیوه‌ای مسئولانه استفاده کنید. هرگونه استفاده‌ای که موجب اختلال در عملکرد وب‌سایت، نقض حقوق دیگران یا دسترسی غیرمجاز به اطلاعات و سامانه‌ها شود، مجاز نیست.",
      },
      {
        title: "۲. مالکیت معنوی",
        body: "تمامی محتوای اختصاصی این وب‌سایت، از جمله متون، طراحی بصری، عناصر گرافیکی، هویت برند و ساختار ارائه محتوا، متعلق به NORYTHIA یا صاحبان قانونی مربوطه است. استفاده، بازنشر، کپی‌برداری یا تغییر این آثار بدون دریافت اجازه قبلی مجاز نیست.",
      },
      {
        title: "۳. ماهیت نمونه‌کارها",
        body: "برخی از پروژه‌های نمایش‌داده‌شده در بخش نمونه‌کارها، پروژه‌های مفهومی (Concept Projects) هستند که با هدف نمایش توانایی‌های طراحی و توسعه ارائه شده‌اند. این موارد لزوماً پروژه‌های اجراشده برای مشتریان واقعی نیستند و نباید به‌عنوان سوابق تجاری یا همکاری‌های تأییدشده تلقی شوند.",
      },
      {
        title: "۴. درخواست همکاری و خدمات",
        body: "ارسال پیام از طریق فرم تماس یا سایر راه‌های ارتباطی، به‌معنای ایجاد قرارداد یا تعهد قطعی برای ارائه خدمات نیست. جزئیات هر همکاری، از جمله محدوده پروژه، زمان‌بندی، هزینه‌ها و تعهدات طرفین، باید پیش از شروع کار به‌صورت جداگانه مورد توافق قرار گیرد.",
      },
      {
        title: "۵. هزینه‌ها و پرداخت‌ها",
        body: "هزینه خدمات، شرایط پرداخت، پیش‌پرداخت‌ها و مراحل تسویه برای هر پروژه به‌صورت مستقل تعیین می‌شوند. هیچ مبلغ یا تعهد مالی صرفاً با مشاهده اطلاعات وب‌سایت یا ارسال فرم تماس ایجاد نمی‌شود. شرایط مالی نهایی باید در توافق جداگانه مشخص شوند.",
      },
      {
        title: "۶. محدودیت مسئولیت",
        body: "محتوای وب‌سایت با هدف ارائه اطلاعات عمومی درباره NORYTHIA و حوزه‌های فعالیت آن منتشر می‌شود. با وجود تلاش برای حفظ دقت و به‌روزرسانی اطلاعات، کامل یا بدون خطا بودن تمام محتوا تضمین نمی‌شود. استفاده از اطلاعات وب‌سایت بر عهده کاربر است.",
      },
      {
        title: "۷. لینک‌ها و سرویس‌های شخص ثالث",
        body: "ممکن است این وب‌سایت به وب‌سایت‌ها یا سرویس‌های متعلق به اشخاص ثالث لینک دهد. این لینک‌ها صرفاً برای سهولت دسترسی ارائه می‌شوند و به‌معنای تأیید کامل محتوا یا پذیرش مسئولیت عملکرد آن سرویس‌ها نیستند.",
      },
      {
        title: "۸. حریم خصوصی",
        body: "نحوه جمع‌آوری، استفاده و نگهداری اطلاعات کاربران در صفحه سیاست حریم خصوصی توضیح داده شده است. استفاده از وب‌سایت باید با در نظر گرفتن مفاد آن سیاست نیز انجام شود.",
      },
      {
        title: "۹. تغییرات شرایط استفاده",
        body: "NORYTHIA ممکن است در صورت تغییر خدمات، امکانات وب‌سایت یا الزامات قانونی، این شرایط را به‌روزرسانی کند. نسخه جدید از طریق همین صفحه منتشر می‌شود و تاریخ آخرین به‌روزرسانی تغییر خواهد کرد.",
      },
      {
        title: "۱۰. قوانین قابل اجرا",
        body: "تفسیر و اجرای این شرایط تابع قوانین و مقررات قابل اعمال خواهد بود. در صورت وجود اختلاف، موضوع باید با توجه به قوانین مربوطه و توافق‌های معتبر میان طرفین بررسی شود.",
      },
    ],
    contactTitle: "درباره شرایط استفاده سؤالی دارید؟",
    contactDescription:
      "اگر برای استفاده از وب‌سایت یا آغاز همکاری به توضیحات بیشتری نیاز دارید، با ما در ارتباط باشید.",
    contactButton: "تماس با ما",
    home: "بازگشت به صفحه اصلی",
  },

  en: {
    eyebrow: "TERMS & CONDITIONS",
    title: "Terms of Service",
    description:
      "These terms establish a clear framework for using the NORYTHIA website and understanding the general principles of our interactions.",
    updated: "Last updated: December 29, 2026",
    introTitle: "Introduction",
    intro:
      "By accessing and using the NORYTHIA website, you agree to use its services and content in accordance with the terms described on this page. If you do not agree with these terms, please refrain from using the website.",
    sections: [
      {
        title: "1. Website Usage",
        body: "You agree to use this website only for lawful purposes and in a responsible manner. Any activity that disrupts website functionality, violates the rights of others, or involves unauthorized access to information or systems is prohibited.",
      },
      {
        title: "2. Intellectual Property",
        body: "All original content on this website, including written materials, visual design, graphic elements, brand identity, and content structure, belongs to NORYTHIA or its respective legal owners. Reproducing, distributing, modifying, or using these materials without prior permission is not permitted.",
      },
      {
        title: "3. Nature of Portfolio Projects",
        body: "Some projects displayed in the portfolio section are conceptual projects created to demonstrate design and development capabilities. These projects are not necessarily commissioned work for real clients and should not be interpreted as verified commercial engagements or client history.",
      },
      {
        title: "4. Project Inquiries and Services",
        body: "Submitting a message through the contact form or other communication channels does not establish a contract or guarantee that services will be provided. Project scope, timelines, fees, and responsibilities must be agreed upon separately before work begins.",
      },
      {
        title: "5. Fees and Payments",
        body: "Service fees, payment terms, deposits, and payment milestones are determined individually for each project. Viewing website content or submitting an inquiry does not create any financial obligation. Final payment terms must be established through a separate agreement.",
      },
      {
        title: "6. Limitation of Liability",
        body: "Website content is provided for general informational purposes about NORYTHIA and its areas of activity. Although reasonable efforts are made to maintain accurate and updated information, completeness and error-free content cannot be guaranteed. Use of website information is at your own discretion.",
      },
      {
        title: "7. Third-Party Links and Services",
        body: "This website may contain links to third-party websites or services. These links are provided for convenience and do not necessarily represent an endorsement of their content or acceptance of responsibility for their operation.",
      },
      {
        title: "8. Privacy",
        body: "Information about how user data is collected, used, and handled is explained in our Privacy Policy. Your use of this website should also take that policy into consideration.",
      },
      {
        title: "9. Changes to These Terms",
        body: "NORYTHIA may update these terms when its services, website features, or legal requirements change. Updated terms will be published on this page along with a revised update date.",
      },
      {
        title: "10. Applicable Law",
        body: "The interpretation and application of these terms are subject to applicable laws and regulations. Any dispute should be considered in accordance with relevant legal requirements and valid agreements between the parties.",
      },
    ],
    contactTitle: "Questions about these terms?",
    contactDescription:
      "If you need clarification about using our website or starting a project, feel free to contact us.",
    contactButton: "Contact us",
    home: "Back to homepage",
  },
};

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = content[locale];
  const isFa = locale === "fa";
  const BackArrow = isFa ? ArrowLeft : ArrowRight;

  return (
    <div className="legal-page terms-page" dir={isFa ? "rtl" : "ltr"}>
      <section className="legal-hero">
        <div className="legal-container">
          <div className="legal-hero-content">
            <div className="legal-eyebrow">
              <span className="legal-eyebrow-line" />
              {t.eyebrow}
            </div>

            <div className="legal-icon">
              <FileCheck2 size={35} strokeWidth={1.2} />
            </div>

            <h1>{t.title}</h1>
            <p>{t.description}</p>

            <span className="legal-updated">{t.updated}</span>
          </div>

          <div className="legal-hero-index" aria-hidden="true">
            <span>N / 05</span>
            <div className="legal-index-circle">
              <FileCheck2 size={65} strokeWidth={0.8} />
            </div>
            <span>TERMS & TRUST</span>
          </div>
        </div>
      </section>

      <section className="legal-content-section">
        <div className="legal-container legal-content-layout">
          <aside className="legal-sidebar">
            <span className="legal-small-label">
              {isFa ? "شرایط همکاری" : "TERMS OF USE"}
            </span>
            <span className="legal-sidebar-line" />
            <span className="legal-sidebar-count">10 SECTIONS</span>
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
                  ? "شفافیت در تعهدات، پایه یک همکاری حرفه‌ای و پایدار است."
                  : "Clear expectations are the foundation of every professional collaboration."}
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
