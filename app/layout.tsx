import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Nail Lounge – Nagelstudio Heidelberg | Gelnägel, Maniküre & Beauty",
  description:
    "Premium Nagelstudio in Heidelberg. Gelnägel, Shellac, Maniküre, Pediküre & Nageldesign. 4.9★ · Bismarckstraße 15 · Tel. 06221 287341",
  openGraph: {
    title: "Nail Lounge – Nagelstudio Heidelberg",
    description: "Schönheit liegt im Detail. Dein Wohlfühlort für perfekte Nägel.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${cormorant.variable} ${inter.variable} antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
