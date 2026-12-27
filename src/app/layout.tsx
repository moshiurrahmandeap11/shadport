import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/Navbar/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import { Providers } from "./providers";
import { Toaster } from "react-hot-toast";
import PageTransition from "@/components/PageTransition";
import { HydrationGuard } from "@/components/HydrationGuard";
import Script from 'next/script';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://moshiur.pro"),
  title: {
    default: "Moshiur Rahman DEAP | Full Stack & AI Engineer",
    template: "%s | Moshiur Rahman DEAP",
  },
  description:
    "Moshiur Rahman DEAP is a Full Stack & AI Engineer at AviroSoft, based in Dhaka, Bangladesh—building Next.js, TypeScript, Node.js, PostgreSQL & AI apps.",
  icons: {
    icon: "/favicon.ico",
    apple: "/profile.png",
  },
  keywords: [
    "moshiur rahman",
    "moshiur rahman deap",
    "moshiur deap",
    "avirosoft",
    "full stack and ai engineer",
    "full stack developer dhaka",
    "full stack developer bangladesh",
    "next js developer bangladesh",
    "react js developer bangladesh",
    "node js developer bangladesh",
    "typescript developer",
    "postgresql developer",
    "prisma developer",
    "ai & llm integration",
    "mern stack developer bangladesh",
    "hire developer bangladesh",
    "freelance developer bangladesh",
    "web developer bangladesh",
    "software engineer bangladesh",
    "frontend developer bangladesh",
    "backend developer bangladesh",
    "mongodb developer",
    "express js developer",
    "tailwind css developer",
    "full stack web developer",
    "javascript developer bangladesh",
    "remote developer bangladesh",
    "full stack engineer bangladesh",
    "web application developer",
    "custom web development",
    "ecommerce developer bangladesh",
    "saas developer bangladesh",
  ],
  authors: [
    { name: "Moshiur Rahman", url: "https://moshiur.pro" },
    { name: "Moshiur Rahman DEAP", url: "https://moshiur.pro" },
  ],
  creator: "Moshiur Rahman DEAP",
  publisher: "Moshiur Rahman DEAP",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://moshiur.pro",
    siteName: "Moshiur Rahman DEAP — Full Stack & AI Engineer",
    title: "Moshiur Rahman DEAP | Full Stack & AI Engineer",
    description:
      "Moshiur Rahman DEAP is a Full Stack & AI Engineer at AviroSoft, based in Dhaka, Bangladesh—building Next.js, TypeScript, Node.js, PostgreSQL & AI apps.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Moshiur Rahman DEAP — Full Stack & AI Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@__moshiur",
    title: "Moshiur Rahman DEAP | Full Stack & AI Engineer",
    description:
      "Moshiur Rahman DEAP is a Full Stack & AI Engineer at AviroSoft, based in Dhaka, Bangladesh—building Next.js, TypeScript, Node.js, PostgreSQL & AI apps.",
    images: ["/twitter-image"],
    creator: "@__moshiur",
  },
  alternates: {
    canonical: "https://moshiur.pro",
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  category: "technology",
  classification: "Web Development Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": "https://moshiur.pro/#person",
                  name: "Moshiur Rahman DEAP",
                  alternateName: [
                    "Moshiur Rahman Deap",
                    "Moshiur Deap",
                    "Moshiur Rahman",
                  ],
                  url: "https://moshiur.pro",
                  image: "https://moshiur.pro/images/moshiur-portrait.jpg",
                  jobTitle: "Full Stack & AI Engineer",
                  description:
                    "Moshiur Rahman DEAP is a Full Stack & AI Engineer at AviroSoft based in Dhaka, Bangladesh specializing in Next.js, React, TypeScript, Node.js, PostgreSQL, and AI & LLM Integration.",
                  knowsAbout: [
                    "Next.js",
                    "React.js",
                    "TypeScript",
                    "Node.js",
                    "PostgreSQL",
                    "Prisma",
                    "MongoDB",
                    "Express.js",
                    "Tailwind CSS",
                    "AI & LLM Integration",
                    "Full Stack Development",
                    "Web Development",
                    "MERN Stack",
                    "JavaScript",
                    "Frontend Development",
                    "Backend Development",
                  ],
                  sameAs: [
                    "https://www.linkedin.com/in/moshiurrahmandeap",
                    "https://github.com/moshiurrahmandeap11",
                    "https://www.fiverr.com/moshiurrahman67",
                    "https://x.com/__moshiur",
                    "https://instagram.com/__moshiur.rahman.deap",
                    "https://dev.to/moshiurrahmandeap",
                    "https://hashnode.com/@moshiurrahmandeap",
                  ],
                  worksFor: {
                    "@type": "Organization",
                    name: "AviroSoft",
                  },
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Dhaka",
                    addressCountry: "BD",
                  },
                },
                {
                  "@type": "ProfessionalService",
                  "@id": "https://moshiur.pro/#service",
                  name: "Moshiur Rahman DEAP — Web & Software Development",
                  url: "https://moshiur.pro",
                  image: "https://moshiur.pro/opengraph-image",
                  description:
                    "Custom web application and software development services in Bangladesh and worldwide using Next.js, React, TypeScript, Node.js, PostgreSQL, and AI.",
                  provider: {
                    "@id": "https://moshiur.pro/#person",
                  },
                  areaServed: ["Bangladesh", "Worldwide"],
                  serviceType: [
                    "Full Stack Web Development",
                    "Custom Software Development",
                    "Next.js & React Development",
                    "AI & LLM Integration",
                  ],
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Dhaka",
                    addressCountry: "BD",
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": "https://moshiur.pro/#website",
                  url: "https://moshiur.pro",
                  name: "Moshiur Rahman DEAP — Full Stack & AI Engineer",
                  description:
                    "Portfolio and technical blog of Moshiur Rahman DEAP, a Full Stack & AI Engineer at AviroSoft based in Dhaka, Bangladesh building Next.js, React, TypeScript, Node.js, and PostgreSQL applications.",
                  publisher: {
                    "@id": "https://moshiur.pro/#person",
                  },
                  potentialAction: {
                    "@type": "SearchAction",
                    target: {
                      "@type": "EntryPoint",
                      urlTemplate: "https://blogs.moshiur.pro/?s={search_term_string}",
                    },
                    "query-input": "required name=search_term_string",
                  },
                },
                {
                  "@type": "WebPage",
                  "@id": "https://moshiur.pro/#webpage",
                  url: "https://moshiur.pro",
                  name: "Moshiur Rahman DEAP | Full Stack & AI Engineer",
                  isPartOf: {
                    "@id": "https://moshiur.pro/#website",
                  },
                  about: {
                    "@id": "https://moshiur.pro/#person",
                  },
                  primaryImageOfPage: {
                    "@type": "ImageObject",
                    url: "https://moshiur.pro/opengraph-image",
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        {/* Skip to content link for accessibility */}
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <Providers>
          <SmoothScroll>
            <HydrationGuard>
              <Navbar />
            </HydrationGuard>
            <main id="main-content">
              <PageTransition>{children}</PageTransition>
            </main>
            <Toaster
              position="bottom-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: "#111827",
                  color: "#ffffff",
                  border: "1px solid #374151",
                  borderRadius: "12px",
                  padding: "12px 16px",
                  fontSize: "14px",
                },
                success: {
                  iconTheme: {
                    primary: "#22c55e",
                    secondary: "#111827",
                  },
                },
                error: {
                  iconTheme: {
                    primary: "#ef4444",
                    secondary: "#111827",
                  },
                },
              }}
            />
          </SmoothScroll>
        </Providers>
        <Script
          src="https://api.labtoai.com/widget.js"
          data-api-key="aiw_live_37164973bbf7d67b267e8dc7d9e9f0da58d97a3d5ad7478e"
          strategy="afterInteractive"
        />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(process.env.NEXT_PUBLIC_GA_ID)}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${JSON.stringify(process.env.NEXT_PUBLIC_GA_ID)});`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
