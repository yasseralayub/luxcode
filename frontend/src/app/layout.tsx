import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Luxcode",
  description: "Digital Menu + QR + Orders",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <header className="topbar">
          <div className="wrap">
            <Link className="brand" href="/">Luxcode</Link>
            <nav className="nav">
              <Link href="/#features">المميزات</Link>
              <Link href="/#pricing">الباقات</Link>
              <Link href="/auth/login">تسجيل الدخول</Link>
              <Link className="btn" href="/auth/register">ابدأ الآن</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="footer">
          <div className="wrap">
            <span>© {new Date().getFullYear()} Luxcode</span>
            <span className="muted">منيو إلكتروني + QR + طلبات</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
