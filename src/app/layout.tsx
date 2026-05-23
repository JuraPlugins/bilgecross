import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cross-Cultural Final Mind Map",
  description:
    "Cross-Cultural Psychology final konularini zihin haritasi seklinde tekrar etmeyi kolaylastiran calisma araci.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
