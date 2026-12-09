import type { Metadata } from "next";
import React from "react";
import { QuoteBuilder } from "@/components/quote/QuoteBuilder";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site";
import { getSiteLayoutSettings } from "@/sanity/lib/queries";

const CONTACT_TITLE = `Request Tooling Quote & Contact | ${siteConfig.name}`;
const CONTACT_DESCRIPTION =
  "Request a tooling quote from SMMIPL in IMT Manesar, Gurugram for plastic moulds, casting dies, spares, sheet metal tools & chrome plating.";

export const metadata: Metadata = {
  title: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: CONTACT_TITLE,
    description: CONTACT_DESCRIPTION,
    url: "/contact",
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary",
    title: CONTACT_TITLE,
    description: CONTACT_DESCRIPTION,
  },
};

export default async function ContactPage() {
  const settings = await getSiteLayoutSettings();
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  const contactStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
        { "@type": "ListItem", position: 2, name: "Contact Us", item: `${baseUrl}/contact` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: CONTACT_TITLE,
      description: CONTACT_DESCRIPTION,
      url: `${baseUrl}/contact`,
      mainEntity: {
        "@type": "Organization",
        name: siteConfig.legalName,
        telephone: settings.phonePrimary,
        email: settings.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: settings.address,
          addressLocality: "IMT Manesar, Gurugram",
          addressRegion: "Haryana",
          postalCode: "122052",
          addressCountry: "IN",
        },
      },
    },
  ];

  return (
    <div className="pt-20 sm:pt-24">
      <JsonLd data={contactStructuredData} />
      <QuoteBuilder asHeadingOne />
    </div>
  );
}
