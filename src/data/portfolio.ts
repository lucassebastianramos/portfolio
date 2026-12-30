import type { Locale } from "@/components/providers/AppProviders";

export interface LocalizedText {
  es: string;
  en: string;
}

export type ProjectCategory = "production" | "architecture" | "private";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: LocalizedText;
  year: string;
  category: ProjectCategory;
  featured?: boolean;
  visibility: "public" | "client" | "private";
  organization: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  architecture: LocalizedText;
  highlights: {
    es: string[];
    en: string[];
  };
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  image?: string;
  imageAlt?: LocalizedText;
  diagramNodes: string[];
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  organization: string;
  period: LocalizedText;
  location: LocalizedText;
  tag: LocalizedText;
  bullets: {
    es: string[];
    en: string[];
  };
  stack: string[];
}

export interface TechSpecRow {
  domain: LocalizedText;
  items: string[];
}

export interface CredentialItem {
  title: LocalizedText;
  issuer: string;
  year: string;
  highlight?: boolean;
  verifyUrl?: string;
}

export interface EducationItem {
  degree: LocalizedText;
  institution: string;
  period: LocalizedText;
  note: LocalizedText;
}

export const PROFILE = {
  name: "Lucas Sebastián Ramos",
  shortName: "LSR",
  email: "lucassramos@uade.edu.ar",
  phone: "(11) 3586-8766",
  location: {
    es: "Buenos Aires, Argentina",
    en: "Buenos Aires, Argentina",
  },
  cvLocation: "José Mármol, Buenos Aires, Argentina",
  githubHandle: "lucassebastianramos",
  githubUrl: "https://github.com/lucassebastianramos",
  linkedinUrl: "https://www.linkedin.com/in/lucas-sebastian-ramos",
  linkedinLabel: "linkedin.com/in/lucas-sebastian-ramos",
  githubLabel: "github.com/lucassebastianramos",
  portfolioUrl: "https://lucassramos.codekatzen.dev",
  portfolioLabel: "lucassramos.codekatzen.dev",
} as const;

export const UI_COPY = {
  nav: {
    work: { es: "Proyectos", en: "Work" },
    experience: { es: "Trayectoria", en: "Experience" },
    specs: { es: "Stack", en: "Specs" },
    perspective: { es: "Lado B", en: "Beyond" },
    contact: { es: "Contacto", en: "Contact" },
    cv: { es: "CV", en: "Resume" },
  },
  hero: {
    eyebrow: {
      es: "Ing. Informática (UADE · 2° año) · OCI Certified · Python, SQL & Cloud",
      en: "Computer Engineering (UADE · 2nd Year) · OCI Certified · Python, SQL & Cloud",
    },
    headlinePrefix: {
      es: "Arquitectura de software y sistemas web",
      en: "Software architecture & web systems",
    },
    headlineItalic: {
      es: "en producción.",
      en: "built to ship.",
    },
    lead: {
      es: "Soy Lucas Sebastián Ramos — Técnico en Programación y estudiante de Ingeniería Informática (1er año completado en UADE). Diseño backends limpios, automatizaciones y agentes en Python/Node.js, análisis de datos SQL, integraciones de IA aplicada e infraestructura Linux/Oracle Cloud.",
      en: "I'm Lucas Sebastián Ramos — Technical Programmer and Computer Engineering student (2nd year at UADE) in Buenos Aires. I build clean backends, Python/Node.js automation pipelines, SQL data workflows, applied AI integrations, and Linux/Oracle Cloud infrastructure.",
    },
    ctaPrimary: { es: "Explorar proyectos", en: "Explore work" },
    ctaCv: { es: "Ver CV (1 pág.)", en: "View 1-page CV" },
    specimenCaption: {
      es: "Lente óptico Liquid Glass interactivo — arrastrá o pasá el cursor",
      en: "Interactive Liquid Glass optical lens — drag or hover across grid",
    },
    specimenTag: {
      es: "LEY DE SNELL · n = 1.52",
      en: "SNELL'S LAW · n = 1.52",
    },
  },
  sections: {
    work: {
      index: "01",
      title: { es: "Sistemas & Casos de Estudio", en: "Selected Systems & Case Studies" },
      subtitle: {
        es: "Software real en producción, automatización cloud y arquitectura de ingeniería. Hacé clic en cualquier proyecto para inspeccionar su arquitectura.",
        en: "Production software, cloud automation, and engineering architecture. Select any entry to inspect the full technical breakdown.",
      },
      filters: {
        all: { es: "Todos", en: "All" },
        production: { es: "Producción", en: "Production" },
        architecture: { es: "Arquitectura", en: "Architecture" },
        private: { es: "Privados", en: "Private" },
      },
      inspect: { es: "Inspeccionar arquitectura", en: "Inspect architecture" },
      flagship: { es: "Caso destacado", en: "Flagship system" },
      privateBadge: { es: "Caso privado", en: "Private case" },
      liveBadge: { es: "En producción", en: "Live" },
      repoLink: { es: "Ver repositorio", en: "Repository" },
      liveLink: { es: "Sitio en vivo", en: "Live site" },
      codePrivateNote: {
        es: "Repositorio privado bajo confidencialidad de cliente/equipo.",
        en: "Private repository under client/team confidentiality.",
      },
      drawer: {
        problem: { es: "Desafío", en: "Problem" },
        architecture: { es: "Arquitectura y Decisiones", en: "Architecture & Decisions" },
        highlights: { es: "Aportes Clave", en: "Key Contributions" },
        topology: { es: "Flujo del Sistema", en: "System Topology" },
        stack: { es: "Stack Técnico", en: "Technical Stack" },
        close: { es: "Cerrar", en: "Close" },
      },
    },
    experience: {
      index: "02",
      title: { es: "Trayectoria", en: "Experience" },
      subtitle: {
        es: "Experiencia combinando ingeniería backend, automatización CRM, infraestructura Linux/Cloud y liderazgo en instituciones educativas y sector público.",
        en: "Hands-on delivery across backend engineering, CRM automation, Linux/Cloud infrastructure, and institutional leadership.",
      },
    },
    specs: {
      index: "03",
      title: { es: "Especificaciones Técnicas & Credenciales", en: "Technical Specs & Credentials" },
      subtitle: {
        es: "Herramientas que uso en sistemas reales, formación universitaria y certificaciones verificables.",
        en: "Production toolkit, formal engineering education, and verifiable credentials.",
      },
      matrixTitle: { es: "Matriz de Ingeniería", en: "Engineering Matrix" },
      educationTitle: { es: "Formación Académica", en: "Education" },
      credentialsTitle: { es: "Reconocimientos & Certificaciones Clave", en: "Honors & Key Credentials" },
      verify: { es: "Verificar", en: "Verify" },
    },
    perspective: {
      index: "04",
      title: { es: "Más allá del código", en: "Beyond the compiler" },
      headline: {
        es: "La misma precisión armónica del conservatorio, llevada a la ingeniería de sistemas.",
        en: "The structural discipline of classical music, applied to software engineering.",
      },
      bodyPrimary: {
        es: "Desde 2022 curso el Profesorado de Piano y Canto Superior en el Conservatorio de Música Clásica Julián Aguirre en paralelo a mi formación técnica y universitaria. Estudiar teoría musical, contrapunto y ejecución me enseñó a pensar en capas, ritmo, silencios y claridad estructural: exactamente lo que define a un buen sistema de software.",
        en: "Since 2022 I have been pursuing a Classical Piano & Vocal teaching degree at Conservatorio Julián Aguirre alongside software engineering. Studying counterpoint, structure, and live performance trained my ear for rhythm, clarity, and discipline — the exact qualities that make software resilient.",
      },
      bodySecondary: {
        es: "También creo en la tecnología como puente real de oportunidades: acompaño comunidades educativas desde Junior Achievement Argentina, colaboro como voluntario en Estudiantes Organizados y participé como mentor en Oracle Discover Data. Mi filosofía de desarrollo es directa: primero funciona, después lo entendemos a fondo, después lo llevamos al nivel de excelencia.",
        en: "I also treat technology as a lever for real opportunity: coordinating school networks at Junior Achievement Argentina, volunteering with Estudiantes Organizados, and mentoring student teams at Oracle Discover Data. My build philosophy stays grounded: make it work cleanly, understand every layer, then refine until it feels effortless.",
      },
      pillars: {
        es: [
          { label: "Conservatorio Julián Aguirre", detail: "Piano & Canto Superior · 2022 – Actualidad" },
          { label: "Comunidad & Mentoría", detail: "Junior Achievement · Oracle Discover Data · Estudiantes Organizados" },
          { label: "Idiomas", detail: "Español Nativo · Inglés B2 (Upper-Intermediate) · Alemán básico" },
        ],
        en: [
          { label: "Conservatorio Julián Aguirre", detail: "Classical Piano & Voice · 2022 – Present" },
          { label: "Community & Mentorship", detail: "Junior Achievement · Oracle Discover Data · Estudiantes Organizados" },
          { label: "Languages", detail: "Spanish Native · English B2 (Upper-Intermediate) · Basic German" },
        ],
      },
    },
    contact: {
      index: "05",
      title: { es: "Conversemos", en: "Let's talk" },
      headline: {
        es: "Disponible para roles Backend, Full-Stack y Cloud Engineering.",
        en: "Open to Backend, Full-Stack & Cloud Engineering roles.",
      },
      subtitle: {
        es: "Ya sea para sumarme a un equipo de producto, diseñar una arquitectura backend o colaborar en un proyecto ambicioso, escribime directo.",
        en: "Whether you're hiring for an engineering team, architecting a production platform, or exploring a collaboration, reach out directly.",
      },
      copyEmail: { es: "Copiar email", en: "Copy email" },
      emailCopied: { es: "Email copiado al portapapeles", en: "Email copied to clipboard" },
      sendEmail: { es: "Enviar correo", en: "Send email" },
      openCv: { es: "Abrir CV 1 página", en: "Open 1-page CV" },
      footerNote: {
        es: "Diseñado y construido sin plantillas · Next.js 16 · Apple Liquid Glass óptico.",
        en: "Designed & engineered from scratch · Next.js 16 · Optical Apple Liquid Glass.",
      },
    },
  },
  command: {
    placeholder: {
      es: "Buscar sección, proyecto o acción...",
      en: "Jump to section, project, or action...",
    },
    empty: { es: "Sin resultados.", en: "No results found." },
    groups: {
      navigate: { es: "Navegación", en: "Navigation" },
      actions: { es: "Acciones Rápidas", en: "Quick Actions" },
      projects: { es: "Casos de Estudio", en: "Case Studies" },
    },
    toggleTheme: { es: "Cambiar apariencia (Claro / Oscuro)", en: "Toggle appearance (Light / Dark)" },
    toggleLang: { es: "Cambiar idioma (ES / EN)", en: "Switch language (ES / EN)" },
    copyEmail: { es: "Copiar lucassramos@uade.edu.ar", en: "Copy lucassramos@uade.edu.ar" },
    openCv: { es: "Abrir CV ATS de 1 página", en: "Open 1-page ATS Resume" },
    openGithub: { es: "Abrir GitHub (@lucassebastianramos)", en: "Open GitHub (@lucassebastianramos)" },
    openLinkedin: { es: "Abrir LinkedIn", en: "Open LinkedIn" },
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "timbrarg-urgrowup",
    index: "01",
    title: "Timbrarg · UrGrowUp",
    subtitle: {
      es: "SaaS de Timbre Inteligente QR con WebRTC en tiempo real",
      en: "QR Smart Doorbell SaaS with Real-Time WebRTC",
    },
    year: "2026",
    category: "production",
    featured: true,
    visibility: "public",
    organization: { es: "Producto SaaS · Open Source", en: "SaaS Product · Open Source" },
    summary: {
      es: "Intercomunicador inteligente multi-unidad (edificios, PHs y casas) activado mediante códigos QR dinámicos y hardware serializado, sin requerir apps instaladas para el visitante.",
      en: "Multi-unit smart intercom for buildings, apartments, and homes activated via serialized dynamic QR codes — zero app install required for visitors.",
    },
    problem: {
      es: "Los porteros eléctricos tradicionales requieren cableado costoso, mantenimiento físico constante y no permiten atender visitantes de forma remota con video y audio en tiempo real.",
      en: "Traditional building intercoms depend on expensive physical wiring and offer no remote real-time video/audio answering from mobile devices.",
    },
    architecture: {
      es: "Arquitectura SPA en React (Vite) + backend Node 20 con señalización Socket.io para establecer canales WebRTC (video unidireccional en vivo del visitante + audio P2P bidireccional). Persistencia relacional en PostgreSQL 16 con Prisma ORM, alertas instantáneas vía Telegram Bot API y despliegue en contenedores Docker expuestos de forma segura mediante Cloudflare Tunnel.",
      en: "React (Vite) SPA paired with a Node 20 signaling backend using Socket.io to broker WebRTC streams (one-way live visitor video + bidirectional P2P audio). Backed by PostgreSQL 16 + Prisma ORM, instant Telegram Bot API call dispatch, Docker containers, and secure Cloudflare Tunnel ingress.",
    },
    highlights: {
      es: [
        "Streaming WebRTC en vivo (video visitante + audio bidireccional P2P) con señalización Socket.io.",
        "Notificaciones instantáneas al residente mediante Telegram Bot API con soporte multi-unidad.",
        "Stack contenedorizado con Docker, PostgreSQL 16, Prisma ORM y Cloudflare Tunnel en producción.",
      ],
      en: [
        "Real-time WebRTC live visitor video and bidirectional P2P audio via Socket.io signaling.",
        "Instant resident call notifications via Telegram Bot API with multi-unit building routing.",
        "Containerized Docker stack with PostgreSQL 16, Prisma ORM, and Cloudflare Tunnel ingress.",
      ],
    },
    stack: ["TypeScript", "React", "Node.js", "WebRTC", "Socket.io", "PostgreSQL 16", "Prisma", "Docker", "Cloudflare Tunnel"],
    repoUrl: "https://github.com/lucassebastianramos/URGROWTHPARTNER",
    liveUrl: "https://urgrowup.com",
    image: "/projects/timbrarg.png",
    imageAlt: {
      es: "Captura real de la plataforma Timbrarg — Timbre Inteligente QR con video WebRTC en vivo",
      en: "Live screenshot of Timbrarg — Smart QR Doorbell SaaS with real-time WebRTC call UI",
    },
    diagramNodes: ["QR Hardware", "Socket.io Signal", "WebRTC P2P", "Telegram Bot", "PostgreSQL 16"],
  },
  {
    id: "tecnica7-web",
    index: "02",
    title: "E.E.S.T. N°7 \"Manuel Sadosky\"",
    subtitle: {
      es: "Plataforma Institucional en Producción + Asistente Gemini API",
      en: "Production Institutional Platform + Gemini API Assistant",
    },
    year: "2025 – 2026",
    category: "production",
    featured: true,
    visibility: "public",
    organization: { es: "Escuela Técnica N°7 · Banfield", en: "Technical School No. 7 · Banfield" },
    summary: {
      es: "Modernización integral y migración del portal web oficial tecnica7ldz.edu.ar con arquitectura full-stack, autenticación segura, integración de Google Gemini API e infraestructura propia.",
      en: "Full-stack modernization and production migration of the official school portal tecnica7ldz.edu.ar featuring JWT authentication, Google Gemini API integration, and self-managed infrastructure.",
    },
    problem: {
      es: "La institución necesitaba reemplazar un sitio estático desactualizado por una plataforma moderna, mantenible y confiable bajo su dominio oficial .edu.ar con gestión de consultas y contenidos.",
      en: "The school needed to replace an outdated legacy site with a maintainable, resilient full-stack portal under its official .edu.ar domain.",
    },
    architecture: {
      es: "Backend modular en Node.js, Express y TypeScript conectado a PostgreSQL mediante Prisma ORM, autenticación JWT y envío transaccional con Nodemailer. Frontend React + Vite + Tailwind CSS + shadcn/ui con asistente potenciado por Google Gemini API. Desplegado con Docker detrás de reverse proxy Nginx y DNS gestionado en Cloudflare.",
      en: "Modular Node.js, Express, and TypeScript backend backed by PostgreSQL + Prisma ORM, JWT auth, and Nodemailer. React + Vite + Tailwind frontend integrated with Google Gemini API, orchestrated with Docker behind Nginx reverse proxy and Cloudflare DNS.",
    },
    highlights: {
      es: [
        "En producción bajo el dominio institucional oficial www.tecnica7ldz.edu.ar.",
        "Integración de Google Gemini API, autenticación JWT y persistencia PostgreSQL + Prisma.",
        "Administración completa de DNS en Cloudflare, contenedores Docker y reverse proxy Nginx.",
      ],
      en: [
        "Running in production on the official institutional domain www.tecnica7ldz.edu.ar.",
        "Integrated Google Gemini API, JWT auth, and PostgreSQL + Prisma persistence.",
        "End-to-end ownership of Cloudflare DNS, Docker deployment, and Nginx reverse proxy.",
      ],
    },
    stack: ["TypeScript", "React", "Express", "PostgreSQL", "Prisma", "Gemini API", "Docker", "Nginx", "Cloudflare"],
    repoUrl: "https://github.com/lucassebastianramos/tecnica7-manuel-sadosky-web",
    liveUrl: "https://www.tecnica7ldz.edu.ar/",
    image: "/projects/tecnica7.png",
    imageAlt: {
      es: "Captura real del portal institucional en producción de E.E.S.T. N°7 Manuel Sadosky",
      en: "Production screenshot of E.E.S.T. No. 7 Manuel Sadosky official institutional web platform",
    },
    diagramNodes: ["Cloudflare DNS", "Nginx Proxy", "React SPA", "Express + JWT", "Gemini API + PG"],
  },
  {
    id: "estetica-javo",
    index: "03",
    title: "Estética Javo",
    subtitle: {
      es: "Plataforma Comercial Full-Stack, Reservas, Pagos & Cloud OCI",
      en: "Commercial Full-Stack Platform, Booking, Payments & OCI Cloud",
    },
    year: "2026",
    category: "production",
    visibility: "client",
    organization: { es: "Cliente Independiente · Adrogué, Buenos Aires", en: "Independent Client · Adrogué, Buenos Aires" },
    summary: {
      es: "Diseño y desarrollo end-to-end de la plataforma web corporativa y de reservas online, integrando Mercado Pago SDK, medición Server-Side en Cloudflare y despliegue en Oracle Cloud (OCI).",
      en: "End-to-end corporate web and online booking platform integrating Mercado Pago SDK, Cloudflare Server-Side Tracking, and Oracle Cloud (OCI) hosting.",
    },
    problem: {
      es: "El centro necesitaba una plataforma rápida orientada a conversión con reservas directas, pagos integrados, telemetría confiable sin bloqueadores y costos de infraestructura optimizados.",
      en: "The clinic needed a fast, conversion-focused platform with streamlined booking, integrated payments, reliable telemetry resilient to ad-blockers, and lean cloud hosting.",
    },
    architecture: {
      es: "Frontend React + TypeScript optimizado para velocidad y CRO, backend Express con PostgreSQL/MySQL y Prisma ORM, integración directa con Mercado Pago SDK y APIs de LLMs. Infraestructura de medición con Cloudflare Tag Gateway (Server-Side Tracking + DNS) desplegada sobre Ubuntu Server en Oracle Cloud Infrastructure (OCI).",
      en: "Conversion-focused React + TypeScript frontend, Express backend with PostgreSQL/MySQL and Prisma ORM, Mercado Pago SDK checkout, and LLM API integrations. Server-side telemetry via Cloudflare Tag Gateway hosted on Oracle Cloud Infrastructure (OCI) Ubuntu Server.",
    },
    highlights: {
      es: [
        "Integración productiva de Mercado Pago SDK y flujo de reservas online orientado a conversión.",
        "Arquitectura de medición Server-Side con Cloudflare Tag Gateway y gestión DNS.",
        "Aprovisionamiento, seguridad y despliegue continuo en Oracle Cloud Infrastructure (Ubuntu Server).",
      ],
      en: [
        "Production integration of Mercado Pago SDK and conversion-oriented online booking.",
        "Server-Side Tracking telemetry architecture using Cloudflare Tag Gateway & DNS.",
        "Self-managed production hosting and maintenance on Oracle Cloud Infrastructure (Ubuntu Server).",
      ],
    },
    stack: ["TypeScript", "React", "PostgreSQL", "Prisma", "Mercado Pago SDK", "Cloudflare Tag Gateway", "OCI", "Ubuntu Server"],
    image: "/projects/estetica-javo.png",
    imageAlt: {
      es: "Captura real de la plataforma web corporativa y de reservas de Estética Javo",
      en: "Screenshot of Estética Javo corporate web platform and online booking flow",
    },
    diagramNodes: ["Cloudflare Edge", "React Frontend", "Mercado Pago SDK", "API + LLMs", "OCI Ubuntu + SQL"],
  },
  {
    id: "bulonarg-shop",
    index: "04",
    title: "Bulonarg · Tienda de Bulones",
    subtitle: {
      es: "Catálogo Industrial, Ingesta Masiva CSV/Excel & Asistente IA — Banfield",
      en: "Industrial Fasteners Catalog, Bulk CSV/Excel Ingestion & AI Assistant — Banfield",
    },
    year: "2025 – 2026",
    category: "production",
    visibility: "client",
    organization: { es: "Comercio Industrial · Banfield, Buenos Aires", en: "Industrial Hardware Store · Banfield, Buenos Aires" },
    summary: {
      es: "Plataforma web comercial y de gestión para bulonera industrial en Banfield con catálogo técnico, carga masiva desde archivos CSV/Excel, panel de ofertas/clientes y asistente de consultas con Google Gemini.",
      en: "Commercial web and management platform for an industrial fastener store in Banfield featuring a technical catalog, bulk CSV/Excel ingestion, offers/client management, and a Google Gemini assistant.",
    },
    problem: {
      es: "Administrar miles de referencias técnicas de bulones, tuercas y tornillos con actualizaciones frecuentes de listas de precios en planillas generaba fricción operativa y demoras al asesorar clientes.",
      en: "Managing thousands of fastener SKUs with frequent spreadsheet price-list updates created operational friction and slowed down technical customer inquiries.",
    },
    architecture: {
      es: "Aplicación full-stack en React + TypeScript + Vite con backend Express, Prisma ORM, autenticación JWT/bcrypt y carga de archivos con Multer. Incluye parsers automáticos de catálogos en CSV y Excel (csv-parse / xlsx), asistente técnico potenciado por Google Generative AI (Gemini) y suite de pruebas automatizadas con Vitest.",
      en: "Full-stack React + TypeScript + Vite application backed by Express, Prisma ORM, JWT/bcrypt auth, and Multer file uploads. Features automated CSV/Excel catalog ingestion (csv-parse / xlsx), a Google Generative AI (Gemini) technical assistant, and a Vitest automated test suite.",
    },
    highlights: {
      es: [
        "Ingesta y actualización masiva de catálogos técnicos directamente desde planillas CSV y Excel.",
        "Asistente interactivo de asesoramiento técnico integrado con Google Generative AI (Gemini).",
        "Backend Express + Prisma + JWT con gestión de ofertas, clientes y suite de tests en Vitest.",
      ],
      en: [
        "Bulk ingestion and catalog updates parsed directly from CSV and Excel price lists.",
        "Interactive technical advisor integrated with Google Generative AI (Gemini).",
        "Express + Prisma + JWT backend managing offers and clients, backed by Vitest tests.",
      ],
    },
    stack: ["TypeScript", "React", "Express", "Prisma ORM", "Google Gemini AI", "CSV / Excel (xlsx)", "JWT", "Vitest"],
    image: "/projects/bulonarg.png",
    imageAlt: {
      es: "Captura real de la plataforma web y catálogo industrial de Bulonarg en Banfield",
      en: "Screenshot of Bulonarg industrial fasteners web platform and catalog in Banfield",
    },
    diagramNodes: ["CSV / Excel Lists", "Express + Prisma", "Gemini AI Advisor", "JWT Admin Panel", "React Storefront"],
  },
  {
    id: "sistema-expedientes",
    index: "05",
    title: "Sistema de Expedientes · Ley Pierri",
    subtitle: {
      es: "Normalización de Excels Fragmentados a PostgreSQL — Hábitat y Tierras",
      en: "Fragmented Excel-to-PostgreSQL Normalization — Housing & Land Secretariat",
    },
    year: "2025",
    category: "production",
    visibility: "client",
    organization: { es: "Municipalidad de Lomas de Zamora", en: "Municipality of Lomas de Zamora" },
    summary: {
      es: "Sistema interno full-stack fruto de investigación de campo junto a empleados municipales (Product Owners), modelando el dominio legal de la Ley Pierri y unificando planillas Excel individuales en una base relacional normalizada.",
      en: "Internal full-stack case-tracking platform built through field discovery with municipal staff (Product Owners), modeling Ley Pierri land-regularization rules and consolidating siloed per-employee Excel sheets into a normalized relational database.",
    },
    problem: {
      es: "Cada empleado administrativo llevaba su propio archivo Excel con criterios y columnas distintas para expedientes bajo la Ley Pierri, generando duplicados, inconsistencias y pérdida de trazabilidad entre áreas.",
      en: "Each municipal clerk maintained an independent Excel spreadsheet with inconsistent columns for Ley Pierri regularization cases, causing duplicates, data drift, and poor cross-team traceability.",
    },
    architecture: {
      es: "Tras un relevamiento de campo codo a codo con los Product Owners municipales y estudio de las reglas de la Ley Pierri, se diseñó un esquema relacional normalizado en PostgreSQL con Prisma ORM para migrar y consolidar las planillas fragmentadas. Frontend React + TypeScript, API Node.js y despliegue productivo sobre máquina virtual Linux (Ubuntu Server).",
      en: "Following direct field interviews with municipal Product Owners and domain analysis of Ley Pierri workflows, designed a normalized PostgreSQL schema with Prisma ORM to unify siloed spreadsheets. Built with React, TypeScript, and Node.js, deployed internally on a virtualized Ubuntu Server (Linux) VM.",
    },
    highlights: {
      es: [
        "Investigación de campo directa con Product Owners municipales y modelado de dominio legal (Ley Pierri).",
        "Consolidación y normalización de múltiples planillas Excel individuales en un esquema único PostgreSQL + Prisma ORM.",
        "Despliegue interno y soporte funcional sobre entornos virtualizados Linux (Ubuntu Server).",
      ],
      en: [
        "Direct field research with municipal Product Owners and legal domain modeling (Ley Pierri).",
        "Consolidated and normalized fragmented per-employee Excel spreadsheets into a unified PostgreSQL + Prisma schema.",
        "Internal deployment, user onboarding, and troubleshooting on virtualized Ubuntu Server (Linux) VMs.",
      ],
    },
    stack: ["PostgreSQL", "Data Normalization", "Excel → SQL", "TypeScript", "React", "Node.js", "Prisma ORM", "Ubuntu Server"],
    diagramNodes: ["Siloed Excels", "Field Discovery", "Normalized PG Schema", "Node + Prisma API", "Ubuntu VM"],
  },
  {
    id: "churn-insight",
    index: "06",
    title: "Churn Insight",
    subtitle: {
      es: "API REST de Predicción de Abandono · Oracle ONE + No Country",
      en: "Customer Churn Prediction REST API · Oracle ONE + No Country",
    },
    year: "2025 – 2026",
    category: "architecture",
    visibility: "client",
    organization: { es: "Hackathon Latam G8 · Oracle ONE", en: "Latam G8 Hackathon · Oracle ONE" },
    summary: {
      es: "Sistema backend en Java Spring Boot desarrollado en equipo multidisciplinario para simular, exponer y evaluar predicciones de abandono de clientes mediante APIs REST.",
      en: "Java Spring Boot backend engineered in an interdisciplinary team to expose and evaluate customer churn predictions via clean REST APIs.",
    },
    problem: {
      es: "Integrar un modelo predictivo de retención de clientes dentro de una arquitectura backend limpia, documentada y lista para ser consumida por equipos de producto en tiempos de hackathon.",
      en: "Exposing a predictive churn model inside a clean, well-documented backend architecture ready for product consumption under hackathon constraints.",
    },
    architecture: {
      es: "Servicio REST en Java + Spring Boot estructurado bajo Clean Architecture y principios SOLID, separación clara de DTOs, validación de entrada, documentación OpenAPI/Swagger y pruebas de contrato.",
      en: "Java + Spring Boot REST service built with Clean Architecture and SOLID principles, explicit DTO boundaries, input validation, and contract-tested endpoints.",
    },
    highlights: {
      es: [
        "Backend Spring Boot diseñado con Clean Architecture, SOLID y API REST documentada.",
        "Colaboración ágil con un equipo de 6 integrantes en la Hackathon Latam G8.",
        "Integración entre capa de servicios Java y lógica analítica de predicción de churn.",
      ],
      en: [
        "Spring Boot REST backend following Clean Architecture and SOLID design.",
        "Agile delivery inside a 6-person cross-functional Latam G8 Hackathon team.",
        "Bridged backend service layer with churn prediction analytics workflows.",
      ],
    },
    stack: ["Java", "Spring Boot", "REST API", "Clean Architecture", "SOLID", "Data Analysis"],
    diagramNodes: ["Client Request", "Spring Controller", "Use Case Service", "Prediction Bridge", "Structured JSON"],
  },
  {
    id: "sistema-stock-csharp",
    index: "07",
    title: "Sistema de Stock N-Capas",
    subtitle: {
      es: "Gestión de Inventario en C# .NET & Blazor Server",
      en: "N-Layer Inventory System in C# .NET & Blazor Server",
    },
    year: "2025",
    category: "architecture",
    visibility: "client",
    organization: { es: "Ingeniería de Software · E.E.S.T. N°7", en: "Software Engineering · E.E.S.T. N°7" },
    summary: {
      es: "Plataforma de control de stock e inventario diseñada con arquitectura en N capas, inyección de dependencias nativa y SQL Server.",
      en: "Inventory management application architected with strict N-layer separation, native Dependency Injection, and SQL Server.",
    },
    problem: {
      es: "Evitar lógica de negocio acoplada a la interfaz de usuario garantizando mantenibilidad, testabilidad y consistencia transaccional de stock.",
      en: "Eliminating tight UI-to-database coupling to guarantee testability, maintainability, and transactional stock accuracy.",
    },
    architecture: {
      es: "Aplicación Blazor Server sobre .NET dividida en capas de Presentación, Servicios de Dominio, Repositorios y Acceso a Datos sobre SQL Server, desacopladas mediante inyección de dependencias.",
      en: "Blazor Server application on .NET split into Presentation, Domain Services, Repositories, and SQL Server Data Access layers wired via native DI.",
    },
    highlights: {
      es: [
        "Desacoplamiento estricto por capas con Inyección de Dependencias nativa de .NET.",
        "Operaciones transaccionales consistentes sobre SQL Server.",
        "Interfaz reactiva en tiempo real construida con Blazor Server.",
      ],
      en: [
        "Strict N-layer decoupling powered by native .NET Dependency Injection.",
        "Consistent relational inventory transactions on SQL Server.",
        "Reactive server-rendered UI built with Blazor Server.",
      ],
    },
    stack: ["C#", ".NET", "Blazor Server", "SQL Server", "Dependency Injection", "N-Layer Architecture"],
    diagramNodes: ["Blazor UI", "DI Container", "Domain Services", "Repositories", "SQL Server"],
  },
  {
    id: "fiscaliza-brown-geo",
    index: "08",
    title: "Mapeo Territorial & GeoJSON ETL",
    subtitle: {
      es: "Mapas Interactivos por Localidad, Geocodificación Python & Tablero KPI",
      en: "Interactive District Mapping, Python Geocoding ETL & KPI Dashboard",
    },
    year: "2025",
    category: "architecture",
    visibility: "client",
    organization: {
      es: "Civic-Tech & Geodatos · Almirante Brown",
      en: "Civic-Tech & Geospatial · Almirante Brown",
    },
    summary: {
      es: "Plataforma de monitoreo territorial y seguimiento de incidencias por distrito con mapas interactivos Leaflet/OpenStreetMap, alimentada por un pipeline Python que convierte ordenanzas textuales en polígonos GeoJSON.",
      en: "Territorial monitoring and district incident-tracking platform built with interactive Leaflet/OpenStreetMap layers, fed by a Python ETL script converting municipal text ordinances into geocoded GeoJSON polygons.",
    },
    problem: {
      es: "Los límites barriales y circuitos distritales solo existían en descripciones textuales de ordenanzas municipales y planillas Excel sin georreferenciación interactiva para seguimiento operativo.",
      en: "Neighborhood boundaries and district zones existed only as raw municipal ordinance text and static spreadsheets without interactive geospatial visualization.",
    },
    architecture: {
      es: "Script ETL en Python (geopy + geojson + Nominatim / OpenStreetMap con caché local de geocodificación) que parsea intersecciones de calles de la Ordenanza Municipal N° 13.906 en polígonos GeoJSON válidos. Frontend en React + TypeScript con React-Leaflet, TanStack Table, Recharts, ingesta de planillas (xlsx) y exportación de reportes en PDF (jsPDF) con control jerárquico de roles.",
      en: "Python ETL pipeline (geopy + geojson + Nominatim/OpenStreetMap with persistent local geocode caching) parsing Municipal Ordinance #13,906 street intersections into GeoJSON polygons. React + TypeScript dashboard featuring React-Leaflet, TanStack Table, Recharts KPIs, Excel (xlsx) parsing, and PDF reporting (jsPDF) with role-based access.",
    },
    highlights: {
      es: [
        "Pipeline Python (geopy + geojson + Nominatim + caché JSON) generando polígonos GeoJSON reales desde texto legal.",
        "Visualización territorial interactiva con Leaflet / OpenStreetMap, capas por localidad y panel KPI en Recharts.",
        "Ingesta y exportación de datos tabulares (xlsx / jsPDF) con control jerárquico de usuarios y reportes en tiempo real.",
      ],
      en: [
        "Python ETL pipeline (geopy + geojson + Nominatim + JSON cache) generating valid GeoJSON polygons from ordinance text.",
        "Interactive territorial maps with Leaflet / OpenStreetMap, locality overlays, and real-time Recharts KPI dashboards.",
        "Spreadsheet ingestion (xlsx), PDF report export (jsPDF), and role-based incident tracking.",
      ],
    },
    stack: ["Python", "GeoJSON", "Leaflet / OpenStreetMap", "React", "TypeScript", "Recharts", "Excel (xlsx)", "Prisma"],
    diagramNodes: ["Ordinance Text", "Python Geopy ETL", "GeoJSON Polygons", "Leaflet Map UI", "KPIs & XLSX/PDF"],
  },
  {
    id: "python-automation-agent",
    index: "09",
    title: "Motor de Automatización & Agente Operativo",
    subtitle: {
      es: "Orquestación de Flujos, Validación Dry-Run & Reportes CSV en Python",
      en: "Async Workflow Orchestration, Dry-Run Auditing & CSV Reporting in Python",
    },
    year: "2026",
    category: "private",
    visibility: "private",
    organization: {
      es: "Herramienta Personal de Productividad · Caso Anonimizado",
      en: "Personal Productivity Tooling · Anonymized Case Study",
    },
    summary: {
      es: "Agente asíncrono en Python (+1.500 líneas) diseñado para automatizar flujos operativos repetitivos sobre plataformas web/CRM, normalizar datos de contacto y generar reportes auditables en CSV/Excel.",
      en: "Async Python automation agent (1,500+ LOC) built to streamline repetitive web/CRM operational workflows, normalize contact records, and emit auditable CSV/Excel reports.",
    },
    problem: {
      es: "Los procesos administrativos manuales basados en copias repetitivas entre sistemas web y planillas generan alto consumo de tiempo, inconsistencias de formato y escasa trazabilidad de ejecución.",
      en: "Manual administrative routines spanning web portals and spreadsheets are time-intensive, error-prone, and lack reliable execution audit trails.",
    },
    architecture: {
      es: "Motor CLI construido en Python con asyncio, Playwright Async API y argparse. Incorpora modo dry-run (solo listado sin efectos secundarios) para validación previa, ejecución unitaria por entidad para pruebas controladas, reglas de normalización y validación telefónica, manejo de timeouts y generación automática de logs detallados y reportes CSV estructurados.",
      en: "CLI automation engine written in Python with asyncio, Playwright Async API, and argparse. Features a side-effect-free dry-run auditing mode, targeted single-record test runs, contact/phone normalization validators, resilient timeout handling, structured logs, and automated CSV report exports.",
    },
    highlights: {
      es: [
        "Arquitectura asíncrona en Python (asyncio + Playwright) con modos dry-run y ejecución unitaria.",
        "Normalización y validación automatizada de datos heterogéneos previa a la exportación.",
        "Trazabilidad completa mediante logs estructurados por ejecución y salidas tabulares CSV/Excel.",
      ],
      en: [
        "Async Python architecture (asyncio + Playwright) with safe dry-run and single-entity testing modes.",
        "Automated data cleaning and phone/contact format normalization prior to output.",
        "Full execution observability via per-run structured logs and tabular CSV/Excel reports.",
      ],
    },
    stack: ["Python", "asyncio", "Playwright", "CLI / argparse", "Data Normalization", "CSV / Excel Reporting"],
    diagramNodes: ["CLI / Dry-Run", "Async Python Core", "Data Normalizer", "Workflow Orchestrator", "CSV & Audit Logs"],
  },
  {
    id: "san-lucas-pwa",
    index: "10",
    title: "Fundación Pastoral San Lucas",
    subtitle: {
      es: "Plataforma Web & PWA Integral de Becas y Gestión",
      en: "Full-Stack Web & PWA Scholarship Management Platform",
    },
    year: "2026",
    category: "private",
    visibility: "private",
    organization: { es: "Equipo Codekatzen · Proyecto Privado", en: "Team Codekatzen · Private Case Study" },
    summary: {
      es: "Plataforma web y móvil instalable (PWA) para centralizar postulaciones, seguimiento de becas y gestión interna de la Fundación Universitaria Pastoral San Lucas.",
      en: "Installable Progressive Web App (PWA) centralizing scholarship applications, beneficiary tracking, and institutional management for Fundación Universitaria Pastoral San Lucas.",
    },
    problem: {
      es: "Centralizar la gestión de becarios, documentación y comunicación institucional en una experiencia accesible tanto desde escritorio como desde dispositivos móviles sin fricción de tiendas de apps.",
      en: "Unifying scholarship administration, documentation, and communication across desktop and mobile without app-store distribution friction.",
    },
    architecture: {
      es: "Arquitectura full-stack tipada en TypeScript diseñada con capacidades PWA (instalable, rendimiento móvil optimizado) y flujos diferenciados por rol entre postulantes, becarios y coordinación.",
      en: "End-to-end TypeScript architecture engineered as an installable PWA with role-separated workflows for applicants, scholars, and foundation coordinators.",
    },
    highlights: {
      es: [
        "Experiencia híbrida Web + PWA instalable enfocada en accesibilidad móvil.",
        "Flujos integrales de postulación, seguimiento y administración de becas.",
        "Desarrollo colaborativo en TypeScript junto al equipo Codekatzen.",
      ],
      en: [
        "Unified web and installable PWA experience tailored for mobile accessibility.",
        "End-to-end scholarship application, review, and cohort tracking workflows.",
        "Built collaboratively in TypeScript with Team Codekatzen.",
      ],
    },
    stack: ["TypeScript", "PWA", "Full-Stack Architecture", "Role-Based Workflows"],
    image: "/projects/san-lucas.png",
    imageAlt: {
      es: "Captura real de la plataforma web y PWA de becas de la Fundación Pastoral Universitaria San Lucas",
      en: "Screenshot of Fundación Pastoral Universitaria San Lucas scholarships web & PWA platform",
    },
    diagramNodes: ["Mobile / Desktop PWA", "Auth & Roles", "Scholarship Engine", "Institutional Panel"],
  },
  {
    id: "hackathon-labitconf",
    index: "11",
    title: "Educación Financiera · Labitconf",
    subtitle: {
      es: "Plataforma Embebible para Billeteras Virtuales y Bancos",
      en: "Embeddable Financial Literacy Engine for Wallets & Banks",
    },
    year: "2026",
    category: "private",
    visibility: "private",
    organization: { es: "Hackathon Labitconf · Equipo Codekatzen", en: "Labitconf Hackathon · Team Codekatzen" },
    summary: {
      es: "Arquitectura modular de educación financiera diseñada en Python para integrarse directamente dentro de billeteras virtuales y soluciones bancarias existentes.",
      en: "Modular financial education platform built in Python designed to embed natively inside real-world digital wallets and banking apps.",
    },
    problem: {
      es: "Las apps fintech suelen tratar la educación financiera como blogs externos desconectados del momento en que el usuario toma decisiones reales de ahorro o inversión.",
      en: "Fintech platforms often treat financial education as disconnected external articles rather than contextual experiences inside active wallet flows.",
    },
    architecture: {
      es: "Backend modular en Python estructurado para ofrecer módulos de aprendizaje integrables vía API dentro del ecosistema de billeteras digitales y bancos, priorizando baja fricción de adopción.",
      en: "Modular Python backend structured to expose API-first learning flows embeddable inside third-party digital wallets and banking apps.",
    },
    highlights: {
      es: [
        "Diseño B2B2C pensado para integrarse en billeteras virtuales y banca digital.",
        "Arquitectura modular en Python orientada a interoperabilidad.",
        "Prototipado y validado en equipo durante la Hackathon Labitconf.",
      ],
      en: [
        "B2B2C architecture tailored for direct embedding into digital wallets and banks.",
        "Modular Python core designed around clean third-party interoperability.",
        "Built and pitched under deadline during the Labitconf Hackathon.",
      ],
    },
    stack: ["Python", "Modular API Design", "Fintech UX", "B2B2C Integration"],
    diagramNodes: ["Wallet / Bank Host", "Integration API", "Python Core", "Learning Modules"],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "junior-achievement",
    role: {
      es: "Representante de Red de Escuelas & Gestión CRM",
      en: "School Network Representative & CRM Operations",
    },
    organization: "Junior Achievement Argentina",
    period: { es: "Feb 2026 – Actualidad", en: "Feb 2026 – Present" },
    location: { es: "Argentina · Remoto", en: "Argentina · Remote" },
    tag: { es: "CRM & Operaciones", en: "CRM & Operations" },
    bullets: {
      es: [
        "Gestión de registros, seguimiento de estados y reportes operativos estructurados en Salesforce CRM para garantizar calidad e integridad de datos en campañas educativas.",
        "Vinculación directa, soporte y comunicación institucional con directivos, docentes y referentes escolares para expandir la participación en programas formativos.",
        "Documentación de circuitos operativos y propuestas de mejora para agilizar el seguimiento y la trazabilidad administrativa.",
      ],
      en: [
        "Managed structured records, status tracking, and operational reporting inside Salesforce CRM to ensure data quality across educational campaigns.",
        "Led direct institutional coordination and support with school principals, educators, and program coordinators across partner schools.",
        "Documented administrative workflows and contributed process improvements to streamline operational tracking.",
      ],
    },
    stack: ["Salesforce CRM", "Data Hygiene", "Operational Reporting", "Stakeholder Coordination"],
  },
  {
    id: "freelance-cloud",
    role: {
      es: "Full-Stack Web Developer & Consultor Cloud",
      en: "Full-Stack Web Developer & Cloud Consultant",
    },
    organization: "Freelance · Estética Javo & Bulonarg",
    period: { es: "2024 – Actualidad", en: "2024 – Present" },
    location: { es: "Buenos Aires · Híbrido", en: "Buenos Aires · Hybrid" },
    tag: { es: "Producto & OCI Cloud", en: "Product & OCI Cloud" },
    bullets: {
      es: [
        "Diseño y desarrollo desde cero de plataformas web dinámicas con TypeScript, React, PostgreSQL/MySQL y Prisma ORM orientadas a conversión y operación comercial.",
        "Integración de Mercado Pago SDK, APIs de LLMs para procesamiento dinámico y arquitectura de medición Server-Side (Cloudflare Tag Gateway & DNS).",
        "Aprovisionamiento, seguridad y mantenimiento de servidores productivos sobre Oracle Cloud Infrastructure (OCI) corriendo Ubuntu Server.",
      ],
      en: [
        "Architected and delivered full-stack web platforms from scratch using TypeScript, React, PostgreSQL/MySQL, and Prisma ORM focused on speed and conversion.",
        "Integrated Mercado Pago SDK, generative LLM APIs, and Server-Side Tracking infrastructure via Cloudflare Tag Gateway & DNS.",
        "Provisioned, secured, and maintained production deployments on Oracle Cloud Infrastructure (OCI) running Ubuntu Server.",
      ],
    },
    stack: ["TypeScript", "React", "PostgreSQL", "Mercado Pago SDK", "Cloudflare", "OCI", "Ubuntu Server"],
  },
  {
    id: "uade-becas",
    role: {
      es: "Colaborador Institucional — Programa de Becas",
      en: "Institutional Collaborator — Scholarship Program",
    },
    organization: "UADE · Universidad Argentina de la Empresa",
    period: { es: "Mar 2026 – Actualidad", en: "Mar 2026 – Present" },
    location: { es: "CABA · Presencial", en: "Buenos Aires · On-site" },
    tag: { es: "Universidad", en: "University" },
    bullets: {
      es: [
        "Soporte operativo en el área de ingresos, coordinación interdepartamental y visitas guiadas a futuros estudiantes universitarios.",
        "Representación institucional en jornadas académicas, actos de colación e iniciativas comunitarias de la universidad.",
      ],
      en: [
        "Operational support in admissions, cross-departmental coordination, and guided campus tours for prospective engineering students.",
        "Institutional representation at academic open days, graduation ceremonies, and university outreach initiatives.",
      ],
    },
    stack: ["Operations", "Public Speaking", "Stakeholder Coordination"],
  },
  {
    id: "municipalidad-lomas",
    role: {
      es: "Pasante en Sistemas",
      en: "Software Systems Intern",
    },
    organization: "Municipalidad de Lomas de Zamora",
    period: { es: "Sep 2025 – Dic 2025", en: "Sep 2025 – Dec 2025" },
    location: { es: "Lomas de Zamora · Presencial", en: "Lomas de Zamora · On-site" },
    tag: { es: "Sector Público", en: "Public Sector" },
    bullets: {
      es: [
        "Investigación de campo codo a codo con empleados municipales (Product Owners) para modelar el circuito legal de expedientes de la Ley Pierri (Secretaría de Hábitat y Tierras).",
        "Consolidación y normalización de múltiples planillas Excel individuales en una base relacional PostgreSQL + Prisma ORM con backend Node.js/TypeScript y frontend React desplegado en VM Ubuntu Server.",
      ],
      en: [
        "Conducted field discovery alongside municipal staff (Product Owners) to model Ley Pierri land-regularization workflows for the Housing & Land Secretariat.",
        "Consolidated and normalized fragmented per-employee Excel spreadsheets into a unified PostgreSQL + Prisma ORM database with Node.js, TypeScript, and React deployed on Ubuntu Server VMs.",
      ],
    },
    stack: ["PostgreSQL", "Data Normalization", "Excel → SQL", "TypeScript", "React", "Node.js", "Prisma ORM", "Ubuntu VM"],
  },
  {
    id: "tecnica7-infra",
    role: {
      es: "Administrador de Infraestructura IT",
      en: "IT Infrastructure Administrator",
    },
    organization: "E.E.S.T. N°7 \"Manuel Sadosky\"",
    period: { es: "Oct 2023 – Dic 2025", en: "Oct 2023 – Dec 2025" },
    location: { es: "Banfield · Presencial", en: "Banfield · On-site" },
    tag: { es: "Infra & Linux", en: "Infra & Linux" },
    bullets: {
      es: [
        "Administración de servidores mixtos Windows Server 2025 y Linux (Ubuntu Server), bases de datos PostgreSQL y servicios internos en contenedores Docker.",
        "Gestión del dominio institucional tecnica7ldz.edu.ar en Cloudflare (DNS, seguridad y disponibilidad) y estandarización de laboratorios informáticos.",
      ],
      en: [
        "Administered hybrid Windows Server 2025 and Linux (Ubuntu Server) environments, PostgreSQL databases, and containerized internal services in Docker.",
        "Managed the institutional tecnica7ldz.edu.ar domain on Cloudflare (DNS, security, uptime) and standardized school computer labs.",
      ],
    },
    stack: ["Windows Server 2025", "Ubuntu Server", "Docker", "PostgreSQL", "Cloudflare DNS"],
  },
  {
    id: "oracle-discover-data",
    role: {
      es: "Mentor & Participante — Discover Data Program",
      en: "Mentor & Participant — Discover Data Program",
    },
    organization: "Oracle Education Foundation & Junior Achievement",
    period: { es: "2023 – Sep 2025", en: "2023 – Sep 2025" },
    location: { es: "Oracle Argentina · Buenos Aires", en: "Oracle Argentina · Buenos Aires" },
    tag: { es: "Mentoría & Datos", en: "Mentorship & Data" },
    bullets: {
      es: [
        "Acompañamiento técnico y pedagógico a nuevos equipos estudiantiles en análisis de datos con Oracle Analytics Cloud y presentación ejecutiva ante referentes de Oracle.",
        "Previamente participante en las ediciones 2023 y 2024 desarrollando soluciones analíticas alineadas a los ODS de Naciones Unidas.",
      ],
      en: [
        "Mentored incoming student teams on data analysis with Oracle Analytics Cloud and executive storytelling at Oracle Argentina headquarters.",
        "Previously participated in the 2023 and 2024 cohorts building analytical proposals aligned with UN Sustainable Development Goals.",
      ],
    },
    stack: ["Oracle Analytics Cloud", "Data Analysis", "Mentorship", "Executive Pitching"],
  },
];

export const TECH_SPECS: TechSpecRow[] = [
  {
    domain: { es: "Backend, Automatización & APIs", en: "Backend, Automation & APIs" },
    items: [
      "Python (asyncio, Playwright, Pandas)",
      "Node.js",
      "TypeScript / JavaScript",
      "Java (Spring Boot)",
      "C# (.NET / Blazor)",
      "PHP",
      "REST APIs",
      "Clean Architecture",
      "SOLID",
    ],
  },
  {
    domain: { es: "Frontend & Visualización", en: "Frontend & Visualization" },
    items: ["React", "Next.js", "Tailwind CSS", "Leaflet / OpenStreetMap (GeoJSON)", "Recharts", "WebRTC", "Socket.io", "PWA"],
  },
  {
    domain: { es: "Cloud, Linux & Infra", en: "Cloud, Linux & Infra" },
    items: [
      "Oracle Cloud (OCI Certified)",
      "Linux (Ubuntu / Fedora Server)",
      "Windows Server 2025",
      "Docker",
      "Nginx",
      "Cloudflare (DNS / Tunnel / Tag Gateway)",
      "Git & GitHub",
    ],
  },
  {
    domain: { es: "Datos, SQL & IA Aplicada", en: "Data, SQL & Applied AI" },
    items: [
      "SQL (PostgreSQL, MySQL, SQL Server)",
      "Normalización & Migración de Datos",
      "Prisma ORM",
      "Pandas & Scikit-learn",
      "Excel / CSV Reporting",
      "Oracle Analytics Cloud",
      "Prompt Engineering (IBM)",
      "Google Gemini API",
      "Spring AI",
      "Salesforce CRM",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: { es: "Ingeniería Informática", en: "B.S. in Computer / Software Engineering" },
    institution: "Universidad Argentina de la Empresa (UADE)",
    period: { es: "2026 – 2030 (1er año completado)", en: "2026 – 2030 (1st year completed)" },
    note: {
      es: "Alumno regular ingresando a 2° año (graduación est. Nov 2030). Foco en arquitectura de software, bases de datos, sistemas distribuidos, cloud e IA aplicada.",
      en: "Regular student entering 2nd year (est. graduation Nov 2030). Focus on software architecture, databases, distributed systems, cloud, and applied AI.",
    },
  },
  {
    degree: { es: "Técnico en Programación", en: "Technical Degree in Programming" },
    institution: "E.E.S.T. N°7 \"Manuel Sadosky\" (Banfield)",
    period: { es: "2019 – 2025 (Graduado)", en: "2019 – 2025 (Graduated)" },
    note: {
      es: "Secundario técnico orientado a ingeniería de software, bases de datos, redes y proyectos reales.",
      en: "Technical secondary degree focused on software engineering, databases, networking, and real-world systems.",
    },
  },
  {
    degree: { es: "Profesorado de Instrumento (Piano & Canto)", en: "Classical Music Pedagogy (Piano & Voice)" },
    institution: "Conservatorio de Música Clásica Julián Aguirre",
    period: { es: "2022 – En curso", en: "2022 – Present" },
    note: {
      es: "Teoría musical, interpretación y pedagogía — disciplina artística aplicada a la comunicación y la ingeniería.",
      en: "Music theory, composition, and live performance — structural discipline carried into engineering.",
    },
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    title: {
      es: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
      en: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    },
    issuer: "Oracle",
    year: "Nov 2025 – Nov 2027",
    highlight: true,
    verifyUrl:
      "https://catalog-education.oracle.com/pls/certview/sharebadge?id=96288B6800B5BAD470C7DCE1E5613234165F6D954D85795A6D75420C7971364C",
  },
  {
    title: {
      es: "Premio Nacional al Alumno Secundario Destacado 2025",
      en: "National Outstanding High School Student Award 2025",
    },
    issuer: "Santander Open Academy",
    year: "2025",
    highlight: true,
  },
  {
    title: {
      es: "Programa Oracle Next Education (ONE) — Tech Advanced & Back End G8",
      en: "Oracle Next Education (ONE) — Tech Advanced & Back End G8",
    },
    issuer: "Oracle & Alura Latam",
    year: "2025 – 2026",
  },
  {
    title: {
      es: "Mastering the Art of Prompting",
      en: "Mastering the Art of Prompting",
    },
    issuer: "IBM",
    year: "Jun 2026",
    verifyUrl:
      "https://skills.yourlearning.ibm.com/certificate/share/a8101d1ce6ewogICJvYmplY3RUeXBlIiA6ICJBQ1RJVklUWSIsCiAgImxlYXJuZXJDTlVNIiA6ICI4MTA4NTIwUkVHIiwKICAib2JqZWN0SWQiIDogIkFMTS1DT1VSU0VfNDA1ODg1OCIKfQa3adc0d001-10",
  },
  {
    title: {
      es: "Latam G8 Hackathon Certificate",
      en: "Latam G8 Hackathon Certificate",
    },
    issuer: "United Latino Students Association / No Country",
    year: "Ene 2026",
    verifyUrl: "https://credsverse.com/credentials/ad4db32c-1ad1-4587-b3ce-032571129320",
  },
  {
    title: {
      es: "Discover Data: ODS Data Analysis (Ediciones 2023 & 2024)",
      en: "Discover Data: SDG Data Analysis (2023 & 2024 Editions)",
    },
    issuer: "Oracle Education Foundation",
    year: "2023 – 2024",
  },
];

export function t(text: LocalizedText, locale: Locale): string {
  return text[locale];
}
