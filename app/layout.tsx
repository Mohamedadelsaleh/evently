import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://evently-platform-chi.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Evently",
  description: "Evently is an App for event managment",
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Evently',
    title: 'Evently - Host, connect and celebrate your events',
    description: 'Browse and book events, or host your own with paid tickets and image uploads.',
    images: [{ url: '/assets/images/hero.png', width: 1000, height: 1000, alt: 'Evently' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Evently - Host, connect and celebrate your events',
    description: 'Browse and book events, or host your own with paid tickets and image uploads.',
    images: ['/assets/images/hero.png'],
  },
  icons: {
    icon: '/assets/images/logo.svg'
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en" >
        <body className={poppins.variable} suppressHydrationWarning={true}>{children}</body>
      </html>
    </ClerkProvider>
  );
}
