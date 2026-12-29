import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section-wrap basic-page">
      <p className="basic-page-label">404 / NOT FOUND</p>
      <h1>صفحه موردنظر پیدا نشد.</h1>
      <p className="hero-description">ممکن است آدرس اشتباه باشد یا صفحه جابه‌جا شده باشد.</p>
      <Link className="button button-primary" href="/fa">بازگشت به خانه</Link>
    </main>
  );
}
