import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://multiopportunities.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "MultiOpportunities — Global Scholarships, Internships, Fellowships & Visas", template: "%s | MultiOpportunities" },
  description: "Discover scholarships, internships, fellowships, visas, summits, conferences, youth, exchange and travel programs worldwide with eligibility, funding, deadlines and step-by-step application guidance.",
  applicationName: "MultiOpportunities",
  openGraph: {
    type: "website",
    siteName: "MultiOpportunities",
    title: "MultiOpportunities — Find Global Opportunities",
    description: "Explore global scholarships, internships, fellowships, exchanges and youth programmes with clear application guidance.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "MultiOpportunities — Find Global Opportunities",
    description: "Explore global scholarships, internships, fellowships, exchanges and youth programmes with clear application guidance.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-paper text-ink antialiased">
        <Navbar />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-E7EFH5HMR8" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag("js", new Date());
            gtag("config", "G-E7EFH5HMR8");
          `}
        </Script>
        <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-24">{children}</main>
        <footer className="panel-mesh grain relative">
          <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 text-sm text-blue-100 md:grid-cols-4">
            <div className="md:col-span-2">
              <Link href="/" className="text-xl font-extrabold text-white">Multi<span className="text-teal-300">Opportunities</span></Link>
              <p className="mt-3 max-w-md leading-relaxed">An independent directory of global education, career and youth opportunities. Details and dates can change — always confirm eligibility, costs and deadlines with the official organiser before applying.</p>
            </div>
            <div>
              <p className="mb-3 font-bold text-white">Explore</p>
              <ul className="space-y-2">
                <li><Link href="/opportunities" className="hover:text-white">All opportunities</Link></li>
                <li><Link href="/opportunities?funding=fully_funded" className="hover:text-white">Fully funded</Link></li>
                <li><Link href="/opportunities?status=closing_soon" className="hover:text-white">Closing soon</Link></li>
                <li><Link href="/upcoming" className="hover:text-white">Upcoming</Link></li>
                <li><Link href="/countries" className="hover:text-white">Browse by country</Link></li>
              </ul>
            </div>
            <div>
              <p className="mb-3 font-bold text-white">About & Policies</p>
              <ul className="space-y-2">
                <li><Link href="/about" className="hover:text-white">About us</Link></li>
                <li><Link href="/guides" className="hover:text-white">Application guides</Link></li>
                <li><Link href="/editorial-policy" className="hover:text-white">Editorial policy</Link></li>
                <li><Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link></li>
                <li><Link href="/terms" className="hover:text-white">Terms of use</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact & corrections</Link></li>
              </ul>
            </div>
          </div>
          <div className="relative z-10 border-t border-white/10 px-4 py-5 text-center text-xs text-blue-200">© {new Date().getFullYear()} MultiOpportunities. Independent information directory; not an official programme provider.</div>
        </footer>
      </body>
    </html>
  );
}