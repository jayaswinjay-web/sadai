import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { COMPANY } from "@/lib/constants";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: {
    default: `${COMPANY.name} - ${COMPANY.tagline}`,
    template: `%s | ${COMPANY.name}`,
  },
  description: COMPANY.description,
  keywords: [
    "referral platform", "rewards", "cashback", "earn money", "money earning app",
    "RRR Enterprises", "refer and earn", "online earning", "India rewards",
    "financial services", "insurance", "real estate", "legal services",
  ],
  openGraph: {
    title: `${COMPANY.name} - ${COMPANY.tagline}`,
    description: COMPANY.description,
    type: "website",
    locale: "en_IN",
    siteName: COMPANY.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} - ${COMPANY.tagline}`,
    description: COMPANY.description,
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.name,
  description: COMPANY.description,
  url: "https://rrrnexus.com",
  email: COMPANY.email,
  telephone: COMPANY.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "703, RRR Enterprises Tower, BKC",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400051",
    addressCountry: "IN",
  },
  sameAs: Object.values(COMPANY.social),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toaster position="top-right" richColors closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
