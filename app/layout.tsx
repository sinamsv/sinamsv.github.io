import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sina | AI security, Rust, cryptography",
  description: "Portfolio, projects and writing by Sina.",
};

/** Shared header and footer for every page. */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <Link href="/" className="brand">sinamsv</Link>
          <nav>
            <Link href="/projects/">Projects</Link>
            <Link href="/writing/">Writing</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer><a href="https://github.com/sinamsv">GitHub</a></footer>
      </body>
    </html>
  );
}
