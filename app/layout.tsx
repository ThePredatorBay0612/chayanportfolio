import type { Metadata } from "next";
import { Inter, Libre_Caslon_Text } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const sans = Inter({ variable: "--font-sans", subsets: ["latin"] });
const serif = Libre_Caslon_Text({ variable: "--font-serif", subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"] });

const title = "Chayan D. | Go-to-market, product, growth and sales";
const description = "Ivey MBA candidate and former software engineer with 4+ years in fintech and B2B technology, across go-to-market, product, growth and sales.";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const image = `${protocol}://${host}/og.png`;
  return { title, description, openGraph: { title, description, type: "website", images: [{ url: image, width: 1200, height: 630, alt: title }] }, twitter: { card: "summary_large_image", title, description, images: [image] } };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${sans.variable} ${serif.variable}`}>{children}</body></html>;
}
