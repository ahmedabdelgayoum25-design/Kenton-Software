import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kentonsoftware.com"),
  title: "Kenton Software | Integrated Software Solutions",
  description:
    "Kenton Software provides professional, fast, and secure desktop applications.",
  alternates: { canonical: "https://www.kentonsoftware.com" },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/icon.png",
  },
  openGraph: {
    title: "Kenton Software | Integrated Software Solutions",
    description:
      "Kenton Software provides professional, fast, and secure desktop applications.",
    url: "https://www.kentonsoftware.com",
    siteName: "Kenton Software",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Kenton Software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kenton Software | Integrated Software Solutions",
    description:
      "Kenton Software provides professional, fast, and secure desktop applications.",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className={`${inter.variable} ${jakarta.variable} antialiased`}>
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}