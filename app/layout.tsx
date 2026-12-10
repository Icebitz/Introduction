import type { Metadata, Viewport } from "next";

import "./globals.css";

const description =
  "Viktor Lín is an agentic AI engineer with 7+ years building LLM-powered systems, RAG platforms, and scalable full-stack products.";

export const metadata: Metadata = {
  title: "Viktor Lín — Agentic AI Engineer",
  description,
  openGraph: {
    title: "Viktor Lín — Agentic AI Engineer",
    description: "7+ years designing agentic AI systems, LLM platforms, and scalable full-stack applications.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#08090a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Viktor Lín",
  jobTitle: "Agentic AI Engineer",
  email: "mailto:olaf3915@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Prague",
    addressCountry: "CZ",
  },
  worksFor: {
    "@type": "Organization",
    name: "Digital Heroes",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "National Technical University of Ukraine 'Igor Sikorsky Kyiv Polytechnic Institute'",
  },
  knowsAbout: [
    "Agentic AI",
    "LLM Integration",
    "RAG Systems",
    "LangGraph",
    "Full Stack Development",
    "React",
    "Next.js",
    "Python",
    "Node.js",
    "Machine Learning",
    "Data Engineering",
    "Cloud Architecture",
    "System Design",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="grain" aria-hidden="true" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <noscript>
          <style>{`.reveal{opacity:1;transform:none}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
