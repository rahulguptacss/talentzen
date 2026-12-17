import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Topbar from "@/components/section/Topbar";
import Header from "@/components/section/Header";
import Footer from "@/components/section/Footer";
import BackToTop from "@/components/section/BackToTop";
import MotionProvider from "@/components/section/MotionProvider";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const siteData = rawData as SiteData;

export const metadata: Metadata = {
  title: "TalentZen | Simplifying Recruitment",
  description:
    "A trusted recruitment and staffing partner helping businesses hire the right talent and enabling professionals to build meaningful careers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const common = siteData.categories.Recruitment.templateComponents["template-1"].common;

  return (
    <html lang="en" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <Topbar data={common.Topbar} />
        <Header data={common.Header} />
        <main className="flex-1">
          <MotionProvider>{children}</MotionProvider>
        </main>
        <Footer data={common.Footer} />
        <BackToTop />
      </body>
    </html>
  );
}
