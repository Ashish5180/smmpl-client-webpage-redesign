import type { ProductImage } from "@/lib/products";

// Replace only the bundled placeholder artwork. Sanity covers, gallery
// counts, captions and the image metadata used for SEO are independent.
const artwork: Record<string, ProductImage> = {
  "/products/plastic-moulds.svg": { url: "/visuals/grille.webp", alt: "Injection-moulded grille" },
  "/products/casting-dies.svg": { url: "/visuals/casting.webp", alt: "Die casting tooling" },
  "/products/casting-spares.svg": { url: "/visuals/sleeves.webp", alt: "Machined casting spares" },
  "/products/sheet-metal-tool.svg": { url: "/visuals/stamping.webp", alt: "Sheet metal tooling" },
  "/hero/chrome-plating.svg": { url: "/visuals/chrome.webp", alt: "Chrome-plated components" },
};

export function productCover(image: ProductImage): ProductImage {
  return artwork[image.url] ?? image;
}

export function coverFit(url: string) {
  return url === artwork["/products/plastic-moulds.svg"].url
    ? "object-contain bg-paper"
    : "object-cover";
}
