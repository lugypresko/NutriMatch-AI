import type { Metadata } from "next";
import { Assistant } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { CookieNotice } from "@/components/cookie-notice";
import { site } from "@/lib/site";
import type { ReactNode } from "react";

const assistant = Assistant({
  subsets: ["latin", "hebrew"],
  display: "swap",
  variable: "--font-assistant",
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className={assistant.variable}>
      <body>
        <div className="shell">
          <header className="topbar">
            <div className="container topbar-inner">
              <Link className="brand" href="/">
                <strong>{site.name}</strong>
                <span>פאנל ולידציה בעברית לנשים 45+</span>
              </Link>
              <nav className="nav" aria-label="Primary">
                <Link href="/quiz">שאלון</Link>
                <Link href="/privacy">פרטיות</Link>
                <Link href="/affiliate-disclosure">גילוי נאות</Link>
                <Link href="/analytics">Analytics</Link>
              </nav>
            </div>
          </header>
          <main>{children}</main>
          <CookieNotice />
          <footer>
            <div className="container legal">
              <p>
                המידע באתר הוא מידע חינוכי בלבד ואינו תחליף לייעוץ רפואי מקצועי.
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
