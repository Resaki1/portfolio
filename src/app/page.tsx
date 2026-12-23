import type { Metadata } from "next";
import About from "@/components/About/About";
import Contact from "@/components/Contact/Contact";
import Hero from "@/components/Hero/Hero";
import HeroBackground from "@/components/Hero/HeroBackground";
import Projects from "@/components/Projects/Projects";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/`,
  mainEntity: {
    "@type": "Person",
    name: "Christian Reski",
    alternateName: "Chris Reski",
    jobTitle: "Software Developer",
    url: `${SITE_URL}/`,
    email: "mailto:info@resaki.de",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Freiburg",
      addressCountry: "DE",
    },
    knowsAbout: ["React", "Next.js", "Vue", "Nuxt", "TypeScript", "WebGPU"],
    sameAs: [
      "https://www.linkedin.com/in/christianreski/",
      "https://github.com/Resaki1",
    ],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static data, "<" is escaped
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HeroBackground />
      <header>
        <Hero />
      </header>
      <main>
        <About />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
