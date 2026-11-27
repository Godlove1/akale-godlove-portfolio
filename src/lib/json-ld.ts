import {
  CREDENTIALS,
  EXPERTISE,
  FAQ,
  PERSON,
  PROJECTS,
  SERVICES,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL,
} from "@/lib/config"

const personId = `${SITE_URL}/#person`
const websiteId = `${SITE_URL}/#website`
const webpageId = `${SITE_URL}/#webpage`
const serviceId = `${SITE_URL}/#service`
const faqId = `${SITE_URL}/#faq`
const workId = `${SITE_URL}/#work`

export function getJsonLdGraph(): Record<string, unknown> {
  const projectEntities = PROJECTS.map((project) => ({
    "@type": "CreativeWork",
    "@id": `${SITE_URL}/#project-${project.slug}`,
    name: project.title,
    genre: project.category,
    description: `${project.tagline}. ${project.description} Result: ${project.impact}`,
    image: `${SITE_URL}${project.image}`,
    url: project.caseStudy
      ? `${SITE_URL}/work/${project.slug}`
      : project.link !== "#"
        ? project.link
        : `${SITE_URL}/#portfolio`,
    creator: { "@id": personId },
    author: { "@id": personId },
    keywords: project.technologies.join(", "),
  }))

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: PERSON.name,
        alternateName: ["Akale", "AG", "Godlove Akale"],
        givenName: PERSON.firstName,
        familyName: PERSON.lastName,
        jobTitle: PERSON.headline,
        description: PERSON.bio,
        disambiguatingDescription:
          "Software engineer and product builder in Buea, Cameroon who builds web apps, APIs, mobile software, and AI-powered products for African and global teams.",
        url: SITE_URL,
        image: {
          "@type": "ImageObject",
          url: `${SITE_URL}/akale-godlove.webp`,
          contentUrl: `${SITE_URL}/akale-godlove.webp`,
          caption: `${PERSON.name} — ${PERSON.headline}`,
          width: 900,
          height: 900,
        },
        email: `mailto:${PERSON.email}`,
        telephone: PERSON.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Buea",
          addressRegion: "South West Region",
          addressCountry: "CM",
        },
        nationality: {
          "@type": "Country",
          name: "Cameroon",
        },
        homeLocation: {
          "@type": "Place",
          name: PERSON.location,
          geo: {
            "@type": "GeoCoordinates",
            latitude: 4.1527,
            longitude: 9.2416,
          },
        },
        knowsLanguage: ["en", "fr"],
        knowsAbout: EXPERTISE,
        alumniOf: CREDENTIALS.map((credential) => ({
          "@type": "EducationalOrganization",
          name: credential.issuer,
          url: credential.url,
        })),
        hasCredential: CREDENTIALS.map((credential) => ({
          "@type": "EducationalOccupationalCredential",
          name: credential.title,
          credentialCategory: "certificate",
          dateCreated: credential.year,
          recognizedBy: { "@type": "Organization", name: credential.issuer },
        })),
        sameAs: [
          SOCIAL.github,
          SOCIAL.linkedin,
          SOCIAL.twitter,
          SOCIAL.instagram,
          SITE_URL,
        ],
        hasOccupation: {
          "@type": "Occupation",
          name: PERSON.headline,
          occupationLocation: {
            "@type": "City",
            name: "Buea",
          },
          skills: EXPERTISE.join(", "),
        },
        worksFor: {
          "@type": "Organization",
          name: `${SITE_NAME} Independent Engineering`,
          url: SITE_URL,
        },
        contactPoint: {
          "@type": "ContactPoint",
          email: PERSON.email,
          telephone: PERSON.phone,
          contactType: "sales",
          availableLanguage: ["English", "French"],
          areaServed: "Worldwide",
        },
        subjectOf: { "@id": webpageId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: ["Akale Godlove Portfolio", "akalegodlove.com"],
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": personId },
        about: { "@id": personId },
      },
      {
        "@type": ["ProfilePage", "WebPage"],
        "@id": webpageId,
        url: SITE_URL,
        name: `${SITE_NAME} | ${PERSON.headline}`,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        mainEntity: { "@id": personId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/akale-godlove.webp`,
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["#hero-heading", "#about-heading"],
        },
        significantLink: PROJECTS.filter((project) => project.link !== "#").map(
          (project) => project.link,
        ),
        hasPart: [{ "@id": faqId }, { "@id": workId }, { "@id": serviceId }],
      },
      {
        "@type": "ProfessionalService",
        "@id": serviceId,
        name: `${SITE_NAME} — Software Engineering and Product Building`,
        url: `${SITE_URL}/#services`,
        image: `${SITE_URL}/akale-godlove.webp`,
        description:
          "Custom web applications, APIs, mobile apps, AI product features, technical SEO, and consulting for founders and teams in Cameroon, Africa, the United States, Canada, the United Kingdom, and remote markets.",
        provider: { "@id": personId },
        founder: { "@id": personId },
        areaServed: [
          { "@type": "Country", name: "Cameroon" },
          { "@type": "Country", name: "Nigeria" },
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "Canada" },
          { "@type": "Country", name: "United Kingdom" },
          "Worldwide",
        ],
        serviceType: SERVICES.map((service) => service.title),
        knowsAbout: EXPERTISE,
        priceRange: "$$",
        contactPoint: {
          "@type": "ContactPoint",
          email: PERSON.email,
          telephone: PERSON.phone,
          contactType: "customer service",
          availableLanguage: ["English", "French"],
        },
      },
      {
        "@type": "ItemList",
        "@id": workId,
        name: `${SITE_NAME} production software`,
        description: "Selected products and platforms built by Akale Godlove.",
        numberOfItems: PROJECTS.length,
        itemListElement: projectEntities.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: typeof project.url === "string" ? project.url : SITE_URL,
          item: project,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: SITE_URL,
        mainEntity: FAQ.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/#about` },
          { "@type": "ListItem", position: 3, name: "Services", item: `${SITE_URL}/#services` },
          { "@type": "ListItem", position: 4, name: "Work", item: `${SITE_URL}/#portfolio` },
          { "@type": "ListItem", position: 5, name: "Contact", item: `${SITE_URL}/#contact` },
        ],
      },
    ],
  }
}
