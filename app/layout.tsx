import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Satnam Singh — Backend Engineer & Security Researcher",
  description:
    "Portfolio of Satnam Singh — backend & DevOps engineer with 3+ years building scalable systems at Adobe. Hall of Fame security researcher. Published author.",
  openGraph: {
    title: "Satnam Singh — Backend Engineer & Security Researcher",
    description: "3+ years at Adobe. Hall of Fame researcher. Published author.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-bg text-text antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
