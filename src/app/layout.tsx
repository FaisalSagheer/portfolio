import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-display", display: "swap" });
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Faisal Sagheer Qureshi — Front End Developer",
  description: "Front end developer building production interfaces in Next.js, React and TypeScript. Page builders, SaaS platforms and client sites.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${dm.variable}`}>
      <body>
        <noscript><style>{`[style*="opacity"]{opacity:1!important;transform:none!important;filter:none!important}`}</style></noscript>
        {children}
      </body>
    </html>
  );
}
