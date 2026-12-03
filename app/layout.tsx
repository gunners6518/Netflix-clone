import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Movie Explorer",
  description:
    "Browse trending movies and TV series and watch trailers. A streaming-style UI built with Next.js 15 (App Router), React 19, TypeScript and Tailwind CSS v4, powered by the TMDB API.",
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-black text-white antialiased">
        {children}
        {modal}
      </body>
    </html>
  );
}

