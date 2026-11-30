import { siteConfig } from "@/lib/siteConfig";

// `<` escaped so content can never close the script tag.
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.siteUrl}/#organization`,
      name: siteConfig.name,
      url: `${siteConfig.siteUrl}/`,
      logo: `${siteConfig.siteUrl}${siteConfig.logo}`,
      image: `${siteConfig.siteUrl}${siteConfig.socialOg}`,
      description: siteConfig.description,
      email: siteConfig.email,
      ...(siteConfig.telephone ? { telephone: siteConfig.telephone } : {}),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: siteConfig.email,
        ...(siteConfig.telephone ? { telephone: siteConfig.telephone } : {}),
        areaServed: "TR",
        availableLanguage: "Turkish",
      },
      ...(siteConfig.sameAs.length ? { sameAs: siteConfig.sameAs } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.siteUrl}/#website`,
      name: siteConfig.name,
      url: `${siteConfig.siteUrl}/`,
      inLanguage: "tr-TR",
      publisher: { "@id": `${siteConfig.siteUrl}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      name: siteConfig.name,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: `${siteConfig.siteUrl}/`,
      description: siteConfig.description,
      publisher: { "@id": `${siteConfig.siteUrl}/#organization` },
    },
  ],
};

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
