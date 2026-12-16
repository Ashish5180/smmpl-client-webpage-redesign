import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

export function AboutVisual() {
  return (
    <Reveal className="story-visual">
      <div className="story-machine">
        <Image
          src="/visuals/vmc.webp"
          alt="The machining floor at SMMIPL"
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="story-detail">
        <Image
          src="/visuals/parts.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 22vw, 40vw"
          className="object-cover"
        />
      </div>
    </Reveal>
  );
}
