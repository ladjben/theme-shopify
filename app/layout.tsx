import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reveal Wave Image Demo",
  description: "Interactive wave-reveal image component",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
