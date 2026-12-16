import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { PageVisual } from "@/components/ui/PageVisual";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeIn, MaskedHeadline } from "@/components/about/AboutMotion";
import { CareersBoard } from "@/components/careers/CareersBoard";
import { JsonLd } from "@/components/seo/JsonLd";
import { CAREERS_CONFIG } from "@/lib/careers-config";
import { siteConfig } from "@/lib/site";

const CAREERS_TITLE = `Tool Room & CNC Engineering Careers | ${siteConfig.name}`;
const CAREERS_DESCRIPTION =
  "Hiring VMC CNC programmers, mould designers, EDM & wire-cut operators, fitters, and quality engineers at SMMIPL IMT Manesar, Gurugram.";

export const metadata: Metadata = {
  title: CAREERS_TITLE,
  description: CAREERS_DESCRIPTION,
  alternates: {
    canonical: "/careers",
  },
  openGraph: {
    title: CAREERS_TITLE,
    description: CAREERS_DESCRIPTION,
    url: "/careers",
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary",
    title: CAREERS_TITLE,
    description: CAREERS_DESCRIPTION,
  },
};

export default function CareersPage() {
  const { hero, departments, roles } = CAREERS_CONFIG;
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  const careersStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
        { "@type": "ListItem", position: 2, name: "Careers", item: `${baseUrl}/careers` },
      ],
    },
    ...roles.map((role) => ({
      "@context": "https://schema.org",
      "@type": "JobPosting",
      title: role.title,
      description: `${role.summary} Requirements: ${role.requirements.join("; ")}.`,
      employmentType: "FULL_TIME",
      hiringOrganization: {
        "@type": "Organization",
        name: siteConfig.legalName,
        sameAs: baseUrl,
      },
      jobLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.contact.address,
          addressLocality: "IMT Manesar, Gurugram",
          addressRegion: "Haryana",
          postalCode: "122052",
          addressCountry: "IN",
        },
      },
      experienceRequirements: role.experience,
      url: `${baseUrl}/careers`,
    })),
  ];

  return (
    <div className="bg-paper text-ink">
      <JsonLd data={careersStructuredData} />
      {/* SECTION 1: QUIET EDITORIAL HERO */}
      <section
        aria-labelledby="careers-hero-heading"
        className="page-lead lead-careers border-b border-line"
      >
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs text-muted font-body">
              <li>
                <Link
                  href={hero.breadcrumbHomeHref}
                  className="hover:text-ink transition-colors focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-2 rounded-xs"
                >
                  {hero.breadcrumbHomeLabel}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink font-medium">
                {hero.breadcrumbCurrent}
              </li>
            </ol>
          </nav>

          <div className="lead-grid">
            <div>
              <h1
                id="careers-hero-heading"
                className="page-title"
              >
                <MaskedHeadline
                  text={hero.heading}
                  highlightPhrase={hero.highlightPhrase}
                />
              </h1>

              <FadeIn immediate delay={0.12}>
                <p className="mt-5 text-neutral-600 text-base sm:text-lg leading-relaxed font-body max-w-[58ch]">
                  {hero.subtext}
                </p>
              </FadeIn>
            </div>
            <PageVisual src="/visuals/person.webp" />
          </div>

          <dl className="mt-12 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-line border-t border-line">
            {hero.facts.map((fact, idx) => (
              <div
                key={fact._id}
                className={`pt-6 pb-2 ${
                  idx === 0
                    ? "sm:pr-8"
                    : idx === hero.facts.length - 1
                      ? "sm:pl-8"
                      : "sm:px-8"
                }`}
              >
                <dd className="font-heading font-semibold text-xl sm:text-2xl text-ink tabular-nums">
                  {fact.value}
                </dd>
                <dt className="mt-1 text-xs sm:text-sm text-neutral-600 font-body">
                  {fact.label}
                </dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* SECTION 2: OPEN ROLES LEDGER + STICKY APPLICATION FORM */}
      <section aria-label="Open roles and application" className="py-16 md:py-24">
        <Container>
          <CareersBoard roles={roles} departments={departments} />
        </Container>
      </section>

      {/* SECTION 3: DIRECT PLANT WALK-IN / HR CONTACT STRIP (WCAG AA #B02418) */}
      <section
        aria-labelledby="careers-contact-heading"
        className="cta-band bg-brand-dark text-paper py-16 md:py-20"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <h2
                id="careers-contact-heading"
                className="font-heading font-semibold text-paper text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.15] tracking-[-0.015em]"
              >
                Prefer walking in or emailing your CV directly
              </h2>
              <p className="mt-3 text-paper/90 text-base leading-relaxed font-body max-w-[50ch]">
                Reach our plant office in IMT Manesar or write directly with
                your trade certificate or tooling portfolio.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
              <a
                href={`mailto:${siteConfig.contact.email}?subject=Career%20Application%20-%20SMMIPL`}
                className="group flex flex-col gap-2 text-paper/90 hover:text-paper transition-colors focus-visible:outline-2 focus-visible:outline-paper rounded-sm"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs text-paper/75">Email</span>
                <span className="font-medium break-all">
                  {siteConfig.contact.email}
                </span>
              </a>

              <a
                href={`tel:${siteConfig.contact.phonePrimary.replace(/[^0-9+]/g, "")}`}
                className="group flex flex-col gap-2 text-paper/90 hover:text-paper transition-colors focus-visible:outline-2 focus-visible:outline-paper rounded-sm"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs text-paper/75">Phone</span>
                <span className="font-mono font-medium tabular-nums">
                  {siteConfig.contact.phonePrimary}
                </span>
              </a>

              <a
                href={siteConfig.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-2 text-paper/90 hover:text-paper transition-colors focus-visible:outline-2 focus-visible:outline-paper rounded-sm"
              >
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs text-paper/75">Plant</span>
                <span className="font-medium">
                  Sector 7, IMT Manesar, Gurugram
                </span>
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
