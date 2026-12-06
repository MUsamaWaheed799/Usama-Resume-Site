import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const title = "Muhammad Usama Waheed | Frontend AI Engineer";
const description =
  "Official professional resume of Muhammad Usama Waheed, Frontend AI Engineer and Software Engineering student at NUTECH, showcasing technical skills, internships, projects, achievements, and certifications.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title, description, type: "profile", siteName: "Muhammad Usama Waheed",
    images: [{ url: "/images/profile.jpg", width: 1166, height: 1349, alt: "Muhammad Usama Waheed" }],
  },
  twitter: { card: "summary", title, description, images: ["/images/profile.jpg"] },
};

export const viewport: Viewport = { themeColor: "#0a1c44" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}" }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded focus:bg-page focus:text-fg focus:px-3 focus:py-2">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
