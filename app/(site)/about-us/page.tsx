import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cpu, Globe, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  ABOUT_PAGE_CONFIG,
  type AboutLeader,
  type AboutPillar,
} from "@/lib/about-config";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site";
import { getAboutLeaders } from "@/sanity/lib/queries";
import {
  AboutFactsStrip,
  FadeIn,
  MaskedHeadline,
} from "@/components/about/AboutMotion";
import { MissionScroll } from "@/components/about/MissionScroll";

const ABOUT_TITLE = `About ${siteConfig.name} — IMT Manesar Tool Room & Mould Manufacturer`;
const ABOUT_DESCRIPTION =
  "Shri Maruti Moulds India Private Limited (SMMIPL): IMT Manesar tool room manufacturing precision injection moulds, casting dies, and tooling fixtures.";

export const metadata: Metadata = {
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  alternates: {
    canonical: "/about-us",
  },
  openGraph: {
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    url: "/about-us",
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary",
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
  },
};

const PILLAR_ICONS: Record<AboutPillar["icon"], React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  Cpu,
  Globe,
  ShieldCheck,
};

function LeaderPortrait({
  leader,
  compact = false,
}: {
  leader: AboutLeader;
  compact?: boolean;
}) {
  const hasPhoto = Boolean(leader.photo.url);

  return (
    <figure className={compact ? "mt-8 max-w-[240px]" : "w-full max-w-[380px]"}>
      <div className="flex items-end gap-3">
        <div
          className={`relative w-full aspect-[4/5] rounded-3xl overflow-hidden bg-neutral-100 ${
            hasPhoto ? "" : "border border-line flex items-center justify-center"
          }`}
        >
          {hasPhoto ? (
            <Image
              src={leader.photo.url}
              alt={leader.photo.alt}
              fill
              sizes={compact ? "240px" : "(max-width: 1023px) 100vw, 380px"}
              className="object-cover object-top"
            />
          ) : (
            <span className="font-mono text-xs uppercase tracking-widest text-muted select-none">
              Photo
            </span>
          )}
        </div>

        {!compact && (
          <span
            aria-hidden="true"
            className="hidden sm:block shrink-0 font-mono text-[10px] tracking-[0.2em] uppercase text-ink/40 [writing-mode:vertical-rl] select-none pb-2"
          >
            {ABOUT_PAGE_CONFIG.story.verticalLabel}
          </span>
        )}
      </div>

      <figcaption className="mt-4">
        <p
          className={`font-heading font-semibold text-ink tracking-tight ${
            compact ? "text-base" : "text-lg"
          }`}
        >
          {leader.name}
        </p>
        <p className="text-sm text-neutral-600 font-body mt-0.5">
          {leader.title}
        </p>
      </figcaption>
    </figure>
  );
}

export const revalidate = 30;

export default async function AboutUsPage() {
  const { hero, leaders, story, facts, lookingAhead, mission, pillars, cta } =
    ABOUT_PAGE_CONFIG;
  const sanityLeaders = await getAboutLeaders();
  const resolvedLeaders: AboutLeader[] =
    sanityLeaders.length > 0
      ? sanityLeaders.map((member) => ({
          _id: member.id,
          name: member.name,
          title: member.role,
          photo: {
            url: member.image,
            alt: member.alt,
          },
        }))
      : leaders;
  const displayLeaders = resolvedLeaders.slice(0, 2);
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  const aboutStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
        { "@type": "ListItem", position: 2, name: "About Us", item: `${baseUrl}/about-us` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: ABOUT_TITLE,
      description: ABOUT_DESCRIPTION,
      url: `${baseUrl}/about-us`,
      about: {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: siteConfig.legalName,
      },
    },
  ];

  return (
    <div className="bg-paper text-ink">
      <JsonLd data={aboutStructuredData} />
      {/* SECTION 1: PAGE HERO */}
      <section
        aria-labelledby="about-hero-heading"
        className="relative bg-[#f9f9fb] pt-28 sm:pt-32 md:pt-36 pb-16 border-b border-line"
      >
        {/* Faint blueprint grid <=4% opacity fading smoothly at edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(11,11,12,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,11,12,0.035) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse 75% 80% at 50% 45%, black 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 80% at 50% 45%, black 35%, transparent 100%)",
          }}
        />

        <Container className="relative z-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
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

          {/* Red eyebrow line + ABOUT US */}
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-5 h-[2px] bg-brand inline-block" />
            <span className="eyebrow text-neutral-600">{hero.eyebrow}</span>
          </div>

          {/* Display H1 */}
          <h1
            id="about-hero-heading"
            className="font-heading font-semibold text-ink text-[clamp(3rem,6vw,5.5rem)] leading-[0.98] tracking-[-0.025em]"
          >
            <MaskedHeadline text={hero.heading} />
          </h1>

          {/* One-line subtext fading in after 120ms */}
          <FadeIn immediate delay={0.12}>
            <p className="mt-4 text-neutral-600 text-base sm:text-lg font-body max-w-[55ch]">
              {hero.subtext}
            </p>
          </FadeIn>

          {/* Optional wide tool-room image slot (renders nothing if empty) */}
          {hero.image.url ? (
            <div className="relative mt-10 w-full aspect-[21/9] rounded-3xl overflow-hidden bg-neutral-100">
              <Image
                src={hero.image.url}
                alt={hero.image.alt}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1216px"
                className="object-cover"
              />
            </div>
          ) : null}
        </Container>
      </section>

      {/* SECTION 2: THE STORY */}
      <section aria-labelledby="about-story-heading" className="py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            {/* Left Column (5/12): Sticky Leader Portrait(s) */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              {displayLeaders[0] && (
                <LeaderPortrait leader={displayLeaders[0]} />
              )}
              {displayLeaders[1] && (
                <LeaderPortrait leader={displayLeaders[1]} compact />
              )}
            </div>

            {/* Right Column (7/12): Narrative, Facts Strip & Looking Ahead */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-5 h-[2px] bg-brand inline-block" />
                <span className="eyebrow text-neutral-600">
                  {story.eyebrow}
                </span>
              </div>

              <h2
                id="about-story-heading"
                className="font-heading font-medium text-ink text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.2] tracking-[-0.015em] text-balance"
              >
                {story.lead}
              </h2>

              <div className="mt-8 space-y-6">
                {story.paragraphs.map((paragraph, idx) => (
                  <FadeIn key={idx} delay={idx * 0.06}>
                    <p className="text-[1.05rem] leading-[1.8] text-neutral-700 font-body max-w-[62ch]">
                      {paragraph}
                    </p>
                  </FadeIn>
                ))}
              </div>

              {/* Facts Strip */}
              <AboutFactsStrip facts={facts} />

              {/* Looking Ahead */}
              <div className="mt-10">
                <p className="eyebrow text-neutral-600 mb-4">
                  {lookingAhead.label}
                </p>
                <ul className="flex flex-wrap gap-2.5">
                  {lookingAhead.industries.map((item, idx) => (
                    <li key={item}>
                      <FadeIn delay={idx * 0.04}>
                        <span className="inline-block rounded-full border border-line px-4 py-2 text-sm text-ink font-body transition-colors duration-200 hover:border-brand">
                          {item}
                        </span>
                      </FadeIn>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 2.5: OUR MISSION (Pinned Scroll Reveal) */}
      <MissionScroll data={mission} />

      {/* SECTION 3: WHY CHOOSE US */}
      <section
        aria-labelledby="about-pillars-heading"
        className="py-20 md:py-24 border-t border-line"
      >
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
            <div className="inline-flex items-center justify-center gap-2.5 mb-3">
              <span className="w-5 h-[2px] bg-brand inline-block" />
              <span className="eyebrow text-neutral-600">{pillars.eyebrow}</span>
            </div>
            <h2
              id="about-pillars-heading"
              className="font-heading font-bold text-ink text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.12] tracking-[-0.015em] text-balance"
            >
              {pillars.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-line border-y border-line">
            {pillars.items.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              const edgePadding =
                idx === 0
                  ? "lg:pl-0 lg:pr-8"
                  : idx === pillars.items.length - 1
                    ? "lg:pl-8 lg:pr-0"
                    : "lg:px-8";

              return (
                <FadeIn key={pillar._id} delay={idx * 0.1} className="h-full">
                  <article
                    tabIndex={0}
                    className={`group relative h-full pt-8 pb-10 ${edgePadding} outline-none focus-visible:ring-2 focus-visible:ring-brand-action focus-visible:ring-inset`}
                  >
                    {/* 2px red line growing left-to-right across the top edge on hover/focus */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-brand origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-[400ms] ease-out"
                    />

                    {/* Outlined numeral -> fills red on hover/focus */}
                    <span
                      aria-hidden="true"
                      style={{ WebkitTextStrokeWidth: "1px" }}
                      className="block font-heading font-semibold text-[clamp(4rem,5vw,6rem)] leading-none tracking-tight text-transparent [-webkit-text-stroke-color:var(--color-ink)] group-hover:text-brand group-hover:[-webkit-text-stroke-color:var(--color-brand)] group-focus-visible:text-brand group-focus-visible:[-webkit-text-stroke-color:var(--color-brand)] transition-colors duration-300 select-none tabular-nums"
                    >
                      {pillar.number}
                    </span>

                    <div className="mt-6 flex items-center gap-3">
                      <Icon
                        className="w-7 h-7 text-ink group-hover:text-brand group-focus-visible:text-brand transition-colors duration-300 shrink-0"
                        aria-hidden={true}
                      />
                    </div>

                    <h3 className="mt-4 font-heading font-semibold text-2xl text-ink tracking-tight">
                      {pillar.title}
                    </h3>

                    <p className="mt-3 text-neutral-700 text-base leading-relaxed font-body">
                      {pillar.description}
                    </p>

                    {pillars.clientNamesApproved &&
                      pillar.clientNames &&
                      pillar.clientNames.length > 0 && (
                        <ul
                          aria-label="Selected client partners"
                          className="mt-5 flex flex-wrap gap-2"
                        >
                          {pillar.clientNames.map((client) => (
                            <li
                              key={client}
                              className="rounded-full border border-line px-3 py-1 text-xs font-medium text-neutral-600"
                            >
                              {client}
                            </li>
                          ))}
                        </ul>
                      )}
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </Container>
      </section>

      {/* SECTION 4: FULL-BLEED FLAT RED CTA BAND (uses #B02418 for >=4.5:1 WCAG AA contrast with white text) */}
      <section
        aria-labelledby="about-cta-heading"
        className="bg-brand-dark text-paper py-20"
      >
        <Container>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2
                id="about-cta-heading"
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
