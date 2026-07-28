import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Self-hosted via next/font/local — replaces the inline base64 @font-face
// that the standalone HTML preview used for offline testing. Next.js
// optimizes and serves this automatically; no manual @font-face needed.
const inter = localFont({
  src: "./fonts/InterVariable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const siteDescription =
  "Video production studio in Bengaluru for SaaS and Fintech brands — built by a team that grows its own content channels, not just client reels.";

export const metadata: Metadata = {
  metadataBase: new URL("https://eyevorytower.com"),
  title: "Eyevory Tower Media — Every message deserves the right film.",
  description: siteDescription,
  openGraph: {
    type: "website",
    title: "Eyevory Tower Media — Every message deserves the right film.",
    description: siteDescription,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eyevory Tower Media — Every message deserves the right film.",
    description: siteDescription,
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
