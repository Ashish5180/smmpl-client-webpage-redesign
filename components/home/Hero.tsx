import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { HERO_CONTENT, HERO_STATS } from "@/lib/hero-slides";
import { DieComparison } from "./DieComparison";
import { HeroStats } from "./HeroStats";

export function Hero() {
  return (
    <section className="home-hero" aria-labelledby="home-heading">
      <Container>
        <div className="hero-stage">
          <div className="hero-intro">
            <p className="hero-location">
              <MapPin className="text-brand" size={16} aria-hidden="true" />
              {HERO_CONTENT.eyebrow}
            </p>
            <h1 id="home-heading">
              <span className="word-mask"><span>{HERO_CONTENT.headlineLine1}</span></span>{" "}
              <span className="word-mask text-brand"><span>{HERO_CONTENT.highlightWord},</span></span>{" "}
              <span className="word-mask"><span>{HERO_CONTENT.headlineLine2}</span></span>
            </h1>
            <p className="hero-summary">{HERO_CONTENT.subtext}</p>
            <div className="hero-actions">
              <Link href={HERO_CONTENT.ctaHref} className="action">
                {HERO_CONTENT.ctaLabel} <ArrowUpRight size={21} aria-hidden="true" />
              </Link>
              <Link href={HERO_CONTENT.secondaryCtaHref} className="action-link">
                {HERO_CONTENT.secondaryCtaLabel} <ArrowRight size={20} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <DieComparison />
        </div>
        <HeroStats stats={HERO_STATS} />
      </Container>
    </section>
  );
}
