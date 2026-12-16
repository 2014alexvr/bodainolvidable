import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const sans = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Boda Inolvidable · Invitaciones digitales cinematográficas · Muy pronto",
  description:
    "Invitaciones de boda digitales con apertura cinematográfica, sello de lacre, lazo de seda y foto raspable. Muy pronto.",
  metadataBase: new URL("https://bodainolvidable.com"),
  openGraph: {
    title: "Boda Inolvidable",
    description: "Invitaciones de boda digitales cinematográficas. Muy pronto.",
    url: "https://bodainolvidable.com",
    siteName: "Boda Inolvidable",
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${serif.variable} ${sans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
