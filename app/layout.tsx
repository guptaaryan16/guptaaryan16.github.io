import type { Metadata } from "next";
import Link from "next/link";
import { GoogleAnalytics } from "../components/GoogleAnalytics";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aryan Gupta — Inference Engineer",
  description: "Aryan Gupta builds efficient machine learning systems for the edge.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><header className="topbar"><Link className="brand" href="/"><img src="/chip-mark.svg" alt=""/> ARYAN GUPTA</Link><nav><Link href="/">HOME</Link><Link href="/posts/">WRITING</Link><Link href="/about/">ABOUT</Link><a href="https://drive.google.com/uc?export=download&id=11BMSVtti84EIVxoCKAaYxgIa1g2jqvy5" target="_blank" rel="noreferrer">RESUME ↓</a></nav></header>{children}<GoogleAnalytics /></body></html>;
}
