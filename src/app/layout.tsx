import type { Metadata } from "next";
import { Montserrat, Cormorant_Garamond, Great_Vibes } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const greatVibes = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://invitation.nexiocards.com"),
  title: "Maheshika & Nadir - Wedding Invitation",
  description:
    "You are invited! Tap to open your personal digital wedding invitation from Maheshika & Nadir.",
  openGraph: {
    title: "Maheshika & Nadir - Wedding Invitation",
    description: "You are invited! Tap to open your personal digital invitation.",
    url: "/",
    siteName: "Maheshika & Nadir",
    type: "website",
    images: [
      {
        url: "/og-invite.jpg",
        width: 1200,
        height: 675,
        alt: "Maheshika & Nadir - Wedding Celebration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maheshika & Nadir - Wedding Invitation",
    description: "You are invited! Tap to open your personal digital invitation.",
    images: ["/og-invite.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${montserrat.variable} ${cormorant.variable} ${greatVibes.variable} h-full antialiased`}
    >
      <body className="font-sans min-h-full flex flex-col bg-emerald-deep text-emerald-deep selection:bg-gold selection:text-ivory">
        {children}
      </body>
    </html>
  );
}
