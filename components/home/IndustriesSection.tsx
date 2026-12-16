import { Container } from "@/components/ui/Container";
import { DEFAULT_INDUSTRIES, type IndustryItem } from "@/sanity/lib/queries";
import { Reveal } from "@/components/ui/Reveal";
import { IndustriesGrid } from "./IndustriesGrid";

interface IndustriesSectionProps {
  industries?: IndustryItem[];
}

export function IndustriesSection({ industries }: IndustriesSectionProps) {
  return (
    <section
      id="industries-we-serve"
      aria-labelledby="industries-heading"
      className="industries bg-paper text-ink"
    >
      <Container className="relative z-10">
        {/* Section Header */}
        <Reveal className="industry-heading">
          <div>
            <p className="section-caption">Sectors We Serve</p>
            <h2 id="industries-heading" className="font-heading">
              Industries We Served
            </h2>
          </div>

          <p className="text-neutral-600 text-base sm:text-[1.05rem] leading-[1.6] font-body max-w-[65ch]">
            Delivering tailored solutions to meet the needs of: startups,
            enterprises, and everything in between, across a spectrum of
            industries.
          </p>
        </Reveal>

        <IndustriesGrid
          industries={
            industries && industries.length > 0 ? industries : DEFAULT_INDUSTRIES
          }
        />
      </Container>
    </section>
  );
}