import type { Metadata } from "next";
import { IBM_Plex_Mono, Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { GoogleAnalytics } from "../components/GoogleAnalytics";
import { StarkShell } from "../components/StarkShell";
import { getPosts } from "../lib/posts";
import { SITE } from "../lib/site";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.role}`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/chip-mark.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.role}`,
    description: SITE.description,
    images: [{ url: "/android-chrome-192x192.png", width: 192, height: 192, alt: SITE.name }],
  },
  twitter: {
    card: "summary",
    title: `${SITE.name} — ${SITE.role}`,
    description: SITE.description,
    creator: "@g_aryan16",
    images: ["/android-chrome-192x192.png"],
  },
};

const themeInitScript = `
  try {
    var saved = window.localStorage.getItem("theme");
    document.documentElement.dataset.theme = (saved === "light" || saved === "dark") ? saved : "dark";
    var accent = window.localStorage.getItem("ag-accent");
    document.documentElement.dataset.accent = (accent === "ice" || accent === "cobalt" || accent === "sapphire" || accent === "cerulean" || accent === "glacier") ? accent : "cobalt";
  } catch (e) {
    document.documentElement.dataset.theme = "dark";
    document.documentElement.dataset.accent = "cobalt";
  }
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const commandPosts = getPosts().map((post) => ({
    slug: post.slug,
    title: post.title,
    summary: post.summary,
    year: String(new Date(post.date).getFullYear()),
  }));

  return (
    <html
      lang="en"
      data-theme="dark"
      data-accent="cobalt"
      suppressHydrationWarning
      className={`${sourceSerif.variable} ${sourceSans.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <StarkShell posts={commandPosts}>{children}</StarkShell>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
