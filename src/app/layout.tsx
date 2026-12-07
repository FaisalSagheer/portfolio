import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import { getContent } from "@/features/content/queries";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-display", display: "swap" });
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

/** Page title, description and favicon come from Site settings in the admin (built-in star icon when none is set). */
export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getContent();
  const custom = settings.faviconUrl;
  return {
    title: settings.metaTitle,
    description: settings.metaDescription,
    icons: custom
      ? { icon: custom, apple: custom }
      : {
          icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.png", type: "image/png", sizes: "48x48" }],
          apple: "/apple-touch-icon.png",
        },
  };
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
