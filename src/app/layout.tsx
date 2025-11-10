import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/components/providers/query-provider";
import { ToastProvider } from "@/components/providers/toast-provider";
import { I18nProvider } from "@/components/providers/i18n-provider";
import { ThemeInit } from "@/components/providers/theme-init";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "BimaLink - Digital Insurance for Rwanda",
  description: "Simple. Fast. Trusted. Insurance Distribution & Agent Management Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <I18nProvider>
          <QueryProvider>
            <ThemeInit />
            {children}
            <ToastProvider />
          </QueryProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
