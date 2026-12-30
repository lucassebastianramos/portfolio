import { PortfolioShell } from "@/components/PortfolioShell";
import { PROFILE } from "@/data/portfolio";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  url: PROFILE.portfolioUrl,
  jobTitle: "Desarrollador backend y full-stack",
  address: { "@type": "PostalAddress", addressLocality: "Buenos Aires", addressCountry: "AR" },
  affiliation: { "@type": "CollegeOrUniversity", name: "Universidad Argentina de la Empresa" },
  sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <PortfolioShell />
    </>
  );
}
