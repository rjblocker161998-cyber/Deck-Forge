import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DeckForge | AI-Powered Presentation Design",
  description:
    "Experience the future of presentations. Our AI understands your vision and crafts professional, high-impact decks instantly.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@200;300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background-dark font-display text-slate-100 antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
