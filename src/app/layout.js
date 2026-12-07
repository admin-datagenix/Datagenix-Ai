import "./globals.css";
import Navbar from "@/Components/Layout/Navbar";
import Footer from "@/Components/Layout/Footer";
import ToastProvider from "@/Components/corporate/ToastProvider";
import { Analytics } from "@vercel/analytics/next";

export const metadata = {
  metadataBase: new URL("https://www.datagenix.in"),
  title: {
    default: "Datagenix | Engineering Intelligent Solutions",
    template: "%s | Datagenix",
  },
  description:
    "Datagenix transforms business challenges into intelligent digital solutions through AI, software development, automation, IoT and advanced technologies.",
  openGraph: {
    type: "website",
    siteName: "Datagenix",
    title: "Datagenix | Engineering Intelligent Solutions",
    description:
      "AI, software development, automation, IoT and digital transformation for businesses and institutions.",
  },
};

export const viewport = {
  themeColor: "#1a0b2e",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sansation:wght@300;400;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-[#f5f3ff] font-sans text-[#1e1b4b]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#9333EA] focus:shadow-lg"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="grow">
          {children}
        </main>
        <Footer />
        <ToastProvider />
        <Analytics />
      </body>
    </html>
  );
}