import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LeaderPortrait } from "@/components/ui/LeaderPortrait";
import { Reveal } from "@/components/ui/Reveal";
import { DEFAULT_LEADERS, type LeadershipMember } from "@/sanity/lib/queries";

export function LeadershipSection({ leaders }: { leaders?: LeadershipMember[] }) {
  const members = leaders?.length ? leaders : DEFAULT_LEADERS;

  return (
    <section id="leadership" className="leadership bg-ink text-paper" aria-labelledby="leadership-heading">
      <Container>
        <Reveal className="leadership-title">
          <h2 id="leadership-heading" className="font-heading">
            Our leadership<span className="text-brand" aria-hidden="true">.</span>
          </h2>
          <Link className="action-link" href="/about-us#about-story">
            Our story <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
        </Reveal>
        <div className="leadership-list">
          {members.map((member, index) => (
            <Reveal key={member.id} className="leader" delay={(index % 2) * 0.1}>
              <figure>
                <LeaderPortrait
                  name={member.name}
                  image={member.image}
                  alt={member.alt}
                  blurDataURL={member.blurDataURL}
                />
                <figcaption>
                  <h3 className="font-heading">{member.name}</h3>
                  <p className={member.isPrimary ? "text-accent-light" : "text-paper/80"}>
                    {member.role}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
