import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const title = "Lucas Sebastián Ramos | Desarrollador backend y full-stack";
const description =
  "Desarrollo sistemas web con TypeScript, React, Node.js, Python y PostgreSQL. Técnico en Programación, estudiante de Ingeniería Informática en UADE y certificado en Oracle Cloud.";

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.portfolioUrl),
  title,
  description,
  authors: [{ name: PROFILE.name, url: PROFILE.portfolioUrl }],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: PROFILE.name,
    type: "website",
    locale: "es_AR",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f7f7f5",
};

const themeInitScript = `
(() => {
  try {
    const t = localStorage.getItem("lsr-theme");
    const theme = t === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "en" || q === "es") localStorage.setItem("lsr-locale", q);
    const l = localStorage.getItem("lsr-locale");
    if (l === "en" || l === "es") document.documentElement.lang = l;
  } catch {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-theme="light"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full bg-canvas text-ink">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
