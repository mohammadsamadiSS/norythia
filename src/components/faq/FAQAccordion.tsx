
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type FAQQuestion = {
  q: string;
  a: string;
};

type FAQCategory = {
  title: string;
  questions: FAQQuestion[];
};

export function FAQAccordion({
  categories,
  locale,
}: {
  categories: FAQCategory[];
  locale: "fa" | "en";
}) {
  const [activeCategory, setActiveCategory] = useState(0);
  const [activeQuestion, setActiveQuestion] = useState<string | null>("0-0");

  const currentCategory = categories[activeCategory];
  const isFa = locale === "fa";

  return (
    <div className="faq-interactive">
      <div className="faq-category-tabs" role="tablist">
        {categories.map((category, index) => (
          <button
            key={category.title}
            type="button"
            role="tab"
            id={`faq-tab-${index}`}
            aria-selected={activeCategory === index}
            aria-controls="faq-panel"
            className={`faq-category-tab ${
              activeCategory === index ? "is-active" : ""
            }`}
            onClick={() => {
              setActiveCategory(index);
              setActiveQuestion(null);
            }}
          >
            <span className="faq-tab-number">0{index + 1}</span>
            <span>{category.title}</span>
          </button>
        ))}
      </div>

      <div
        id="faq-panel"
        role="tabpanel"
        aria-labelledby={`faq-tab-${activeCategory}`}
        className="faq-questions"
      >
        {currentCategory?.questions.map((question, index) => {
          const questionId = `${activeCategory}-${index}`;
          const isOpen = activeQuestion === questionId;

          return (
            <article
              className={`faq-item ${isOpen ? "is-open" : ""}`}
              key={questionId}
            >
              <button
                id={`faq-question-${questionId}`}
                className="faq-question"
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${questionId}`}
                onClick={() =>
                  setActiveQuestion(isOpen ? null : questionId)
                }
              >
                <span className="faq-question-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="faq-question-text">{question.q}</span>

                <span className="faq-question-icon">
                  <ChevronDown size={19} strokeWidth={1.5} />
                </span>
              </button>

              <div
                id={`faq-answer-${questionId}`}
                className="faq-answer"
                role="region"
                aria-labelledby={`faq-question-${questionId}`}
                hidden={!isOpen}
              >
                <p>{question.a}</p>
              </div>
            </article>
          );
        })}
      </div>

      <div className="faq-interactive-footer">
        <span>
          {isFa
            ? `${String(activeCategory + 1).padStart(2, "0")} / 03 دسته`
            : `CATEGORY ${String(activeCategory + 1).padStart(2, "0")} / 03`}
        </span>
        <span>
          {isFa ? "برای مشاهده پاسخ انتخاب کنید" : "SELECT A QUESTION"}
        </span>
      </div>
    </div>
  );
}
