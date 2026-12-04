import { About } from "@/components/about";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { EducationAndContact, Footer, GitHubSection, Projects, Skills } from "@/components/sections";
import { profile } from "@/data/profile";

/** Structured data so search engines understand who the site is about. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
  alumniOf: { "@type": "EducationalOrganization", name: profile.education.institute },
  sameAs: [profile.github, ...(profile.linkedin ? [profile.linkedin] : [])],
  url: profile.siteUrl,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <GitHubSection />
        <EducationAndContact />
      </main>
      <Footer />
    </>
  );
}
