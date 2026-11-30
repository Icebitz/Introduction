import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans } from "next/font/google";

import { TechParticleField } from "./components/TechParticleField";
import "./globals.css";

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Viktor Lin | Senior Software Engineer",
  description:
    "Portfolio of Viktor Lin, Senior Software Engineer specializing in full-stack engineering, AI platforms, RAG systems, data pipelines, and cloud architecture.",
};

export const viewport: Viewport = {
  themeColor: "#0b0d12",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={sans.className}>
        <TechParticleField />
        {children}
      </body>
    </html>
  );
}
