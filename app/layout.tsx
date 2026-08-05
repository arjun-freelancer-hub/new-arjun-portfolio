import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
export const metadata: Metadata = { metadataBase: new URL(site.url), title: { default: site.title, template: `%s — ${site.name}` }, description: site.description, alternates: { canonical: "/" }, openGraph: { title: site.title, description: site.description, url: site.url, siteName: "Hey Arjun", type: "website" }, twitter: { card: "summary_large_image", title: site.title, description: site.description }, robots: { index: true, follow: true } };
export default function RootLayout({ children }: { children: React.ReactNode }) { const schema = { "@context":"https://schema.org", "@type":"Person", name:site.name, url:site.url, jobTitle:"Full Stack Engineer", description:site.description, sameAs:["https://github.com/", "https://linkedin.com/"] }; return <html lang="en" className="dark"><body className={`${inter.variable} noise font-sans antialiased`}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}} />{children}</body></html>; }
