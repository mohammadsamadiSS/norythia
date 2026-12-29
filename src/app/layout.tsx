
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NORYTHIA | Beyond Digital. Into Tomorrow.",
  description:
    "NORYTHIA is a digital product and web development agency.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
