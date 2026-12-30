import type { Locale } from "@/components/providers/AppProviders";

export interface LocalizedText {
  es: string;
  en: string;
}

export type ProjectCategory = "production" | "other" | "private";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: LocalizedText;
  year: string;
  category: ProjectCategory;
  featured?: boolean;
  organization: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  build: LocalizedText;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  image?: string;
  imageAlt?: LocalizedText;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  organization: string;
  period: LocalizedText;
  location: LocalizedText;
  bullets: { es: string[]; en: string[] };
}

export interface TechSpecRow {
  domain: LocalizedText;
  items: string[];
}

export interface CredentialItem {
  title: LocalizedText;
  issuer: string;
  year: string;
  verifyUrl?: string;
}

export interface EducationItem {
  degree: LocalizedText;
  institution: string;
  period: LocalizedText;
  note?: LocalizedText;
}

export const PROFILE = {
  name: "Lucas Sebastián Ramos",
  email: "lucassramos@uade.edu.ar",
  phone: "+54 11 3586-8766",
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
    experience: { es: "Experiencia", en: "Experience" },
    specs: { es: "Formación", en: "Background" },
    music: { es: "Música", en: "Music" },
    contact: { es: "Contacto", en: "Contact" },
    cv: { es: "CV", en: "Resume" },
  },
  hero: {
    headline: {
      es: "Desarrollo sistemas web y me ocupo de que sigan funcionando.",
      en: "I build web systems and keep them running.",
    },
    lead: {
      es: "Soy Lucas Ramos, técnico en programación y estudiante de Ingeniería Informática en UADE. Trabajo con TypeScript, React, Node.js, Python y PostgreSQL, y administro los servidores Linux donde corren mis proyectos.",
      en: "I'm Lucas Ramos, a programming technician and Computer Engineering student at UADE in Buenos Aires. I work with TypeScript, React, Node.js, Python and PostgreSQL, and I run the Linux servers my projects live on.",
    },
    ctaPrimary: { es: "Ver proyectos", en: "See my work" },
    ctaCv: { es: "Ver CV", en: "View resume" },
  },
  sections: {
    work: {
      title: { es: "Proyectos", en: "Work" },
      subtitle: {
        es: "Sistemas para clientes, instituciones y equipos. En cada uno cuento qué problema había y cómo lo resolví.",
        en: "Systems for clients, institutions and teams. Each one explains the problem and how I solved it.",
      },
      filterLabel: { es: "Filtrar proyectos", en: "Filter projects" },
      filters: {
        all: { es: "Todos", en: "All" },
        production: { es: "Producción", en: "Production" },
        other: { es: "Otros", en: "Other" },
        private: { es: "Privados", en: "Private" },
      },
      open: { es: "Ver detalle", en: "Read more" },
      repoLink: { es: "Repositorio", en: "Repository" },
      liveLink: { es: "Ver sitio", en: "Visit site" },
      codePrivateNote: { es: "El código es privado.", en: "The code is private." },
      sheet: {
        problem: { es: "El problema", en: "The problem" },
        build: { es: "Cómo está hecho", en: "How it works" },
        stack: { es: "Tecnologías", en: "Technologies" },
        close: { es: "Cerrar", en: "Close" },
      },
    },
    experience: {
      title: { es: "Experiencia", en: "Experience" },
    },
    specs: {
      title: { es: "Tecnologías y formación", en: "Technologies and education" },
      educationTitle: { es: "Educación", en: "Education" },
      credentialsTitle: { es: "Certificaciones y premios", en: "Certifications and awards" },
      verify: { es: "Verificar", en: "Verify" },
    },
    music: {
      title: { es: "También estudio piano y canto", en: "I also study piano and voice" },
      body: {
        es: "Desde 2022 curso el Profesorado de Instrumento en el Conservatorio Julián Aguirre, en paralelo con la programación. Este piano genera el sonido en el navegador: se toca con el mouse, con el dedo o con las teclas A a K.",
        en: "Since 2022 I've been working towards a music teaching degree at the Julián Aguirre conservatory, alongside programming. This piano makes its sound in the browser: play it with your mouse, a finger or the A to K keys.",
      },
      community: {
        es: "También soy voluntario en Estudiantes Organizados y fui mentor de equipos de estudiantes en Discover Data, de Oracle.",
        en: "I also volunteer with Estudiantes Organizados and have mentored student teams in Oracle's Discover Data program.",
      },
    },
    contact: {
      title: { es: "Hablemos", en: "Get in touch" },
      subtitle: {
        es: "Busco un puesto de desarrollo backend o full-stack. También tomo proyectos freelance.",
        en: "I'm looking for a backend or full-stack developer role. I also take on freelance projects.",
      },
      copyEmail: { es: "Copiar email", en: "Copy email" },
      emailCopied: { es: "Email copiado", en: "Email copied" },
      sendEmail: { es: "Escribirme", en: "Email me" },
    },
  },
  notFound: {
    title: { es: "Esta página no existe", en: "This page doesn't exist" },
    body: {
      es: "El enlace puede estar mal escrito o apuntar a algo que ya no está.",
      en: "The link may be mistyped, or point to something that has moved.",
    },
    home: { es: "Ir al inicio", en: "Go to the home page" },
  },
  command: {
    label: { es: "Buscar en el sitio", en: "Search this site" },
    placeholder: { es: "Buscar sección, proyecto o acción", en: "Search sections, projects or actions" },
    empty: { es: "Sin resultados.", en: "No results." },
    groups: {
      navigate: { es: "Secciones", en: "Sections" },
      actions: { es: "Acciones", en: "Actions" },
      projects: { es: "Proyectos", en: "Projects" },
    },
    toggleTheme: { es: "Cambiar entre modo claro y oscuro", en: "Switch between light and dark mode" },
    toggleLang: { es: "Ver en inglés", en: "View in Spanish" },
    openCv: { es: "Abrir CV", en: "Open resume" },
    openGithub: { es: "Abrir GitHub", en: "Open GitHub" },
    openLinkedin: { es: "Abrir LinkedIn", en: "Open LinkedIn" },
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "timbrarg-urgrowup",
    title: "Timbrarg · UrGrowUp",
    subtitle: {
      es: "Timbre QR con videollamada en el navegador",
      en: "QR doorbell with in-browser video calls",
    },
    year: "2026",
    category: "production",
    featured: true,
    organization: { es: "Producto SaaS", en: "SaaS product" },
    summary: {
      es: "El visitante escanea un código QR en la puerta y llama al residente desde el navegador, sin instalar nada. Sirve para casas, PH y edificios con varias unidades.",
      en: "Visitors scan a QR code at the door and call the resident from their browser, with nothing to install. It works for houses and for buildings with several units.",
    },
    problem: {
      es: "Un portero eléctrico necesita cableado y mantenimiento, y sólo se atiende desde adentro. Si no hay nadie en casa, la visita se pierde.",
      en: "A wired intercom needs cabling and upkeep, and can only be answered from inside. If nobody is home, the visit is missed.",
    },
    build: {
      es: "El frontend es una SPA en React con Vite. Un backend en Node 20 coordina la llamada por Socket.io, y después el video del visitante y el audio en ambos sentidos viajan por WebRTC entre los dos navegadores. El aviso al residente llega por un bot de Telegram. Los datos están en PostgreSQL 16 con Prisma, y todo corre en Docker publicado con Cloudflare Tunnel.",
      en: "The frontend is a React SPA built with Vite. A Node 20 backend sets up the call over Socket.io, then the visitor's video and two-way audio travel over WebRTC between both browsers. Residents are notified by a Telegram bot. Data lives in PostgreSQL 16 with Prisma, and everything runs in Docker behind a Cloudflare Tunnel.",
    },
    stack: ["TypeScript", "React", "Node.js", "WebRTC", "Socket.io", "PostgreSQL", "Prisma", "Docker", "Cloudflare Tunnel"],
    repoUrl: "https://github.com/lucassebastianramos/URGROWTHPARTNER",
    liveUrl: "https://www.urgrowup.com",
    image: "/screenshots/timbrarg.png",
    imageAlt: {
      es: "Página de inicio de Timbrarg, con un cartel QR y la pantalla de una llamada",
      en: "Timbrarg home page showing a QR sign and a call screen",
    },
  },
  {
    id: "tecnica7-web",
    title: "Escuela Técnica N°7 de Banfield",
    subtitle: { es: "Sitio oficial de la escuela", en: "Official school website" },
    year: "2025 – 2026",
    category: "production",
    featured: true,
    organization: { es: 'E.E.S.T. N°7 “Manuel Sadosky”', en: 'E.E.S.T. No. 7 “Manuel Sadosky”' },
    summary: {
      es: "Rehíce el sitio de la escuela donde me recibí y lo puse en producción en tecnica7ldz.edu.ar, con acceso de usuarios y un asistente que responde consultas.",
      en: "I rebuilt the website of the school I graduated from and put it into production at tecnica7ldz.edu.ar, with user accounts and an assistant that answers questions.",
    },
    problem: {
      es: "El sitio anterior era estático y estaba desactualizado. La escuela necesitaba uno que se pudiera mantener, con gestión de contenidos y consultas, en su dominio oficial.",
      en: "The previous site was static and out of date. The school needed one it could maintain, with content and enquiry management, on its official domain.",
    },
    build: {
      es: "Frontend en React con Vite y Tailwind. Backend en Express y TypeScript, con autenticación JWT, PostgreSQL con Prisma y correos con Nodemailer. El asistente usa la API de Gemini. Corre en Docker detrás de Nginx y yo administro el DNS en Cloudflare.",
      en: "React frontend with Vite and Tailwind. Express and TypeScript backend with JWT authentication, PostgreSQL with Prisma, and email through Nodemailer. The assistant uses the Gemini API. It runs in Docker behind Nginx, and I manage the DNS in Cloudflare.",
    },
    stack: ["TypeScript", "React", "Express", "PostgreSQL", "Prisma", "Gemini API", "Docker", "Nginx", "Cloudflare"],
    repoUrl: "https://github.com/lucassebastianramos/tecnica7-manuel-sadosky-web",
    liveUrl: "https://www.tecnica7ldz.edu.ar/",
    image: "/screenshots/tecnica7.png",
    imageAlt: {
      es: "Página de inicio del sitio de la Escuela Técnica N°7",
      en: "Home page of the Technical School No. 7 website",
    },
  },
  {
    id: "estetica-javo",
    title: "Estética Javo",
    subtitle: { es: "Sitio con reservas y pagos online", en: "Website with online booking and payments" },
    year: "2026",
    category: "production",
    organization: { es: "Cliente, Adrogué", en: "Client, Adrogué" },
    summary: {
      es: "Sitio de un centro de estética donde los clientes reservan turno y pagan con Mercado Pago.",
      en: "Website for a beauty clinic where clients book appointments and pay with Mercado Pago.",
    },
    problem: {
      es: "El centro necesitaba tomar reservas y cobrar desde la web, medir las visitas aunque hubiera bloqueadores de anuncios y gastar poco en servidores.",
      en: "The clinic needed to take bookings and payments online, measure visits even with ad blockers, and keep hosting costs low.",
    },
    build: {
      es: "Frontend en React y TypeScript, backend en Express con PostgreSQL y Prisma, y cobros con el SDK de Mercado Pago. La medición pasa por Cloudflare Tag Gateway. Está alojado en Ubuntu Server sobre Oracle Cloud, que configuro y mantengo yo.",
      en: "React and TypeScript frontend, Express backend with PostgreSQL and Prisma, and payments through the Mercado Pago SDK. Analytics go through Cloudflare Tag Gateway. It's hosted on Ubuntu Server in Oracle Cloud, which I set up and maintain.",
    },
    stack: ["TypeScript", "React", "Express", "PostgreSQL", "Prisma", "Mercado Pago", "Cloudflare", "Oracle Cloud"],
    image: "/screenshots/estetica-javo.png",
    imageAlt: {
      es: "Página de inicio de Estética Javo con el formulario de reserva",
      en: "Estética Javo home page with its booking form",
    },
  },
  {
    id: "bulonarg-shop",
    title: "Bulonarg",
    subtitle: { es: "Catálogo que se actualiza desde Excel", en: "Catalog that updates from Excel" },
    year: "2025 – 2026",
    category: "production",
    organization: { es: "Cliente, Banfield", en: "Client, Banfield" },
    summary: {
      es: "Catálogo y panel de gestión para una bulonera. Los productos y precios se cargan desde las mismas planillas que ya usaba el negocio.",
      en: "Catalog and admin panel for a fastener store. Products and prices are loaded from the same spreadsheets the business already used.",
    },
    problem: {
      es: "El negocio maneja miles de bulones, tuercas y tornillos, con listas de precios en planillas que cambian seguido. Actualizarlas y asesorar a cada cliente llevaba mucho tiempo.",
      en: "The store carries thousands of bolts, nuts and screws, with price lists in spreadsheets that change often. Updating them and advising each customer took a lot of time.",
    },
    build: {
      es: "React y TypeScript en el frontend, Express y Prisma en el backend, con acceso por JWT para administrar ofertas y clientes. La importación lee CSV y Excel. Un asistente con Gemini responde consultas técnicas. Tiene tests con Vitest.",
      en: "React and TypeScript on the frontend, Express and Prisma on the backend, with JWT access to manage offers and customers. The importer reads CSV and Excel. A Gemini assistant answers technical questions. It's tested with Vitest.",
    },
    stack: ["TypeScript", "React", "Express", "Prisma", "Gemini API", "CSV", "Excel", "Vitest"],
    image: "/screenshots/bulonarg.png",
    imageAlt: { es: "Página de inicio de Bulonarg", en: "Bulonarg home page" },
  },
  {
    id: "sistema-expedientes",
    title: "Expedientes de la Ley Pierri",
    subtitle: { es: "De un Excel por empleado a una sola base", en: "From one spreadsheet per clerk to one database" },
    year: "2025",
    category: "production",
    organization: { es: "Municipalidad de Lomas de Zamora", en: "Municipality of Lomas de Zamora" },
    summary: {
      es: "Sistema interno para seguir los expedientes de regularización de viviendas de la Secretaría de Hábitat y Tierras.",
      en: "Internal system for tracking housing title cases at the Housing and Land Secretariat.",
    },
    problem: {
      es: "Cada empleado llevaba los expedientes en su propio Excel, con columnas y criterios distintos. Había duplicados, datos que no coincidían y trámites difíciles de seguir entre áreas.",
      en: "Each clerk tracked cases in their own spreadsheet, with different columns and criteria. There were duplicates, conflicting data, and cases that were hard to follow between departments.",
    },
    build: {
      es: "Primero relevé el circuito con los empleados y estudié las reglas de la ley. Con eso diseñé un esquema en PostgreSQL y unifiqué las planillas. El sistema usa React, Node.js y Prisma, y corre en una máquina virtual con Ubuntu Server.",
      en: "I started by mapping the process with the staff and studying the law's requirements. From that I designed a PostgreSQL schema and merged the spreadsheets. The system uses React, Node.js and Prisma, and runs on an Ubuntu Server virtual machine.",
    },
    stack: ["PostgreSQL", "Prisma", "TypeScript", "React", "Node.js", "Ubuntu Server"],
  },
  {
    id: "churn-insight",
    title: "Churn Insight",
    subtitle: { es: "API que predice el abandono de clientes", en: "API that predicts customer churn" },
    year: "2025 – 2026",
    category: "other",
    organization: { es: "Hackathon Latam G8, Oracle ONE y No Country", en: "Latam G8 Hackathon, Oracle ONE and No Country" },
    summary: {
      es: "API REST en Java que expone un modelo de abandono de clientes. La hicimos entre seis personas durante la hackathon.",
      en: "Java REST API that exposes a customer churn model. Six of us built it during the hackathon.",
    },
    problem: {
      es: "Había que integrar un modelo predictivo en un backend documentado, que otro equipo pudiera consumir, dentro del plazo de la hackathon.",
      en: "We had to put a predictive model behind a documented backend that another team could use, within the hackathon deadline.",
    },
    build: {
      es: "Servicio en Spring Boot organizado con Clean Architecture, con validación de entradas y documentación OpenAPI. La capa de servicios conecta la API con la lógica de predicción.",
      en: "Spring Boot service organized with Clean Architecture, with input validation and OpenAPI documentation. The service layer connects the API to the prediction logic.",
    },
    stack: ["Java", "Spring Boot", "REST", "OpenAPI"],
  },
  {
    id: "sistema-stock-csharp",
    title: "Sistema de stock",
    subtitle: { es: "Inventario en C# con Blazor Server", en: "Inventory in C# with Blazor Server" },
    year: "2025",
    category: "other",
    organization: { es: "Proyecto escolar, E.E.S.T. N°7", en: "School project, E.E.S.T. No. 7" },
    summary: {
      es: "Aplicación de control de inventario separada en capas, con SQL Server.",
      en: "Inventory control application split into layers, with SQL Server.",
    },
    problem: {
      es: "El objetivo era mantener la lógica de negocio fuera de la interfaz, para poder probarla y cambiarla sin romper el resto.",
      en: "The goal was to keep business logic out of the interface, so it could be tested and changed without breaking the rest.",
    },
    build: {
      es: "Blazor Server sobre .NET, con capas de presentación, servicios, repositorios y acceso a datos conectadas por inyección de dependencias. Los movimientos de stock se guardan en transacciones.",
      en: "Blazor Server on .NET, with presentation, service, repository and data access layers connected through dependency injection. Stock movements are saved in transactions.",
    },
    stack: ["C#", ".NET", "Blazor Server", "SQL Server"],
  },
  {
    id: "mapeo-territorial",
    title: "Mapeo territorial",
    subtitle: { es: "Mapas de barrios a partir de una ordenanza", en: "Neighborhood maps built from an ordinance" },
    year: "2025",
    category: "other",
    organization: { es: "Datos geográficos, Almirante Brown", en: "Geographic data, Almirante Brown" },
    summary: {
      es: "Panel con mapas por localidad para seguir incidencias, dibujados a partir del texto de una ordenanza municipal.",
      en: "Dashboard with maps by district for tracking incidents, drawn from the text of a municipal ordinance.",
    },
    problem: {
      es: "Los límites de los barrios sólo existían como texto: listas de calles en la Ordenanza 13.906. No había un mapa para trabajar.",
      en: "Neighborhood boundaries only existed as text: lists of streets in Ordinance 13,906. There was no map to work with.",
    },
    build: {
      es: "Un script en Python geocodifica las intersecciones con Nominatim, guarda los resultados en caché y arma polígonos GeoJSON. El panel, en React con Leaflet y Recharts, los muestra por localidad, importa planillas Excel, exporta reportes en PDF y tiene permisos por rol.",
      en: "A Python script geocodes street intersections with Nominatim, caches the results and builds GeoJSON polygons. The React dashboard, with Leaflet and Recharts, shows them by district, imports Excel files, exports PDF reports and has role-based permissions.",
    },
    stack: ["Python", "GeoJSON", "React", "TypeScript", "Leaflet", "Recharts"],
  },
  {
    id: "python-automation-agent",
    title: "Automatización de carga de datos",
    subtitle: { es: "Script en Python para tareas repetitivas", en: "Python script for repetitive tasks" },
    year: "2026",
    category: "private",
    organization: { es: "Herramienta personal", en: "Personal tool" },
    summary: {
      es: "Automatiza tareas repetitivas en sistemas web y CRM, normaliza datos de contacto y deja un reporte de cada ejecución.",
      en: "Automates repetitive work in web and CRM systems, cleans up contact data and leaves a report of every run.",
    },
    problem: {
      es: "Copiar datos a mano entre sistemas y planillas lleva tiempo, genera errores de formato y no deja registro de qué se hizo.",
      en: "Copying data by hand between systems and spreadsheets takes time, causes formatting errors and leaves no record of what was done.",
    },
    build: {
      es: "Programa de línea de comandos con asyncio y Playwright. Tiene un modo de prueba que lista los cambios sin aplicarlos y otro que procesa un solo registro. Valida teléfonos y contactos, y guarda logs y reportes en CSV.",
      en: "Command-line program using asyncio and Playwright. It has a dry-run mode that lists changes without applying them, and another that processes a single record. It validates phone numbers and contacts, and saves logs and CSV reports.",
    },
    stack: ["Python", "asyncio", "Playwright", "CSV"],
  },
  {
    id: "san-lucas-pwa",
    title: "Fundación Pastoral San Lucas",
    subtitle: { es: "Gestión de becas universitarias", en: "University scholarship management" },
    year: "2026",
    category: "private",
    organization: { es: "Con el equipo Codekatzen", en: "With the Codekatzen team" },
    summary: {
      es: "Sitio y aplicación instalable para postularse a becas, seguirlas y administrarlas.",
      en: "Website and installable app for applying to, tracking and managing scholarships.",
    },
    problem: {
      es: "La fundación necesitaba reunir postulaciones, documentación y comunicación en un solo lugar, cómodo de usar desde el celular.",
      en: "The foundation needed applications, documents and communication in one place that was easy to use from a phone.",
    },
    build: {
      es: "Aplicación en TypeScript que se instala como PWA, con recorridos distintos para postulantes, becarios y coordinación.",
      en: "TypeScript application that installs as a PWA, with separate flows for applicants, scholarship holders and coordinators.",
    },
    stack: ["TypeScript", "PWA"],
    image: "/screenshots/san-lucas.png",
    imageAlt: {
      es: "Página de inicio de la Fundación Pastoral Universitaria San Lucas",
      en: "Home page of Fundación Pastoral Universitaria San Lucas",
    },
  },
  {
    id: "hackathon-labitconf",
    title: "Educación financiera para billeteras",
    subtitle: { es: "Módulos que se integran por API", en: "Learning modules delivered through an API" },
    year: "2026",
    category: "private",
    organization: { es: "Hackathon Labitconf, equipo Codekatzen", en: "Labitconf Hackathon, Codekatzen team" },
    summary: {
      es: "Prototipo de módulos de educación financiera para integrar en billeteras virtuales y bancos.",
      en: "Prototype of financial education modules that digital wallets and banks can embed.",
    },
    problem: {
      es: "La educación financiera de estas apps suele estar en un blog aparte, lejos del momento en que la persona decide ahorrar o invertir.",
      en: "Financial education in these apps usually sits in a separate blog, far from the moment people decide to save or invest.",
    },
    build: {
      es: "Backend modular en Python que ofrece los contenidos por API, para mostrarlos dentro de la app del banco o la billetera.",
      en: "Modular Python backend that serves the content through an API, so it can appear inside the bank's or wallet's own app.",
    },
    stack: ["Python", "REST"],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "freelance",
    role: { es: "Desarrollador web full-stack", en: "Full-stack web developer" },
    organization: "Freelance",
    period: { es: "2024 – Actualidad", en: "2024 – Present" },
    location: { es: "Buenos Aires, híbrido", en: "Buenos Aires, hybrid" },
    bullets: {
      es: [
        "Desarrollé el sitio de Estética Javo, con reservas online y cobros por Mercado Pago.",
        "Desarrollé el catálogo de Bulonarg, que actualiza productos y precios desde planillas CSV y Excel.",
        "Configuro y mantengo servidores Ubuntu en Oracle Cloud y el DNS en Cloudflare.",
      ],
      en: [
        "Built the Estética Javo website, with online booking and Mercado Pago payments.",
        "Built the Bulonarg catalog, which updates products and prices from CSV and Excel files.",
        "Set up and maintain Ubuntu servers in Oracle Cloud and DNS in Cloudflare.",
      ],
    },
  },
  {
    id: "junior-achievement",
    role: { es: "Representante de red de escuelas", en: "School network representative" },
    organization: "Junior Achievement Argentina",
    period: { es: "Feb 2026 – Actualidad", en: "Feb 2026 – Present" },
    location: { es: "Argentina, remoto", en: "Argentina, remote" },
    bullets: {
      es: [
        "Llevo en Salesforce los registros, estados y reportes de las campañas educativas.",
        "Soy el contacto de directivos y docentes para que sus escuelas participen en los programas.",
      ],
      en: [
        "Keep records, statuses and reports for education campaigns in Salesforce.",
        "Act as the contact for principals and teachers so their schools can join the programs.",
      ],
    },
  },
  {
    id: "uade-becas",
    role: { es: "Colaborador, programa de becas", en: "Scholarship program collaborator" },
    organization: "UADE",
    period: { es: "Mar 2026 – Actualidad", en: "Mar 2026 – Present" },
    location: { es: "CABA, presencial", en: "Buenos Aires, on-site" },
    bullets: {
      es: ["Colaboro con el área de ingresos, hago visitas guiadas para futuros estudiantes y participo en jornadas y colaciones."],
      en: ["Support the admissions office, give campus tours to prospective students, and help at open days and graduations."],
    },
  },
  {
    id: "municipalidad-lomas",
    role: { es: "Pasante en sistemas", en: "Systems intern" },
    organization: "Municipalidad de Lomas de Zamora",
    period: { es: "Sep 2025 – Dic 2025", en: "Sep 2025 – Dec 2025" },
    location: { es: "Lomas de Zamora, presencial", en: "Lomas de Zamora, on-site" },
    bullets: {
      es: [
        "Relevé con el personal de Hábitat y Tierras cómo se tramitaban los expedientes de la Ley Pierri.",
        "Unifiqué en PostgreSQL las planillas de Excel que llevaba cada empleado y desarrollé el sistema interno con React, Node.js y Prisma.",
      ],
      en: [
        "Worked with Housing and Land staff to map how title cases under the Pierri Law were processed.",
        "Merged each clerk's Excel files into PostgreSQL and built the internal system with React, Node.js and Prisma.",
      ],
    },
  },
  {
    id: "tecnica7-infra",
    role: { es: "Administrador de infraestructura IT", en: "IT infrastructure administrator" },
    organization: 'E.E.S.T. N°7 “Manuel Sadosky”',
    period: { es: "Oct 2023 – Dic 2025", en: "Oct 2023 – Dec 2025" },
    location: { es: "Banfield, presencial", en: "Banfield, on-site" },
    bullets: {
      es: [
        "Administré servidores Windows Server 2025 y Ubuntu Server, bases PostgreSQL y servicios internos en Docker.",
        "Gestioné el dominio tecnica7ldz.edu.ar en Cloudflare y unifiqué la configuración de los laboratorios.",
      ],
      en: [
        "Ran Windows Server 2025 and Ubuntu Server machines, PostgreSQL databases and internal Docker services.",
        "Managed the tecnica7ldz.edu.ar domain in Cloudflare and standardized the computer labs.",
      ],
    },
  },
  {
    id: "oracle-discover-data",
    role: { es: "Mentor, Discover Data", en: "Mentor, Discover Data" },
    organization: "Oracle Education Foundation, Junior Achievement",
    period: { es: "2023 – Sep 2025", en: "2023 – Sep 2025" },
    location: { es: "Buenos Aires", en: "Buenos Aires" },
    bullets: {
      es: ["Participé en 2023 y 2024, y después acompañé a equipos nuevos en el análisis de datos con Oracle Analytics Cloud y la presentación final en Oracle."],
      en: ["Took part in 2023 and 2024, then mentored new teams through data analysis in Oracle Analytics Cloud and their final presentation at Oracle."],
    },
  },
];

export const TECH_SPECS: TechSpecRow[] = [
  {
    domain: { es: "Backend", en: "Backend" },
    items: ["Node.js", "Express", "Python", "Java (Spring Boot)", "C# (.NET)", "PHP", "REST"],
  },
  {
    domain: { es: "Frontend", en: "Frontend" },
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "WebRTC", "Leaflet"],
  },
  {
    domain: { es: "Datos", en: "Data" },
    items: ["PostgreSQL", "MySQL", "SQL Server", "Prisma", "Pandas", "Scikit-learn", "Oracle Analytics Cloud"],
  },
  {
    domain: { es: "Infraestructura", en: "Infrastructure" },
    items: ["Oracle Cloud", "Ubuntu Server", "Fedora Server", "Windows Server", "Docker", "Nginx", "Cloudflare", "Git"],
  },
  {
    domain: { es: "IA y CRM", en: "AI and CRM" },
    items: ["Gemini API", "Spring AI", "Salesforce"],
  },
];

export const SPOKEN_LANGUAGES: LocalizedText = {
  es: "Español nativo, inglés B2, alemán básico",
  en: "Native Spanish, English B2, basic German",
};

export const EDUCATION: EducationItem[] = [
  {
    degree: { es: "Ingeniería Informática", en: "Computer Engineering" },
    institution: "Universidad Argentina de la Empresa (UADE)",
    period: { es: "2026 – 2030", en: "2026 – 2030" },
    note: { es: "Primer año completo.", en: "First year completed." },
  },
  {
    degree: { es: "Técnico en Programación", en: "Programming Technician" },
    institution: 'E.E.S.T. N°7 “Manuel Sadosky”, Banfield',
    period: { es: "2019 – 2025", en: "2019 – 2025" },
  },
  {
    degree: { es: "Profesorado de Instrumento, piano y canto", en: "Music teaching degree, piano and voice" },
    institution: "Conservatorio Julián Aguirre",
    period: { es: "2022 – En curso", en: "2022 – Present" },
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
  },
  {
    title: {
      es: "Oracle Next Education (ONE): Tech Advanced y Back End, G8",
      en: "Oracle Next Education (ONE): Tech Advanced and Back End, G8",
    },
    issuer: "Oracle, Alura Latam",
    year: "2025 – 2026",
  },
  {
    title: {
      es: "Mastering the Art of Prompting",
      en: "Mastering the Art of Prompting",
    },
    issuer: "IBM",
    year: "2026",
    verifyUrl:
      "https://skills.yourlearning.ibm.com/certificate/share/a8101d1ce6ewogICJvYmplY3RUeXBlIiA6ICJBQ1RJVklUWSIsCiAgImxlYXJuZXJDTlVNIiA6ICI4MTA4NTIwUkVHIiwKICAib2JqZWN0SWQiIDogIkFMTS1DT1VSU0VfNDA1ODg1OCIKfQa3adc0d001-10",
  },
  {
    title: {
      es: "Hackathon Latam G8",
      en: "Latam G8 Hackathon",
    },
    issuer: "United Latino Students Association / No Country",
    year: "2026",
    verifyUrl: "https://credsverse.com/credentials/ad4db32c-1ad1-4587-b3ce-032571129320",
  },
  {
    title: {
      es: "Discover Data: análisis de datos sobre los ODS",
      en: "Discover Data: SDG data analysis",
    },
    issuer: "Oracle Education Foundation",
    year: "2023 – 2024",
  },
];

export function t(text: LocalizedText, locale: Locale): string {
  return text[locale];
}
