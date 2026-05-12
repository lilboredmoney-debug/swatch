import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SWATCH | Internet Chaos On-Chain",
  description: "A bold meme-coin landing page for SWATCH on Solana."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
