import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rony Imanuel Sihombing — Future Software Engineer",
  description:
    "Computer Engineering student from Indonesia. Documenting a journey toward thoughtful software engineering. Building with precision, taste, and intention.",
  keywords: ["software engineer", "computer engineering", "indonesia", "next.js", "polmed"],
  authors: [{ name: "Rony Imanuel Sihombing" }],
  openGraph: {
    title: "Rony Imanuel Sihombing — Future Software Engineer",
    description:
      "Computer Engineering student from Indonesia. Building software with taste and precision.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rony // Future Software Engineer",
    description: "Computer Engineering student from Indonesia.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
