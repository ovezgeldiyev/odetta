import type { Metadata } from "next";
import "@/assets/css/main.scss";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
export const viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
};
export const metadata: Metadata = {
  title: {
    default: "Odetta247 | Your trusted payroll partner",
    template: "Odetta247 | Your trusted payroll partner",
  },
  description:
    "Delivering accurate, reliable, and seamless payroll solutions so you can focus on what matters.",
  keywords: ["Detta247", "Pay query", "Payments", "Fragmentation"],
  icons: {
    icon: "./favicon/favicon.ico",
    shortcut: "/favicon/favicon-32x32.png",
    apple: "/favicon/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    url: "https://odetta.vercel.app/",
    title: "Your trusted payroll partner",
    description:
      "Delivering accurate, reliable, and seamless payroll solutions so you can focus on what matters.",
    siteName: "Detta247",
    images: [
      {
        url: "https://odetta.vercel.app/dash.webp",
        width: 1200,
        height: 630,
        alt: "Detta247",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Your trusted payroll partner",
    description:
      "Delivering accurate, reliable, and seamless payroll solutions so you can focus on what matters.",
    images: "https://odetta.vercel.app/dash.webp",
  },
  metadataBase: new URL("https://odetta.vercel.app/"),
  alternates: {
    canonical: "https://odetta.vercel.app/",
  },
  other: {
    "color-scheme": "dark only",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head></head>
      <body>
        <div className="layout">
          <Header />
          <main className="main">
            {children}
            <Footer />
          </main>
          <div id="popups"></div>
        </div>
      </body>
    </html>
  );
}
