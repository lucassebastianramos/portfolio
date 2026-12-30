"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, Download, Moon, Printer, Sun } from "lucide-react";
import { LiquidGlassSurface } from "@/components/liquid-glass/LiquidGlassSurface";
import { useApp, type Locale } from "@/components/providers/AppProviders";
import { PROFILE } from "@/data/portfolio";

interface CvContent {
  headline: string;
  summary: string;
  sections: {
    experience: string;
    projects: string;
    education: string;
    credentials: string;
    skills: string;
  };
  experience: Array<{
    role: string;
    org: string;
    period: string;
    bullets: string[];
  }>;
  projects: Array<{
    name: string;
    meta: string;
    url?: string;
    urlLabel?: string;
    description: string;
  }>;
  education: Array<{
    degree: string;
    school: string;
    period: string;
  }>;
  credentials: string[];
  skills: Array<{ label: string; value: string }>;
}

const CV_DATA: Record<Locale, CvContent> = {
  es: {
    headline: "Backend, Automatización & Full-Stack Developer · Python · SQL · Cloud (OCI)",
    summary:
      "Técnico en Programación y estudiante de Ingeniería Informática en UADE (1er año completado, graduación est. 2030), certificado en Oracle Cloud Infrastructure (OCI). Experiencia construyendo sistemas full-stack, scripts de automatización en Python/Node.js, análisis y normalización de datos en SQL, integración de APIs e IA aplicada (Gemini API, Spring AI, Prompt Engineering) sobre entornos Linux y Docker.",
    sections: {
      experience: "Experiencia Relevante",
      projects: "Proyectos Técnicos Destacados",
      education: "Educación",
      credentials: "Certificaciones & Reconocimientos",
      skills: "Habilidades Técnicas & Idiomas",
    },
    experience: [
      {
        role: "Representante de Red de Escuelas & Gestión CRM",
        org: "Junior Achievement Argentina · Remoto",
        period: "Feb 2026 – Actualidad",
        bullets: [
          "Gestión operativa de registros, seguimiento de estados y reportes estructurados en Salesforce CRM garantizando trazabilidad e integridad de datos en campañas educativas.",
          "Vinculación institucional directa con directivos y docentes de la red escolar, documentando circuitos operativos y mejoras de seguimiento administrativo.",
        ],
      },
      {
        role: "Desarrollador Web Full-Stack & Consultor Cloud",
        org: "Freelance (Estética Javo · Bulonarg)",
        period: "2024 – Actualidad",
        bullets: [
          "Arquitectura y desarrollo desde cero de plataformas web con TypeScript, React, PostgreSQL/MySQL y Prisma ORM; integración de Mercado Pago SDK y APIs de LLMs.",
          "Implementación de medición Server-Side (Cloudflare Tag Gateway & DNS) y despliegue productivo sobre Oracle Cloud Infrastructure (OCI) corriendo Ubuntu Server.",
        ],
      },
      {
        role: "Pasante en Sistemas",
        org: "Municipalidad de Lomas de Zamora (Sec. de Hábitat y Tierras)",
        period: "Sep 2025 – Dic 2025",
        bullets: [
          "Relevamiento de campo con Product Owners municipales (dominio Ley Pierri) y normalización de múltiples planillas Excel individuales hacia PostgreSQL + Prisma ORM (Node.js/TypeScript/React) sobre VM Ubuntu Server.",
        ],
      },
      {
        role: "Administrador de Infraestructura IT",
        org: "E.E.S.T. N°7 \"Manuel Sadosky\" · Banfield",
        period: "Oct 2023 – Dic 2025",
        bullets: [
          "Administración de servidores Windows Server 2025 y Ubuntu Server, contenedores Docker, bases de datos PostgreSQL y gestión del dominio institucional tecnica7ldz.edu.ar vía Cloudflare.",
        ],
      },
    ],
    projects: [
      {
        name: "Timbrarg · UrGrowUp (Smart Doorbell SaaS)",
        meta: "TypeScript · React · Node 20 · WebRTC · Socket.io · PostgreSQL 16 · Docker",
        url: "https://github.com/lucassebastianramos/URGROWTHPARTNER",
        urlLabel: "github.com/lucassebastianramos/URGROWTHPARTNER",
        description:
          "Intercomunicador QR multi-unidad con video WebRTC en vivo, audio P2P bidireccional, alertas instantáneas vía Telegram Bot API y despliegue en Docker + Cloudflare Tunnel.",
      },
      {
        name: "Plataforma Web Oficial — E.E.S.T. N°7",
        meta: "TypeScript · React · Express · Prisma · Gemini API · Nginx · Docker",
        url: "https://www.tecnica7ldz.edu.ar/",
        urlLabel: "tecnica7ldz.edu.ar",
        description:
          "Portal institucional en producción con autenticación JWT, PostgreSQL, asistente con Google Gemini API y proxy inverso Nginx bajo Cloudflare DNS.",
      },
      {
        name: "Motor de Automatización & Agente Operativo (Proyecto Personal)",
        meta: "Python · asyncio · Playwright · CLI / Dry-Run · CSV / Excel",
        description:
          "Agente asíncrono en Python (+1.500 líneas) con modo dry-run, ejecución unitaria de pruebas, normalización de datos de contacto, logs estructurados y exportación a reportes CSV/Excel.",
      },
    ],
    education: [
      {
        degree: "Ingeniería Informática (1er año completado)",
        school: "Universidad Argentina de la Empresa (UADE) · Graduación est. Nov 2030",
        period: "2026 – 2030",
      },
      {
        degree: "Técnico en Programación",
        school: "Escuela de Educación Secundaria Técnica N°7 \"Manuel Sadosky\" (Banfield)",
        period: "2019 – 2025 (Graduado)",
      },
      {
        degree: "Profesorado de Instrumento (Piano & Canto)",
        school: "Conservatorio de Música Clásica Julián Aguirre",
        period: "2022 – En curso",
      },
    ],
    credentials: [
      "Oracle Cloud Infrastructure 2025 Certified Foundations Associate (Oracle, Nov 2025 – Nov 2027)",
      "Premio Nacional al Alumno Secundario Destacado 2025 (Santander Open Academy)",
      "Oracle Next Education (ONE) Tech Advanced & Back End G8 · Mentor Discover Data (Oracle, 2023–2025)",
      "Mastering the Art of Prompting (IBM, Jun 2026) · Latam G8 Hackathon Certificate (Ene 2026)",
    ],
    skills: [
      {
        label: "Lenguajes & Frameworks",
        value: "TypeScript, Java (Spring Boot), JavaScript, Python, C# (.NET/Blazor), PHP, Node.js, Express, React, Next.js, Tailwind CSS",
      },
      {
        label: "Cloud, Linux & Infra",
        value: "Oracle Cloud (OCI), Ubuntu & Fedora Server, Windows Server 2025, Docker, Nginx, Cloudflare (DNS, Tunnel, Tag Gateway), Git",
      },
      {
        label: "Datos, SQL & IA Aplicada",
        value: "SQL (PostgreSQL, MySQL, SQL Server), Pandas, Scikit-learn, Excel / CSV, Oracle Analytics Cloud, Prompt Engineering (IBM), Gemini API, Spring AI, Salesforce CRM",
      },
      {
        label: "Arquitectura & Idiomas",
        value: "Clean Architecture, SOLID, REST APIs, Scrum · Español (Nativo) · Inglés B2 (Upper-Intermediate — Professional Working Proficiency)",
      },
    ],
  },
  en: {
    headline: "Backend, Automation & Full-Stack Developer · Python · SQL · Cloud (OCI)",
    summary:
      "Technical Programmer and Computer Engineering student at UADE (1st year completed, est. graduation Nov 2030), certified in Oracle Cloud Infrastructure (OCI). Experienced in full-stack systems, Python/Node.js automation scripts, SQL data analysis & normalization, REST APIs, applied AI (Gemini API, Spring AI, IBM Prompting), and Linux/Docker infrastructure.",
    sections: {
      experience: "Relevant Experience",
      projects: "Selected Engineering Projects",
      education: "Education",
      credentials: "Certifications & Honors",
      skills: "Technical Skills & Languages",
    },
    experience: [
      {
        role: "School Network Representative & CRM Operations",
        org: "Junior Achievement Argentina · Remote",
        period: "Feb 2026 – Present",
        bullets: [
          "Managed operational records, status tracking, and structured reporting in Salesforce CRM ensuring data hygiene and traceability across educational campaigns.",
          "Led direct institutional coordination with school principals and educators while documenting administrative workflows and reporting improvements.",
        ],
      },
      {
        role: "Full-Stack Web Developer & Cloud Consultant",
        org: "Freelance (Estética Javo · Bulonarg)",
        period: "2024 – Present",
        bullets: [
          "Architected and delivered full-stack web platforms from scratch using TypeScript, React, PostgreSQL/MySQL, and Prisma ORM with Mercado Pago SDK and LLM API integrations.",
          "Implemented Cloudflare Tag Gateway Server-Side Tracking & DNS and managed production deployments on Oracle Cloud Infrastructure (OCI) over Ubuntu Server.",
        ],
      },
      {
        role: "Software Systems Intern",
        org: "Municipality of Lomas de Zamora (Housing & Land Secretariat)",
        period: "Sep 2025 – Dec 2025",
        bullets: [
          "Field discovery with municipal Product Owners (Ley Pierri domain) and normalization of siloed per-employee Excel spreadsheets into PostgreSQL + Prisma ORM (Node.js/TypeScript/React) on Ubuntu Server VMs.",
        ],
      },
      {
        role: "IT Infrastructure Administrator",
        org: "E.E.S.T. No. 7 \"Manuel Sadosky\" · Banfield",
        period: "Oct 2023 – Dec 2025",
        bullets: [
          "Administered hybrid Windows Server 2025 and Ubuntu Server infrastructure, Docker containers, PostgreSQL databases, and the tecnica7ldz.edu.ar domain on Cloudflare.",
        ],
      },
    ],
    projects: [
      {
        name: "Timbrarg · UrGrowUp (Smart Doorbell SaaS)",
        meta: "TypeScript · React · Node 20 · WebRTC · Socket.io · PostgreSQL 16 · Docker",
        url: "https://github.com/lucassebastianramos/URGROWTHPARTNER",
        urlLabel: "github.com/lucassebastianramos/URGROWTHPARTNER",
        description:
          "Multi-unit QR smart intercom with live one-way visitor WebRTC video, bidirectional P2P audio, instant Telegram Bot API alerts, Docker, and Cloudflare Tunnel.",
      },
      {
        name: "Official School Platform — E.E.S.T. No. 7",
        meta: "TypeScript · React · Express · Prisma · Gemini API · Nginx · Docker",
        url: "https://www.tecnica7ldz.edu.ar/",
        urlLabel: "tecnica7ldz.edu.ar",
        description:
          "Production institutional web application featuring JWT auth, PostgreSQL persistence, Google Gemini API integration, and Docker behind Nginx reverse proxy.",
      },
      {
        name: "Async Workflow & Automation Agent (Personal Tooling)",
        meta: "Python · asyncio · Playwright · CLI / Dry-Run · CSV / Excel",
        description:
          "Async Python agent (1,500+ LOC) featuring dry-run auditing mode, targeted test runs, automated contact data normalization, structured execution logs, and CSV/Excel reporting.",
      },
    ],
    education: [
      {
        degree: "B.S. in Computer Engineering (1st year completed)",
        school: "Universidad Argentina de la Empresa (UADE) · Est. Graduation Nov 2030",
        period: "2026 – 2030",
      },
      {
        degree: "Technical Degree in Programming",
        school: "Technical Secondary School No. 7 \"Manuel Sadosky\" (Banfield)",
        period: "2019 – 2025 (Graduated)",
      },
      {
        degree: "Classical Music Teaching Degree (Piano & Voice)",
        school: "Conservatorio de Música Clásica Julián Aguirre",
        period: "2022 – Present",
      },
    ],
    credentials: [
      "Oracle Cloud Infrastructure 2025 Certified Foundations Associate (Oracle, Nov 2025 – Nov 2027)",
      "National Outstanding High School Student Award 2025 (Santander Open Academy)",
      "Oracle Next Education (ONE) Tech Advanced & Back End G8 · Discover Data Mentor (Oracle, 2023–2025)",
      "Mastering the Art of Prompting (IBM, Jun 2026) · Latam G8 Hackathon Certificate (Jan 2026)",
    ],
    skills: [
      {
        label: "Languages & Frameworks",
        value: "TypeScript, Java (Spring Boot), JavaScript, Python, C# (.NET/Blazor), PHP, Node.js, Express, React, Next.js, Tailwind CSS",
      },
      {
        label: "Cloud, Linux & Infra",
        value: "Oracle Cloud (OCI), Ubuntu & Fedora Server, Windows Server 2025, Docker, Nginx, Cloudflare (DNS, Tunnel, Tag Gateway), Git",
      },
      {
        label: "Data, SQL & Applied AI",
        value: "SQL (PostgreSQL, MySQL, SQL Server), Pandas, Scikit-learn, Excel / CSV, Oracle Analytics Cloud, Prompt Engineering (IBM), Gemini API, Spring AI, Salesforce CRM",
      },
      {
        label: "Architecture & Languages",
        value: "Clean Architecture, SOLID, REST APIs, Scrum · Spanish (Native) · English B2 (Upper-Intermediate — Professional Working Proficiency)",
      },
    ],
  },
};

export function ResumeDocument() {
  const { locale, setLocale, theme, toggleTheme } = useApp();

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get("lang");
    if (qLang === "en" || qLang === "es") {
      setLocale(qLang);
    }
  }, [setLocale]);

  const data = CV_DATA[locale];
  const staticPdfHref =
    locale === "es"
      ? "/CV-Lucas-Sebastian-Ramos-ES.pdf"
      : "/CV-Lucas-Sebastian-Ramos-EN.pdf";

  return (
    <div className="min-h-screen bg-canvas pb-16 pt-24 print:bg-white print:p-0">
      {/* Floating Apple Liquid Glass Control Bar (hidden in print/PDF) */}
      <div className="no-print pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4">
        <LiquidGlassSurface
          variant="dock"
          radius={999}
          bezelWidth={14}
          className="pointer-events-auto w-full max-w-[794px]"
        >
          <div className="flex h-13 items-center justify-between gap-2 px-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-black/5 hover:text-ink dark:hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span>{locale === "es" ? "Volver al portfolio" : "Back to portfolio"}</span>
            </Link>

            <div className="flex items-center gap-2">
              {/* ES / EN Switcher */}
              <div
                role="group"
                aria-label="CV language"
                className="relative flex items-center rounded-full border border-hairline bg-black/[0.03] p-0.5 dark:bg-white/[0.05]"
              >
                {(["es", "en"] as const).map((code) => {
                  const active = locale === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLocale(code)}
                      className={`relative cursor-pointer rounded-full px-2.5 py-1 font-mono text-[11px] font-medium uppercase transition-colors ${
                        active ? "text-ink" : "text-ink-tertiary hover:text-ink"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="cv-lang-pill"
                          transition={{ type: "spring", stiffness: 500, damping: 36 }}
                          className="absolute inset-0 -z-10 rounded-full"
                          style={{
                            backgroundColor: "var(--glass-pill-active)",
                            boxShadow: "var(--glass-pill-shadow)",
                          }}
                        />
                      )}
                      {code}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink/85 hover:bg-black/6 hover:text-ink dark:hover:bg-white/12"
              >
                {theme === "light" ? (
                  <Moon className="h-3.5 w-3.5" strokeWidth={1.75} />
                ) : (
                  <Sun className="h-3.5 w-3.5" strokeWidth={1.75} />
                )}
              </button>

              <a
                href={staticPdfHref}
                download
                className="hidden h-8 items-center gap-1.5 rounded-full border border-hairline bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-ink-tertiary sm:inline-flex"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>PDF</span>
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-accent px-3.5 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                <Printer className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>{locale === "es" ? "Imprimir / PDF" : "Print / PDF"}</span>
              </button>
            </div>
          </div>
        </LiquidGlassSurface>
      </div>

      {/* Helper caption above paper */}
      <p className="no-print mx-auto mb-4 max-w-[794px] px-4 text-center font-mono text-[11px] text-ink-tertiary">
        {locale === "es"
          ? "CV ATS optimizado a exactamente 1 hoja A4 · Enlaces clickeables · Listo para exportar a PDF"
          : "ATS-optimized single-page A4 resume · Clickable links · Ready for clean PDF export"}
      </p>

      {/* Single-Page A4 Paper Sheet (always crisp white paper for print fidelity) */}
      <article className="cv-sheet mx-auto w-full max-w-[794px] rounded-[18px] border border-hairline bg-white px-7 py-8 text-[#111214] shadow-[0_18px_50px_-24px_rgba(17,18,20,0.22)] sm:px-11 sm:py-10 print:max-w-none">
        {/* Header */}
        <header className="border-b border-[#111214]/15 pb-3.5">
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <h1 className="text-[22px] font-bold tracking-[-0.025em] text-[#111214]">
              {PROFILE.name.toUpperCase()}
            </h1>
            <span className="font-mono text-[10.5px] text-[#4E525A]">
              {PROFILE.cvLocation}
            </span>
          </div>
          <p className="mt-0.5 text-[12px] font-semibold text-[#0066CC]">
            {data.headline}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-mono text-[8.6px] text-[#4E525A]">
            <a href={`mailto:${PROFILE.email}`} className="whitespace-nowrap hover:text-[#0066CC] hover:underline">
              {PROFILE.email}
            </a>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">{PROFILE.phone}</span>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap text-[#0066CC] hover:underline"
            >
              {PROFILE.portfolioLabel}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap hover:text-[#0066CC] hover:underline"
            >
              {PROFILE.linkedinLabel}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap hover:text-[#0066CC] hover:underline"
            >
              {PROFILE.githubLabel}
            </a>
          </div>
        </header>

        {/* Executive Summary */}
        <p className="mt-3 text-[10.8px] leading-[1.48] text-[#2F333B]">{data.summary}</p>

        {/* Experience */}
        <section className="mt-3.5">
          <h2 className="border-b border-[#111214]/15 pb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#111214]">
            {data.sections.experience}
          </h2>
          <div className="mt-2 space-y-2.5">
            {data.experience.map((job) => (
              <div key={job.role}>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[11.2px] font-semibold text-[#111214]">
                    {job.role}{" "}
                    <span className="font-normal text-[#4E525A]">— {job.org}</span>
                  </p>
                  <span className="shrink-0 font-mono text-[9.8px] text-[#4E525A]">
                    {job.period}
                  </span>
                </div>
                <ul className="mt-1 space-y-0.5 pl-3.5">
                  {job.bullets.map((b) => (
                    <li
                      key={b}
                      className="list-disc text-[10.3px] leading-[1.42] text-[#2F333B]"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="mt-3.5">
          <h2 className="border-b border-[#111214]/15 pb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#111214]">
            {data.sections.projects}
          </h2>
          <div className="mt-2 space-y-2">
            {data.projects.map((proj) => (
              <div key={proj.name}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <p className="text-[11px] font-semibold text-[#111214]">
                    {proj.name}
                    {proj.url && proj.urlLabel && (
                      <>
                        {" · "}
                        <a
                          href={proj.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[9.5px] font-normal text-[#0066CC] hover:underline"
                        >
                          {proj.urlLabel}
                        </a>
                      </>
                    )}
                  </p>
                  <span className="font-mono text-[9.2px] text-[#5C616B]">{proj.meta}</span>
                </div>
                <p className="mt-0.5 text-[10.2px] leading-[1.4] text-[#2F333B]">
                  {proj.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Credentials 2-col compact footer */}
        <div className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-12">
          <section className="sm:col-span-6">
            <h2 className="border-b border-[#111214]/15 pb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#111214]">
              {data.sections.education}
            </h2>
            <div className="mt-2 space-y-1.5">
              {data.education.map((edu) => (
                <div key={edu.degree}>
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-[10.6px] font-semibold text-[#111214]">
                      {edu.degree}
                    </p>
                    <span className="shrink-0 font-mono text-[9.2px] text-[#5C616B]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-[9.8px] text-[#4E525A]">{edu.school}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="sm:col-span-6">
            <h2 className="border-b border-[#111214]/15 pb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#111214]">
              {data.sections.credentials}
            </h2>
            <ul className="mt-2 space-y-1 pl-3.5">
              {data.credentials.map((cred) => (
                <li
                  key={cred}
                  className="list-disc text-[9.9px] leading-[1.38] text-[#2F333B]"
                >
                  {cred}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Technical Skills & Languages */}
        <section className="mt-3.5">
          <h2 className="border-b border-[#111214]/15 pb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#111214]">
            {data.sections.skills}
          </h2>
          <div className="mt-1.5 space-y-1">
            {data.skills.map((row) => (
              <p key={row.label} className="text-[10.1px] leading-[1.4] text-[#2F333B]">
                <span className="font-semibold text-[#111214]">{row.label}: </span>
                {row.value}
              </p>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
