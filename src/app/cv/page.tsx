import type { Metadata } from "next";
import { ResumeDocument } from "@/components/cv/ResumeDocument";

const title = "CV de Lucas Sebastián Ramos | Desarrollador backend y full-stack";
const description =
  "Currículum de una página, en español e inglés, con versión en PDF. Experiencia, proyectos, educación y certificaciones.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cv" },
  openGraph: {
    title,
    description,
    url: "/cv",
    type: "profile",
    locale: "es_AR",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
  },
};

export default function CvPage() {
  return <ResumeDocument />;
}
