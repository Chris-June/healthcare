import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import Scene from "@/components/canvas/Scene";
import { MainNav } from "@/components/MainNav";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Lumina Healthcare | Compassionate Medical Care",
  description: "Innovative healthcare with a human touch. Our clinic provides expert medical services in a calm, supportive environment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <body className={`${inter.variable} ${outfit.variable} font-sans`}>
        <SmoothScroll>
          <Scene />
          <div className="relative z-10">
            <MainNav />
            <main>{children}</main>
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
