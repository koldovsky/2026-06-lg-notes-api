import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "2026-06-lg-notes-api",
  description:
    "Notes API with the full AI code-review stack wired — linters, REVIEW.md, hooks, security subagent, CodeRabbit, CI severity-gating.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-neutral-950 text-neutral-100 font-sans">
        {children}
      </body>
    </html>
  );
}
