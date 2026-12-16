import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LeaderPortrait } from "@/components/ui/LeaderPortrait";
import { Reveal } from "@/components/ui/Reveal";
import { DEFAULT_LEADERS, type LeadershipMember } from "@/sanity/lib/queries";

const LEADERSHIP_NOTE =
  "Dedicated to designing, developing, and manufacturing high-quality tooling solutions — backed by our 6,500 sq ft commercial tool room in IMT Manesar and over 7 years serving automotive and engineering OEMs.";

const LEADERSHIP_META = [
  { label: "Facility", value: "IMT Manesar, Gurugram" },
  { label: "Tool Room", value: "6,500 sq ft · 7+ Years" },
] as const;

export function LeadershipSection({ leaders }: { leaders?: LeadershipMember[] }) {
  const members = leaders?.length ? leaders : DEFAULT_LEADERS;
  const isSingle = members.length === 1;

  if (isSingle) {
    const leader = members[0];

    return (
      <section
        id="leadership"
        className="leadership leadership--note bg-surface text-ink"
        aria-labelledby="leadership-heading"
      >
        <Container>
          <div className="leadership-spread">
            <Reveal className="leader leadership-figure">
              <div className="leader-plate">
                <LeaderPortrait
                  name={leader.name}
                  image={leader.image}
                  alt={leader.alt}
                  blurDataURL={leader.blurDataURL}
                />
              </div>
            </Reveal>

            <Reveal className="leadership-body" delay={0.08}>
              <h2 id="leadership-heading" className="font-heading">
                Our leadership<span className="text-brand" aria-hidden="true">.</span>
              </h2>
              <span className="leadership-dash" aria-hidden="true" />
              <p className="leadership-statement">{LEADERSHIP_NOTE}</p>

              <div className="leadership-signature">
                <div className="leadership-person">
                  <h3 className="font-heading">{leader.name}</h3>
                  <p className="leadership-role">
                    <span>{leader.role}</span>
                    <span className="leadership-sep" aria-hidden="true">·</span>
                    <span className="leadership-location">IMT Manesar, Gurugram</span>
                  </p>
                </div>

                <Link className="action-link leadership-cta" href="/about-us#about-story">
                  <span>Our story</span>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section
      id="leadership"
      className="leadership leadership--editorial bg-surface text-ink"
      aria-labelledby="leadership-heading"
    >
      <Container>
        <div
          className="leadership-editorial-grid"
          data-count={members.length >= 3 ? "many" : "pair"}
        >
          <Reveal className="leadership-column">
            <div className="leadership-column-top">
              <h2 id="leadership-heading" className="font-heading">
                Our leadership<span className="text-brand" aria-hidden="true">.</span>
              </h2>
              <span className="leadership-dash" aria-hidden="true" />
              <p className="leadership-statement">{LEADERSHIP_NOTE}</p>
            </div>

            <div className="leadership-column-bottom">
              <dl className="leadership-meta">
                {LEADERSHIP_META.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>

              <Link className="action-link leadership-cta" href="/about-us#about-story">
                <span>Our story</span>
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div
            className="leadership-gallery"
            data-columns={members.length >= 3 ? "three" : "two"}
          >
            {members.map((member, index) => {
              const highlightRole = member.isPrimary || index === 0;
              return (
                <Reveal key={member.id} className="leader" delay={index * 0.09}>
                  <figure className="leader-plate">
                    <LeaderPortrait
                      name={member.name}
                      image={member.image}
                      alt={member.alt}
                      blurDataURL={member.blurDataURL}
                    />
                    <figcaption className="leader-caption">
                      <h3 className="font-heading">{member.name}</h3>
                      <p className={highlightRole ? "leadership-role" : "leadership-role-muted"}>
                        {member.role}
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
