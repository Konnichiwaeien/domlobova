import type { Metadata, Viewport } from "next";
import { Manrope, Sofia_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { siteOrigin } from "./site";
import { Metrika } from "./components/metrika";
import { Suspense } from "react";
import { SuccessModal } from "./components/ui/success-modal/success-modal";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
});

const sofia = Sofia_Sans({
  variable: "--font-sofia",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: "Дом милосердия кузнеца Лобова",
  description: "Официальный сайт Дома милосердия кузнеца Лобова",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${manrope.variable} ${sofia.variable} antialiased`}
      >
        {process.env.NEXT_PUBLIC_LOCAL_PREVIEW !== 'true' && <Script
          src="https://widget.cloudpayments.ru/bundles/cloudpayments.js"
          strategy="afterInteractive"
        />}
        {children}
        <Suspense fallback={null}>
          {process.env.NEXT_PUBLIC_LOCAL_PREVIEW !== 'true' && <Metrika />}
        </Suspense>
        <SuccessModal />
      </body>
    </html>
  );
}
