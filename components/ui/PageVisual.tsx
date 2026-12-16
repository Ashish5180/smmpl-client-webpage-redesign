import { coverFit } from "@/components/products/productCover";
import Image from "next/image";

type PageVisualProps = {
  src: string;
  alt?: string;
  wide?: boolean;
};

export function PageVisual({ src, alt = "", wide = false }: PageVisualProps) {
  return (
    <div className={wide ? "page-visual photo-wide" : "page-visual"}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={wide ? "100vw" : "(min-width: 1024px) 42vw, 100vw"}
        preload
        unoptimized={src.endsWith(".svg") || src.endsWith("/machining.webp") || src.startsWith("https://cdn.sanity.io/")}
        className={coverFit(src)}
      />
    </div>
  );
}
