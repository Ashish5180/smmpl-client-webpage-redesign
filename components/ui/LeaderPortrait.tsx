import Image from "next/image";
import { LeaderMonogram } from "./LeaderMonogram";

type LeaderPortraitProps = {
  name: string;
  image: string;
  alt: string;
  blurDataURL?: string;
};

export function LeaderPortrait({ name, image, alt, blurDataURL }: LeaderPortraitProps) {
  // Bundled illustrations are placeholders. Never substitute another person's photo.
  const portrait = image && !image.endsWith(".svg");

  return (
    <div className="leader-portrait">
      {portrait ? (
        <Image
          src={image}
          alt={alt || name}
          width={800}
          height={1000}
          className="portrait-image"
          unoptimized={image.startsWith("https://cdn.sanity.io/")}
          placeholder={blurDataURL ? "blur" : "empty"}
          blurDataURL={blurDataURL}
        />
      ) : (
        <div className="portrait-placeholder" aria-hidden="true">
          <LeaderMonogram name={name} />
        </div>
      )}
    </div>
  );
}
