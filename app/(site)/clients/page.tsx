import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeIn, MaskedHeadline } from "@/components/about/AboutMotion";
import { ClientsShowcaseGrid } from "@/components/clients/ClientsShowcaseGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site";
import { getClientsPageData } from "@/sanity/lib/clients";

export const revalidate = 30;

const CLIENTS_TITLE = `OEM Clients & Manufacturing Partners | ${siteConfig.name}`;
const CLIENTS_DESCRIPTION =
  "Explore the OEMs and manufacturing leaders partnering with SMMIPL for precision plastic moulds, HPDC/LPDC dies, sheet metal tools, and checking fixtures.";

export const metadata: Metadata = {
  title: CLIENTS_TITLE,
  description: CLIENTS_DESCRIPTION,
  alternates: {
    canonical: "/clients",
  },
  openGraph: {
    title: CLIENTS_TITLE,
    description: CLIENTS_DESCRIPTION,
    url: "/clients",
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary",
    title: CLIENTS_TITLE,
    description: CLIENTS_DESCRIPTION,
  },
};

export default async function ClientsPage() {
  const { clients, stats } = await getClientsPageData();
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  const clientsStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
        { "@type": "ListItem", position: 2, name: "Our Clients", item: `${baseUrl}/clients` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: CLIENTS_TITLE,
      description: CLIENTS_DESCRIPTION,
      url: `${baseUrl}/clients`,
      ...(clients.length > 0
        ? {
            mainEntity: {
              "@type": "ItemList",
              itemListElement: clients.map((c, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: c.name,
                ...(c.website ? { url: c.website } : {}),
              })),
            },
          }
        : {}),
    },
  ];

  return (
    <div className="bg-paper text-ink">
      <JsonLd data={clientsStructuredData} />
      {/* SECTION 1: QUIET EDITORIAL HERO */}
      <section
        aria-labelledby="clients-hero-heading"
        className="bg-[#f9f9fb] pt-28 sm:pt-32 md:pt-36 pb-14 border-b border-line"
      >
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs text-muted font-body">
              <li>
                <Link
                  href="/"
                  className="hover:text-ink transition-colors focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-2 rounded-xs"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink font-medium">
                Our Clients
              </li>
            </ol>
          </nav>

          <h1
            id="clients-hero-heading"
            className="font-heading font-semibold text-ink text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] tracking-[-0.025em] max-w-4xl"
          >
            <MaskedHeadline
              text="Trusted by teams who build at scale."
              highlightPhrase="build at scale."
            />
          </h1>

          <FadeIn immediate delay={0.12}>
            <p className="mt-5 text-neutral-600 text-base sm:text-lg leading-relaxed font-body max-w-[56ch]">
              Long-term tooling partnerships built on dimensional accuracy,
              consistent part quality, and dependable delivery schedules.
            </p>
          </FadeIn>

          <dl className="mt-12 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-line border-t border-line">
            {stats.map((stat, idx) => (
              <div
                key={stat._id}
                className={`pt-6 pb-2 ${
                  idx === 0
                    ? "sm:pr-8"
                    : idx === stats.length - 1
                      ? "sm:pl-8"
                      : "sm:px-8"
                }`}
              >
                <dd className="font-heading font-semibold text-2xl sm:text-3xl text-ink tabular-nums">
                  {stat.value}
                  {stat.suffix}
                </dd>
                <dt className="mt-1 text-xs sm:text-sm text-neutral-600 font-body">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* SECTION 2: GENTLE LOGO GALLERY */}
      <section aria-labelledby="clients-gallery-heading" className="py-20 md:py-28">
        <Container>
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="w-5 h-[2px] bg-brand inline-block" />
                  <span className="eyebrow text-neutral-600">OUR PARTNERS</span>
                </div>
                <h2
                  id="clients-gallery-heading"
                  className="font-heading font-bold text-ink text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.12] tracking-[-0.015em]"
                >
                  Companies We Work With
                </h2>
              </div>

              {clients.length > 0 && (
                <p className="font-mono text-xs text-muted tabular-nums">
                  {String(clients.length).padStart(2, "0")} Partners
                </p>
              )}
            </div>
          </FadeIn>

          <ClientsShowcaseGrid clients={clients} />
        </Container>
      </section>

      {/* SECTION 3: FLAT RED CTA BAND (WCAG AA #B02418) */}
      <section
        aria-labelledby="clients-cta-heading"
        className="bg-brand-dark text-paper py-20"
      >
        <Container>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2
                id="clients-cta-heading"
                className="font-heading font-bold text-paper text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] tracking-[-0.015em] text-balance"
              >
                Looking for a dependable tooling partner?
              </h2>
              <p className="mt-3 text-paper/90 text-base leading-relaxed font-body">
                Share your component drawings and volume requirements with our
                IMT Manesar engineering team.
              </p>
            </div>

            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-full bg-paper text-ink font-semibold text-sm sm:text-base shrink-0 self-start md:self-auto transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-paper focus-visible:outline-offset-2"
            >
              <span>Get a Quote</span>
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
