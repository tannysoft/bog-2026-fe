import type { Metadata } from "next";
import { dbHeavent } from "./fonts";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "คณะกรรมการนโยบาย ส.ส.ท. · Thai PBS Board of Governors",
    template: "%s · คณะกรรมการนโยบาย ส.ส.ท.",
  },
  description:
    "เว็บไซต์อย่างเป็นทางการของคณะกรรมการนโยบาย องค์การกระจายเสียงและแพร่ภาพสาธารณะแห่งประเทศไทย (ส.ส.ท.) — ความโปร่งใส ธรรมาภิบาล และการมีส่วนร่วมของสาธารณะ",
  icons: { icon: "/brand/favicon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={dbHeavent.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
