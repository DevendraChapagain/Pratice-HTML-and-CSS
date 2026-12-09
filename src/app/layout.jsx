import { Space_Grotesk } from "next/font/google";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const description =
  "Fuzon is a digital marketing agency helping businesses grow and succeed online through web design, web & app development, digital marketing, AI & ML, branding, and SEO services.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "FUZON | Your Creative Team, On Demand",
  description,
  openGraph: {
    title: "FUZON",
    description,
    siteName: "FUZON",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/Illustration.png",
        width: 601,
        height: 515,
        alt: "Fuzon hero illustration",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body className="bg-mist font-sans">{children}</body>
      <Footer />
    </html>
  );
}
