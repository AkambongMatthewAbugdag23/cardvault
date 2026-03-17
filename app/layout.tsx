import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CardVault – Never Lose a Business Card Again",
  description: "The intelligent contact vault for conferences, founders, and professionals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#1A1A1A] text-white">
        {children}
      </body>
    </html>
  );
}
