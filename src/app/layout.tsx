import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Provador Virtual | Souli Óculos de Sol",
  description:
    "Experimente óculos de sol em realidade aumentada. Provador virtual com câmera em tempo real — Souli Óculos.",
  keywords: ["óculos", "provador virtual", "AR", "realidade aumentada", "souli"],
  openGraph: {
    title: "Provador Virtual | Souli Óculos de Sol",
    description: "Experimente óculos em tempo real com realidade aumentada.",
    siteName: "Souli Óculos de Sol",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0d0d0d",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      {/* Libre Franklin from Google Fonts (loaded at runtime, not build time) */}
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
