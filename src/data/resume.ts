import type { Locale } from "@/components/providers/AppProviders";

export interface ResumeContent {
  headline: string;
  summary: string;
  sections: Record<"experience" | "projects" | "education" | "credentials" | "skills", string>;
  experience: Array<{ role: string; org: string; period: string; bullets: string[] }>;
  projects: Array<{ name: string; url?: string; urlLabel?: string; description: string }>;
  education: Array<{ degree: string; school: string; period: string }>;
  credentials: Array<{ name: string; period: string }>;
  skills: Array<{ label: string; value: string }>;
}

export const RESUME: Record<Locale, ResumeContent> = {
  es: {
    headline: "Desarrollador backend y full-stack",
    summary:
      "Técnico en Programación y estudiante de Ingeniería Informática en UADE, con el primer año completo. Desarrollo aplicaciones web con TypeScript, React, Node.js y PostgreSQL, automatizo tareas con Python y administro servidores Linux. Certificado en Oracle Cloud Infrastructure.",
    sections: {
      experience: "Experiencia",
      projects: "Proyectos",
      education: "Educación",
      credentials: "Certificaciones y premios",
      skills: "Habilidades",
    },
    experience: [
      {
        role: "Desarrollador web full-stack",
        org: "Freelance",
        period: "2024 – Actualidad",
        bullets: [
          "Desarrollé el sitio de Estética Javo, con reservas online y cobros por Mercado Pago (React, TypeScript, Express, PostgreSQL).",
          "Desarrollé el catálogo de Bulonarg, que actualiza productos y precios desde planillas CSV y Excel, con un asistente de consultas sobre la API de Gemini.",
          "Configuro y mantengo servidores Ubuntu en Oracle Cloud y el DNS en Cloudflare.",
        ],
      },
      {
        role: "Representante de red de escuelas",
        org: "Junior Achievement Argentina",
        period: "Feb 2026 – Actualidad",
        bullets: [
          "Llevo en Salesforce los registros, estados y reportes de las campañas educativas, y soy el contacto de directivos y docentes.",
        ],
      },
      {
        role: "Pasante en sistemas",
        org: "Municipalidad de Lomas de Zamora",
        period: "Sep 2025 – Dic 2025",
        bullets: [
          "Relevé con el personal de Hábitat y Tierras cómo se tramitaban los expedientes de la Ley Pierri.",
          "Unifiqué en PostgreSQL las planillas de Excel que llevaba cada empleado y desarrollé el sistema interno con React, Node.js y Prisma.",
        ],
      },
      {
        role: "Administrador de infraestructura IT",
        org: "E.E.S.T. N°7 \"Manuel Sadosky\"",
        period: "Oct 2023 – Dic 2025",
        bullets: [
          "Administré servidores Windows Server 2025 y Ubuntu Server, bases PostgreSQL, servicios en Docker y el dominio de la escuela en Cloudflare.",
        ],
      },
    ],
    projects: [
      {
        name: "Timbrarg",
        url: "https://www.urgrowup.com",
        urlLabel: "urgrowup.com",
        description:
          "Timbre QR con videollamada en el navegador y avisos por Telegram. TypeScript, React, Node.js, WebRTC, Socket.io, PostgreSQL y Docker.",
      },
      {
        name: "Sitio oficial de la E.E.S.T. N°7",
        url: "https://www.tecnica7ldz.edu.ar/",
        urlLabel: "tecnica7ldz.edu.ar",
        description:
          "Portal en producción con usuarios (JWT) y un asistente con la API de Gemini. React, Express, PostgreSQL, Prisma, Docker y Nginx.",
      },
      {
        name: "Automatización de carga de datos",
        description:
          "Programa en Python (asyncio, Playwright) que automatiza tareas en sistemas web, con modo de prueba, logs y reportes en CSV.",
      },
    ],
    education: [
      {
        degree: "Ingeniería Informática",
        school: "UADE, primer año completo",
        period: "2026 – 2030 (estimado)",
      },
      {
        degree: "Técnico en Programación",
        school: "E.E.S.T. N°7 \"Manuel Sadosky\", Banfield",
        period: "2019 – 2025",
      },
      {
        degree: "Profesorado de Instrumento, piano y canto",
        school: "Conservatorio Julián Aguirre",
        period: "2022 – En curso",
      },
    ],
    credentials: [
      { name: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate", period: "Nov 2025 – Nov 2027" },
      { name: "Premio Nacional al Alumno Secundario Destacado, Santander Open Academy", period: "2025" },
      { name: "Oracle Next Education, Tech Advanced y Back End (G8)", period: "2025 – 2026" },
      { name: "Mastering the Art of Prompting, IBM", period: "2026" },
    ],
    skills: [
      { label: "Lenguajes", value: "TypeScript, JavaScript, Python, Java, C#, PHP, SQL" },
      { label: "Backend y frontend", value: "Node.js, Express, Spring Boot, .NET, API REST, React, Next.js, Tailwind CSS" },
      { label: "Datos", value: "PostgreSQL, MySQL, SQL Server, Prisma, Pandas, Scikit-learn, Excel" },
      { label: "Infraestructura", value: "Oracle Cloud (OCI), Linux (Ubuntu, Fedora), Windows Server, Docker, Nginx, Cloudflare, Git" },
      { label: "Idiomas", value: "Español nativo, inglés B2, alemán básico" },
    ],
  },
  en: {
    headline: "Backend and full-stack developer",
    summary:
      "Programming technician and Computer Engineering student at UADE, with the first year completed. I build web applications with TypeScript, React, Node.js and PostgreSQL, automate tasks with Python, and manage Linux servers. Oracle Cloud Infrastructure certified.",
    sections: {
      experience: "Experience",
      projects: "Projects",
      education: "Education",
      credentials: "Certifications and awards",
      skills: "Skills",
    },
    experience: [
      {
        role: "Full-stack web developer",
        org: "Freelance",
        period: "2024 – Present",
        bullets: [
          "Built the Estética Javo website, with online booking and Mercado Pago payments (React, TypeScript, Express, PostgreSQL).",
          "Built the Bulonarg catalog, which updates products and prices from CSV and Excel files and includes a product assistant using the Gemini API.",
          "Set up and maintain Ubuntu servers in Oracle Cloud and DNS in Cloudflare.",
        ],
      },
      {
        role: "School network representative",
        org: "Junior Achievement Argentina",
        period: "Feb 2026 – Present",
        bullets: [
          "Keep records, statuses and reports for education campaigns in Salesforce, and act as the contact for principals and teachers.",
        ],
      },
      {
        role: "Systems intern",
        org: "Municipality of Lomas de Zamora",
        period: "Sep 2025 – Dec 2025",
        bullets: [
          "Worked with Housing and Land staff to map how title cases under the Pierri Law were processed.",
          "Merged each clerk's Excel files into PostgreSQL and built the internal system with React, Node.js and Prisma.",
        ],
      },
      {
        role: "IT infrastructure administrator",
        org: "E.E.S.T. No. 7 \"Manuel Sadosky\" (technical school)",
        period: "Oct 2023 – Dec 2025",
        bullets: [
          "Ran Windows Server 2025 and Ubuntu Server machines, PostgreSQL databases, Docker services and the school's domain in Cloudflare.",
        ],
      },
    ],
    projects: [
      {
        name: "Timbrarg",
        url: "https://www.urgrowup.com",
        urlLabel: "urgrowup.com",
        description:
          "QR doorbell with in-browser video calls and Telegram alerts. TypeScript, React, Node.js, WebRTC, Socket.io, PostgreSQL and Docker.",
      },
      {
        name: "E.E.S.T. No. 7 official website",
        url: "https://www.tecnica7ldz.edu.ar/",
        urlLabel: "tecnica7ldz.edu.ar",
        description:
          "School portal in production, with user accounts (JWT) and an assistant using the Gemini API. React, Express, PostgreSQL, Prisma, Docker and Nginx.",
      },
      {
        name: "Data entry automation",
        description:
          "Python program (asyncio, Playwright) that automates work in web systems, with a dry-run mode, logs and CSV reports.",
      },
    ],
    education: [
      {
        degree: "Computer Engineering",
        school: "UADE, first year completed",
        period: "2026 – 2030 (expected)",
      },
      {
        degree: "Programming Technician (technical secondary school)",
        school: "E.E.S.T. No. 7, Banfield",
        period: "2019 – 2025",
      },
      {
        degree: "Music teaching degree, piano and voice",
        school: "Conservatorio Julián Aguirre",
        period: "2022 – Present",
      },
    ],
    credentials: [
      { name: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate", period: "Nov 2025 – Nov 2027" },
      { name: "National Outstanding High School Student Award, Santander Open Academy", period: "2025" },
      { name: "Oracle Next Education, Tech Advanced and Back End (G8)", period: "2025 – 2026" },
      { name: "Mastering the Art of Prompting, IBM", period: "2026" },
    ],
    skills: [
      { label: "Languages", value: "TypeScript, JavaScript, Python, Java, C#, PHP, SQL" },
      { label: "Backend and frontend", value: "Node.js, Express, Spring Boot, .NET, REST APIs, React, Next.js, Tailwind CSS" },
      { label: "Data", value: "PostgreSQL, MySQL, SQL Server, Prisma, Pandas, Scikit-learn, Excel" },
      { label: "Infrastructure", value: "Oracle Cloud (OCI), Linux (Ubuntu, Fedora), Windows Server, Docker, Nginx, Cloudflare, Git" },
      { label: "Spoken languages", value: "Native Spanish, English B2, basic German" },
    ],
  },
};
