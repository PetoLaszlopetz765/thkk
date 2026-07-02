import type { Metadata } from "next";
import { Lora, Montserrat } from "next/font/google";
import { SiteShell } from "@/components/site-shell";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Társasházkezelő Központ",
  description: "Társasházkezelés Pécs és környéke - nem WordPress verzió",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu" className={`${montserrat.variable} ${lora.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
