import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "./providers/AuthProvider";

const inter = Inter({ subsets: ["latin"] });

/**
 * URL canonica del sitio. En Vercel se resuelve sola con VERCEL_PROJECT_PRODUCTION_URL;
 * en local se usa NEXT_PUBLIC_SITE_URL.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Prestadero - Préstamos rápidos y fáciles",
    template: "%s | Prestadero",
  },
  description:
    "Somos pioneros en préstamos rápidos y fáciles para todos. Compra en tus marcas favoritas y paga hasta en 24 cuotas, solo con tu celular.",
  keywords: [
    "préstamos en línea",
    "crédito rápido",
    "prestadero",
    "financiación",
    "crédito online Colombia",
  ],
  authors: [{ name: "Prestadero" }],
  creator: "Prestadero",
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: siteUrl,
    siteName: "Prestadero",
    title: "Prestadero - Préstamos rápidos y fáciles",
    description:
      "Préstamos rápidos y seguros. Sin codeudores, sin visitas a oficina: todo online y con desembolso en minutos.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prestadero - Préstamos rápidos y fáciles",
    description: "Préstamos rápidos y seguros, 100% online.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
