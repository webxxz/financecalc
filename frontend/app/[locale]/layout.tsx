import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import Script from "next/script";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import AppProviders from "@/components/AppProviders";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { routing } from "@/i18n/routing";

import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://financecalc.app"),
  title: {
    default: "FinanceCalc.app — financial calculators that show their work",
    template: "%s | FinanceCalc.app",
  },
  description:
    "Twenty-one financial calculators for loans, investing, tax, and retirement — with a transparent formula engine and AI guidance you can question.",
  applicationName: "FinanceCalc.app",
  category: "finance",
  openGraph: {
    title: "FinanceCalc.app — financial calculators that show their work",
    description:
      "Loans, investing, tax, and retirement in one clean workspace. Transparent math, currency-aware results, and AI guidance.",
    url: "https://financecalc.app",
    siteName: "FinanceCalc.app",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FinanceCalc.app",
    description: "Financial calculators that show their work.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "Common" });
  const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const hasValidGaId = typeof gaMeasurementId === "string" && /^G-[A-Z0-9]+$/.test(gaMeasurementId);

  return (
    <html
      lang={locale}
      className={`h-full antialiased ${inter.variable} ${fraunces.variable} ${jetbrains.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-page text-content-primary">
        <a href="#main" className="skip-link">
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider>
          <AppProviders>
            <SiteHeader />
            <main id="main" className="container-fc w-full flex-1 py-10 md:py-14">
              {children}
            </main>
            <SiteFooter />
          </AppProviders>
        </NextIntlClientProvider>
        {hasValidGaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaMeasurementId}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
