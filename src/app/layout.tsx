import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Navbar from "@/components/sahel/Navbar";
import Footer from "@/components/sahel/Footer";
import ScrollToTop from "@/components/sahel/ScrollToTop";
import PageTransition from "@/components/sahel/PageTransition";
import { ThemeProvider } from "next-themes";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Sahel Studio | Production Audiovisuelle à Bamako",
    template: "%s | Sahel Studio",
  },
  description:
    "Les pros de la prod audiovisuelle. Production audiovisuelle, identité visuelle et communication digitale à Bamako, Mali.",
  keywords: [
    "Sahel Studio",
    "production audiovisuelle",
    "Bamako",
    "Mali",
    "identité visuelle",
    "communication digitale",
    "motion design",
    "film institutionnel",
  ],
  icons: {
    icon: "/images/favicon.png",
  },
  openGraph: {
    title: "Sahel Studio | Production Audiovisuelle à Bamako",
    description:
      "Les pros de la prod audiovisuelle. Production audiovisuelle, identité visuelle et communication digitale à Bamako, Mali.",
    siteName: "Sahel Studio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} antialiased bg-background text-foreground`}
        style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
        }}
        suppressHydrationWarning
      >
        <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark" enableSystem={false}>
          <Navbar />
          <div className="min-h-screen flex flex-col">
            <main className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
          </div>
          <ScrollToTop />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
