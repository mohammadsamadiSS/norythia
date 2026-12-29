
"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpLeft, ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import type { Locale } from "@/types";

export function ContactForm({ locale }: { locale: Locale }) {
  const isFa = locale === "fa";
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const labels = {
    name: isFa ? "نام و نام خانوادگی" : "Full name",
    email: isFa ? "آدرس ایمیل" : "Email address",
    subject: isFa ? "موضوع درخواست" : "Request subject",
    message: isFa ? "درباره پروژه خود توضیح دهید" : "Tell us about your project",
    namePlaceholder: isFa ? "نام شما" : "Your name",
    emailPlaceholder: "example@email.com",
    subjectPlaceholder: isFa ? "یک موضوع انتخاب کنید" : "Select a subject",
    messagePlaceholder: isFa
      ? "ایده، نیازها و جزئیات پروژه خود را اینجا بنویسید..."
      : "Share your idea, requirements, and project details...",
    submit: isFa ? "ثبت درخواست" : "Submit request",
    sending: isFa ? "در حال ثبت..." : "Submitting...",
    successTitle: isFa ? "درخواست شما ثبت شد." : "Your request is ready.",
    successDescription: isFa
      ? "اطلاعات فرم در همین صفحه ثبت شد. در حال حاضر این فرم به سرویس ارسال ایمیل متصل نیست."
      : "Your form has been processed locally. This form is not connected to an email delivery service yet.",
    reset: isFa ? "ثبت درخواست جدید" : "Submit another request",
    required: isFa ? "لطفاً این فیلد را تکمیل کنید." : "Please complete this field.",
    subjects: isFa
      ? [
          "طراحی وب‌سایت",
          "توسعه وب‌سایت",
          "طراحی و توسعه محصول دیجیتال",
          "فروشگاه اینترنتی",
          "سایر موارد",
        ]
      : [
          "Website Design",
          "Website Development",
          "Digital Product Design & Development",
          "E-commerce",
          "Other",
        ],
  };

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitted(true);
  }

  function resetForm() {
    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className="contact-success" role="status" aria-live="polite">
        <div className="contact-success-icon">
          <CheckCircle2 size={42} strokeWidth={1.4} />
        </div>

        <h3>{labels.successTitle}</h3>
        <p>{labels.successDescription}</p>

        <button
          type="button"
          className="contact-reset-button"
          onClick={resetForm}
        >
          {labels.reset}
          <Arrow size={17} />
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-row">
        <div className="contact-field">
          <label htmlFor="contact-name">{labels.name}</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder={labels.namePlaceholder}
            autoComplete="name"
            required
            minLength={2}
          />
        </div>

        <div className="contact-field">
          <label htmlFor="contact-email">{labels.email}</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder={labels.emailPlaceholder}
            autoComplete="email"
            required
          />
        </div>
      </div>

      <div className="contact-field">
        <label htmlFor="contact-subject">{labels.subject}</label>
        <select
          id="contact-subject"
          name="subject"
          value={form.subject}
          onChange={handleChange}
          required
        >
          <option value="" disabled>
            {labels.subjectPlaceholder}
          </option>

          {labels.subjects.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
      </div>

      <div className="contact-field">
        <label htmlFor="contact-message">{labels.message}</label>
        <textarea
          id="contact-message"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder={labels.messagePlaceholder}
          rows={6}
          required
          minLength={10}
        />
      </div>

      <button type="submit" className="contact-submit-button">
        <span>{labels.submit}</span>
        <Send size={17} />
      </button>

      <p className="contact-form-note">
        {isFa
          ? "تمام فیلدها برای ثبت درخواست ضروری هستند."
          : "All fields are required to submit your request."}
      </p>
    </form>
  );
}
