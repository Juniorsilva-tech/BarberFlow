import type { Metadata } from "next";
import { Bebas_Neue, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";

import "@/app/globals.css";

const uiFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-ui",
  display: "swap"
});

const displayFont = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  title: "BarberFlow",
  description: "Sistema refinado para barbearias modernas com landing page editorial e dashboard operacional."
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${uiFont.variable} ${displayFont.variable} min-h-screen bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}
