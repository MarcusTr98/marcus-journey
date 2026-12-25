import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource/jetbrains-mono/400.css";
import "./globals.css";
import "./portfolio.css";
import "./fonts.css";
import "../styles/cv-center.css";
import "../styles/memory-landmarks.css";
import "../styles/mobile.css";
import { profile } from "@/data/profile";
export const metadata: Metadata = {
  metadataBase: new URL("https://marcus-journey.vercel.app"),
  title: {
    default: "Marcus Tran - Portfolio",
    template: "%s | Marcus Tran - Portfolio",
  },
  description: "Marcus Tran — software development, process digitalization and EdTech.",
  openGraph: {
    title: "Marcus Tran - Portfolio",
    description: "Software development, process digitalization and EdTech.",
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Marcus Tran - Portfolio",
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: `${profile.legalName} (${profile.preferredName})`,
  url: "https://marcus-journey.vercel.app",
  email: `mailto:${profile.email}`,
  telephone: profile.phoneDisplay,
  address: { "@type": "PostalAddress", addressLocality: "Hải Phòng", addressCountry: "VN" },
  sameAs: [profile.github],
  jobTitle: "Software Developer",
  knowsAbout: [
    "Production Management",
    "Kaizen",
    "Quality Management",
    "Java",
    "Spring Boot",
    "Vue.js",
    "Software Engineering",
    "Artificial Intelligence in Education",
    "EdTech",
  ],
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{const root=document.documentElement;root.dataset.theme=localStorage.getItem("marcus-theme")==="mono"?"mono":"light";root.lang=location.pathname.split("/")[1]||"vi"}catch{}`,
          }}
        />
      </head>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
