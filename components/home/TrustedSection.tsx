import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { TRUSTED_HEADER, HOME_STATS, type StatItem } from "@/lib/stats";
import { CLIENT_ROW_ONE, CLIENT_ROW_TWO, type ClientItem } from "@/lib/clients";
import { StatsBand } from "./StatsBand";
import { ClientsMarquee } from "./ClientsMarquee";

type TrustedSectionProps = {
  stats?: StatItem[];
  clientRows?: { rowOne: ClientItem[]; rowTwo: ClientItem[] };
};

export function TrustedSection({ stats, clientRows }: TrustedSectionProps) {
  return (
    <section id="trusted-by" aria-labelledby="trusted-by-heading">
      <div className="client-scene bg-ink text-paper">
        <Image src="/visuals/floor.webp" fill sizes="100vw" alt="" className="object-cover" />
        <Container className="relative">
          <Reveal className="client-intro">
            <p className="section-caption">{TRUSTED_HEADER.eyebrow}</p>
            <h2 id="trusted-by-heading" className="font-heading">{TRUSTED_HEADER.heading}</h2>
            <p>{TRUSTED_HEADER.subtext}</p>
          </Reveal>
          <StatsBand stats={stats?.length ? stats : HOME_STATS} />
        </Container>
      </div>
      <Container>
        <ClientsMarquee
          rowOne={clientRows?.rowOne.length ? clientRows.rowOne : CLIENT_ROW_ONE}
          rowTwo={clientRows ? clientRows.rowTwo : CLIENT_ROW_TWO}
        />
      </Container>
    </section>
  );
}
