import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { IndustryItem } from "@/sanity/lib/queries";
import { Reveal } from "@/components/ui/Reveal";

// Only replace local wireframe placeholders. Published sector photography wins.
const panels: Record<string, { position: string; alt: string }> = {
  "/industries/automotive.svg": { position: "car", alt: "Automotive headlight and bumper detail" },
  "/industries/home-appliances.svg": { position: "washer", alt: "Washing machine door surround" },
  "/industries/medical.svg": { position: "medical", alt: "Transparent medical syringe barrels" },
};

export function IndustriesGrid({ industries }: { industries: IndustryItem[] }) {
  return (
    <div className="industry-grid">
      {industries.map((industry, index) => {
        const panel = panels[industry.image];

        return (
          <Reveal key={industry.id} className="industry" delay={Math.min(index, 2) * 0.09}>
            <Link
              href={industry.href}
              aria-label={`Explore tooling solutions for ${industry.name}`}
              className="industry-link"
            >
              <div className="industry-frame">
                {panel ? (
                  <div className="industry-crop" data-panel={panel.position}>
                    <Image
                      src="/visuals/industries.webp"
                      alt={panel.alt}
                      width={2021}
                      height={778}
                      unoptimized
                    />
                  </div>
                ) : (
                  <Image
                    src={industry.image}
                    alt={industry.alt}
                    fill
                    sizes="(min-width: 1024px) 34vw, 100vw"
                    unoptimized={industry.image.startsWith("https://cdn.sanity.io/")}
                    placeholder={industry.blurDataURL ? "blur" : "empty"}
                    blurDataURL={industry.blurDataURL}
                    className="object-cover"
                  />
                )}
              </div>
              <div className="industry-meta">
                <span>{industry.tag}</span>
                <span className="font-mono">{industry.tolerance}</span>
              </div>
              <h3>{industry.name}<ArrowUpRight size={26} aria-hidden="true" /></h3>
              <p className="industry-specs">{industry.specs}</p>
              <p className="industry-description">{industry.description}</p>
              <span className="sr-only">Explore {industry.name}</span>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
