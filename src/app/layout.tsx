import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  title: "Luminaries",
  description:
    "Practice rooms for breathwork, memory, chess, dreams, law and more, on one login.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={fraunces.variable}>
      <body className="antialiased">
        <Providers>
          {children}
          <footer className="bg-ink px-4 py-6 text-center text-sm leading-relaxed text-[#ddd3c1]">
            For education and practice only. Please see a qualified professional
            for medical, legal or mental health advice.
          </footer>
        </Providers>
      </body>
    </html>
  );
}

