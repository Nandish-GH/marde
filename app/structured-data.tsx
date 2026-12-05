import { site } from "./content";
import { canonicalSiteUrl } from "./metadata";

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function StructuredData() {
  const organizationId = new URL("#organization", canonicalSiteUrl).toString();
  const websiteId = new URL("#website", canonicalSiteUrl).toString();
  const description = site.description;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: site.legalName,
        alternateName: site.name,
        legalName: site.legalName,
        founder: { "@id": new URL("nandish/#person", canonicalSiteUrl).href },
        url: canonicalSiteUrl,
        logo: new URL("brand/marde-logo-stacked.png", canonicalSiteUrl).toString(),
        description,
        email: site.email,
        contactPoint: { "@type": "ContactPoint", email: site.email, contactType: "general inquiries", url: new URL("contact/", canonicalSiteUrl).href },
        address: { "@type": "PostalAddress", addressRegion: "NJ", addressCountry: "US" },
        sameAs: [site.instagram, site.tiktok, site.crunchbase, site.linkedin, site.wellfound],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: site.name,
        alternateName: site.legalName,
        url: canonicalSiteUrl,
        publisher: { "@id": organizationId },
      },
    ],
  };

  return <>
    {data["@graph"].map(entity => <JsonLd key={entity["@id"]} data={{ "@context": data["@context"], ...entity }} />)}
  </>;
}
