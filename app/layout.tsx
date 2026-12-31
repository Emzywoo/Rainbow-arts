import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://rainbow-arts.vercel.app"),
  title: "Rainbow Arts | We make your brand visible",
  description: "Custom branding, signs, prints and awards made in Nigeria.",
  openGraph: {
    title: "Rainbow Arts | We make your brand visible",
    description: "Custom branding, signs, prints and awards made in Asaba, Delta State.",
    url: "https://rainbow-arts.vercel.app",
    siteName: "Rainbow Arts",
    images: [{ url: "/assets/rainbow-arts-share.png", width: 1200, height: 630, alt: "Rainbow Arts custom branding and signage" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rainbow Arts | We make your brand visible",
    description: "Custom branding, signs, prints and awards made in Asaba, Delta State.",
    images: ["/assets/rainbow-arts-share.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
