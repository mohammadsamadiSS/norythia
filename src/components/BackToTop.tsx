
"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop({
  label,
}: {
  label: string;
}) {
  return (
    <button
      type="button"
      className="footer-back-top"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      aria-label={label}
      title={label}
    >
      <span>{label}</span>
      <ArrowUp size={16} />
    </button>
  );
}
