import type { Metadata } from "next";
import { Raleway, Lato } from "next/font/google";
import "./globals.css";
import Header from "@/layout/Header";
import Sidebar from "@/layout/Sidebar";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
});

export const metadata: Metadata = {
  title: "EarnCoin - Earn Rewards by Watching Videos",
  description: "Join EarnCoin and start earning coins by watching engaging videos. Build your digital wallet while enjoying quality content.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${raleway.variable} ${lato.variable} antialiased`}
      >
        <Header />
        {children}
        <Sidebar />
      </body>
    </html>
  );
}