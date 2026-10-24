import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CMBAEventPopup from "@/components/sections/CMBAEventPopup";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Khushi Centre",
  description: "Khushi Centre - official website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={poppins.variable}
      data-scroll-behavior="smooth"
    >
      <body className="antialiased">
        <Header />
        <main className="pt-[70px] lg:pt-[84px]">{children}</main>
        <Footer />
        <CMBAEventPopup />
      </body>
    </html>
  );
}