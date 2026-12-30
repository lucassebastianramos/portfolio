import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lucassramos.codekatzen.dev"),
  title: "Lucas Sebastián Ramos — Backend, Full-Stack & Cloud Engineer",
  description:
    "Técnico en Programación, estudiante de Ingeniería Informática (UADE) y Oracle Cloud Infrastructure Certified. Sistemas en producción, automatización en Python/Node.js, SQL, IA aplicada y Linux/Cloud.",
  authors: [{ name: "Lucas Sebastián Ramos", url: "https://lucassramos.codekatzen.dev" }],
  alternates: {
    canonical: "https://lucassramos.codekatzen.dev",
  },
  keywords: [
    "Lucas Sebastián Ramos",
    "Backend Developer",
    "Full-Stack Developer",
    "Python",
    "TypeScript",
    "Java Spring Boot",
    "React",
    "Next.js",
    "Oracle Cloud Infrastructure",
    "PostgreSQL",
    "Docker",
    "Linux",
    "UADE",
    "Buenos Aires",
  ],
  openGraph: {
    title: "Lucas Sebastián Ramos — Software Systems & Cloud Engineering",
    description:
      "Backend, Automation & Full-Stack Developer · Oracle OCI Certified · Ingeniería Informática (UADE).",
    url: "https://lucassramos.codekatzen.dev",
    siteName: "Lucas Sebastián Ramos",
    type: "website",
    locale: "es_AR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lucas Sebastián Ramos — Backend, Full-Stack & Cloud",
    description:
      "Sistemas en producción, automatización Python/Node.js, SQL, IA aplicada y Linux/OCI.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0b0d" },
  ],
};

const themeInitScript = `
(() => {
  try {
    const t = localStorage.getItem("lsr-theme");
    const theme = t === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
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
      className={`${plusJakartaSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full bg-canvas text-ink selection:bg-accent selection:text-white">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
