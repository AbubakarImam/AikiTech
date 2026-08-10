import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AikiTech Labs Limited | High-Performance Systems Architecture",
  description: "AikiTech Labs designs, integrates, and scales enterprise-grade API gateways, high-throughput microservices, and custom cloud infrastructure with mathematical precision.",
  keywords: [
    "AikiTech Labs",
    "API Gateway",
    "Microservices",
    "System Architecture",
    ".NET Core",
    "Ocelot",
    "Azure",
    "Cloud Infrastructure"
  ],
  authors: [{ name: "AikiTech Systems Team" }],
  openGraph: {
    title: "AikiTech Labs Limited | High-Performance Systems Architecture",
    description: "Enterprise API routing, high-throughput microservices, and robust cloud infrastructure designs.",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" }
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }
    ],
    other: [
      { rel: "shortcut icon", url: "/favicon.ico" },
      { rel: "android-chrome-192", url: "/android-chrome-192x192.png", sizes: "192x192" },
      { rel: "android-chrome-512", url: "/android-chrome-512x512.png", sizes: "512x512" }
    ]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html 
      lang="en" 
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="bg-zinc-950 text-zinc-100 antialiased min-h-screen">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
