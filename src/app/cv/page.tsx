import type { Metadata } from "next";
import { ResumeDocument } from "@/components/cv/ResumeDocument";

export const metadata: Metadata = {
  title: "CV — Lucas Sebastián Ramos | Backend, Full-Stack & Cloud",
  description:
    "Currículum ATS de 1 página (ES/EN) de Lucas Sebastián Ramos — Técnico en Programación, Ingeniería Informática (UADE) y Oracle OCI Certified.",
};

export default function CvPage() {
  return <ResumeDocument />;
}
