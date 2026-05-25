import type { Metadata } from "next";
import { Outfit, Hind_Siliguri } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali"],
  variable: "--font-hind-siliguri",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shikhkhok Assistant AI | শিক্ষক অ্যাসিস্ট্যান্ট এআই",
  description: "An interactive, personalized AI tutor and study companion designed specifically for Bangladeshi school students in Grades 1 to 10.",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={`${outfit.variable} ${hindSiliguri.variable} h-full scroll-smooth antialiased`}
    >
      <body className="font-sans min-h-full bg-slate-50 text-slate-800 flex flex-col">
        {children}
      </body>
    </html>
  );
}
