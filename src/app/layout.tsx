import type { Metadata } from "next";
import { Lora, Raleway } from "next/font/google";
import "./globals.css";

const lora = Lora({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const raleway = Raleway({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "The Book — Personal Planner",
  description: "A beautiful digital planner, journal, and notebook",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lora.variable} ${raleway.variable} h-full`}>
      <body className="min-h-full flex items-center justify-center bg-[var(--desk-bg)] font-sans text-[var(--ink-dark)] antialiased">
        {children}
      </body>
    </html>
  );
}
