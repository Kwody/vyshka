import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/lib/cart";

const syne = Syne({
  subsets: ["latin", "latin-ext"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vyshka — Магазин українських вишиванок",
  description:
    "Сучасні українські вишиванки ручної роботи. Доставка Новою Поштою по всій Україні.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="font-body min-h-screen flex flex-col">
        <div className="grain-overlay fixed inset-0 z-0" aria-hidden />
        <CartProvider>
          <Header />
          <main className="flex-1 relative z-10">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
