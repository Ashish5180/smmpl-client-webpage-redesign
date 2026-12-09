import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeIn, MaskedHeadline } from "@/components/about/AboutMotion";
import { MachineCarousel } from "@/components/infrastructure/MachineCarousel";
import { FacilityShowcase } from "@/components/infrastructure/FacilityShowcase";
import { JsonLd } from "@/components/seo/JsonLd";
import { INFRASTRUCTURE_CONFIG } from "@/lib/infrastructure-config";
import { siteConfig } from "@/lib/site";
import { getInfrastructureData } from "@/sanity/lib/infrastructure";

const INFRA_TITLE = `CNC VMC Tool Room & Mould Infrastructure | ${siteConfig.name}`;
const INFRA_DESCRIPTION =
  "IMT Manesar tool room: Phillips, STM, Cosmos & Zonjet VMCs up to 2600x1400x800 mm, 1-Ton EDM, Wire Cut, Gun Drill & 64-cavity mould lines.";

export const metadata: Metadata = {
  title: INFRA_TITLE,
  description: INFRA_DESCRIPTION,
  alternates: {
    canonical: "/infrastructure",
  },
  openGraph: {
    title: INFRA_TITLE,
    description: INFRA_DESCRIPTION,
    url: "/infrastructure",
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary",
    title: INFRA_TITLE,
    description: INFRA_DESCRIPTION,
  },
};

function HighlightedHeading({
  heading,
  highlight,
}: {
  heading: string;
  highlight: string;
}) {
  if (!highlight || !heading.includes(highlight)) {
    return <>{heading}</>;
  }
  const [before, after] = heading.split(highlight);
  return (
    <>
      {before}
      <span className="text-brand">{highlight}</span>
      {after}
    </>
  );
}

export default async function InfrastructurePage() {
  const { machines, facilities } = await getInfrastructureData();
  const { hero, machinesHeader, facilitiesHeader, strengthsHeader, strengths, cta } =
    INFRASTRUCTURE_CONFIG;
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  const infraStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
        { "@type": "ListItem", position: 2, name: "Infrastructure", item: `${baseUrl}/infrastructure` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: INFRA_TITLE,
      description: INFRA_DESCRIPTION,
      url: `${baseUrl}/infrastructure`,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: machines.map((m, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: `${m.brand} ${m.machineType} (${m.highlightSpec})`,
          description: m.scope,
        })),
      },
    },
  ];

  return (
    <div className="bg-paper text-ink">
      <JsonLd data={infraStructuredData} />
      {/* SECTION 1: QUIET ARCHITECTURAL HERO */}
      <section
        aria-labelledby="infra-hero-heading"
        className="bg-[#f9f9fb] pt-28 sm:pt-32 md:pt-36 pb-14 border-b border-line"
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

          <h1
            id="infra-hero-heading"
            className="font-heading font-semibold text-ink text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] tracking-[-0.025em] max-w-4xl"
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

          <dl className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-line border-t border-line">
            {hero.metrics.map((metric, idx) => (
              <div
                key={metric._id}
                className={`pt-6 pb-2 ${
                  idx === 0
                    ? "sm:pr-6"
                    : idx === hero.metrics.length - 1
                      ? "sm:pl-6"
                      : "sm:px-6"
                }`}
              >
                <dd className="font-heading font-semibold text-xl sm:text-2xl text-ink tabular-nums">
                  {metric.value}
                </dd>
                <dt className="mt-1 text-xs sm:text-sm text-neutral-600 font-body">
                  {metric.label}
                </dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* SECTION 2: OUR MACHINE — SMOOTH ANIMATED CAROUSEL */}
      <section aria-labelledby="infra-machines-heading" className="py-20 md:py-28">
        <Container>
          <FadeIn>
            <div className="max-w-2xl mb-10 md:mb-12">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-5 h-[2px] bg-brand inline-block" />
                <span className="eyebrow text-neutral-600">
                  {machinesHeader.eyebrow}
                </span>
              </div>
              <h2
                id="infra-machines-heading"
                className="font-heading font-bold text-ink text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.12] tracking-[-0.015em] text-balance"
              >
                <HighlightedHeading
                  heading={machinesHeader.heading}
                  highlight={machinesHeader.highlightWord}
                />
              </h2>
              <p className="mt-3 text-neutral-600 text-base leading-relaxed font-body">
                {machinesHeader.subtext}
              </p>
            </div>
          </FadeIn>

          <MachineCarousel
            machines={machines}
            categories={machinesHeader.categories}
          />
        </Container>
      </section>

      {/* SECTION 3: MANUFACTURING FACILITIES GALLERY (img05, img02) */}
      <section
        aria-labelledby="infra-facilities-heading"
        className="py-20 md:py-28 bg-[#f9f9fb] border-t border-line"
      >
        <Container>
          <FadeIn>
            <div className="max-w-2xl mb-10 md:mb-12">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-5 h-[2px] bg-brand inline-block" />
                <span className="eyebrow text-neutral-600">
                  {facilitiesHeader.eyebrow}
                </span>
              </div>
              <h2
                id="infra-facilities-heading"
                className="font-heading font-bold text-ink text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.12] tracking-[-0.015em] text-balance"
              >
                <HighlightedHeading
                  heading={facilitiesHeader.heading}
                  highlight={facilitiesHeader.highlightWord}
                />
              </h2>
              <p className="mt-3 text-neutral-600 text-base leading-relaxed font-body">
                {facilitiesHeader.subtext}
              </p>
            </div>
          </FadeIn>

          <FacilityShowcase facilities={facilities} />
        </Container>
      </section>

      {/* SECTION 4: OUR SMMIPL — CLEAN STICKY TYPOGRAPHIC CAPABILITIES LEDGER */}
      <section
        aria-labelledby="infra-strengths-heading"
        className="py-20 md:py-28 border-t border-line"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-5 h-[2px] bg-brand inline-block" />
                <span className="eyebrow text-neutral-600">
                  {strengthsHeader.eyebrow}
                </span>
              </div>
              <h2
                id="infra-strengths-heading"
                className="font-heading font-bold text-ink text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.12] tracking-[-0.015em] text-balance"
              >
                <HighlightedHeading
                  heading={strengthsHeader.heading}
                  highlight={strengthsHeader.highlightWord}
                />
              </h2>
              <p className="mt-4 text-neutral-600 text-base leading-relaxed font-body max-w-[38ch]">
                {strengthsHeader.subtext}
              </p>
            </div>

            <div className="lg:col-span-8">
              <ul className="border-t border-line divide-y divide-line">
                {strengths.map((item, idx) => (
                  <li key={item._id}>
                    <FadeIn delay={idx * 0.025}>
                      <div className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6">
                        <div className="flex items-baseline gap-5">
                          <span className="font-mono text-xs text-brand-dark tabular-nums shrink-0">
                            {item.number}
                          </span>
                          <span className="font-heading font-semibold text-lg sm:text-xl text-ink tracking-tight">
                            {item.title}
                          </span>
                        </div>

                        {item.highlight && (
                          <span className="pl-9 sm:pl-0 text-sm font-medium text-brand-dark font-body sm:text-right">
                            {item.highlight}
                          </span>
                        )}
                      </div>
                    </FadeIn>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 5: FLAT RED CTA BAND (WCAG AA #B02418) */}
      <section
        aria-labelledby="infra-cta-heading"
        className="bg-brand-dark text-paper py-20"
      >
        <Container>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2
                id="infra-cta-heading"
                className="font-heading font-bold text-paper text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] tracking-[-0.015em] text-balance"
              >
                {cta.heading}
              </h2>
              <p className="mt-3 text-paper/90 text-base leading-relaxed font-body">
                {cta.subtext}
              </p>
            </div>

            <Link
              href={cta.buttonHref}
              className="group inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-full bg-paper text-ink font-semibold text-sm sm:text-base shrink-0 self-start md:self-auto transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-paper focus-visible:outline-offset-2"
            >
              <span>{cta.buttonLabel}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
