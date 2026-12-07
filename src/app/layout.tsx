import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import { getContent } from "@/lib/cms";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-display", display: "swap" });
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

/** Page title and description come from Site Settings in the CMS. */
export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getContent();
  return { title: settings.metaTitle, description: settings.metaDescription };
}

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
