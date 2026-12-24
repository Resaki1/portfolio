import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import { SITE_URL } from "@/lib/site";

const Biryani = localFont({
  src: [
    {
      path: "../assets/fonts/Biryani-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/Biryani-ExtraBold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-biryani",
});

const title = "Chris Reski – Web Developer in Freiburg (React, Next.js, Vue)";
const description =
  "Christian (Chris) Reski is a software developer from Freiburg, Germany, building web apps with React, Next.js and Vue. Open to new roles and freelance projects.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  openGraph: {
    type: "website",
    siteName: "Chris Reski",
    locale: "en_US",
    title,
    description,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${Biryani.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
