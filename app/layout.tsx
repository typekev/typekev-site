import "./globals.css";

import { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";

import { SpeedInsights } from "@vercel/speed-insights/next";

import Background from "@/components/Background";
import Toggles from "@/components/Toggles";
import { OscillatorProvider } from "@/contexts/OscillatorContext";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const themeScript = `
  (() => {
    let theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") theme = saved;
    } catch {}
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content", theme === "dark" ? "#0a0a0a" : "#ffffff"
    );
  })();
`;

export const metadata: Metadata = {
  title: "Kevin Gonzalez | Software Engineer, Solutions Leader, Founder",
  description:
    "Hi, I’m Kevin Gonzalez. I build software and bring ideas to life. Coding since the 2000s. Now leading AI at SES, founder of Symphonee AI and Scale Tiny.",
  icons: {
    icon: [
      {
        url: "/favicons/keving-light.png",
        type: "image/png",
        sizes: "1024x1024",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/favicons/keving-dark.png",
        type: "image/png",
        sizes: "1024x1024",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
};

type Props = Readonly<{ children: React.ReactNode }>;

export default function RootLayout({ children }: Props) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <meta name="apple-mobile-web-app-title" content="keving.me" />
        <meta name="theme-color" content="#ffffff" suppressHydrationWarning />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${geist.variable} ${geistMono.variable} relative mx-auto! flex min-h-dvh max-w-7xl flex-col gap-20 px-6! py-24! font-sans antialiased lg:grid lg:grid-cols-2 lg:py-12!`}
      >
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <OscillatorProvider>
          <Toggles />
          <Background />
          {children}
        </OscillatorProvider>
        <SpeedInsights />
      </body>
      <Script src="https://scripts.simpleanalyticscdn.com/latest.js" />
    </html>
  );
}
