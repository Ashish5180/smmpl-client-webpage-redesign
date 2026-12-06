import { defineQuery } from "next-sanity";
import type { SanityImageSource } from "@sanity/image-url";
import { CLIENT_ROW_ONE, CLIENT_ROW_TWO, type ClientItem } from "@/lib/clients";
import { HOME_STATS, type StatItem } from "@/lib/stats";
import { client } from "./client";
import { urlFor } from "./image";

export interface ClientShowcaseItem extends ClientItem {
  website?: string;
}

export const CLIENTS_PAGE_QUERY = defineQuery(`{
  "clients": *[_type == "client"] | order(coalesce(order, 999) asc, _createdAt asc) {
    _id,
    name,
    website,
    logo {
      asset->{
        _id,
        mimeType,
        metadata { dimensions { width, height } }
      },
      alt
    }
  },
  "stats": *[_type == "siteSettings" && _id == "siteSettings"][0].stats[] {
    _key,
    value,
    suffix,
    label
  }
}`);

type SanityLogoField = SanityImageSource & {
  alt?: string;
  asset?: {
    _id: string;
    mimeType?: string;
    metadata?: {
      dimensions?: {
        width: number;
        height: number;
      };
    };
  };
};

interface RawClientsPageResult {
  clients?: Array<{
    _id: string;
    name: string;
    website?: string;
    logo?: SanityLogoField;
  }>;
  stats?: Array<{
    _key: string;
    value: number;
    suffix?: string;
    label: string;
  }> | null;
}

const FALLBACK_CLIENTS: ClientShowcaseItem[] = [
  ...CLIENT_ROW_ONE,
  ...CLIENT_ROW_TWO,
];

export async function getClientsPageData(): Promise<{
  clients: ClientShowcaseItem[];
  stats: StatItem[];
  usingPlaceholders: boolean;
}> {
  try {
    const data = await client
      .withConfig({ useCdn: false })
      .fetch<RawClientsPageResult>(
        CLIENTS_PAGE_QUERY,
        {},
        { next: { revalidate: 30, tags: ["clients", "siteSettings"] } }
      );

    const hasSanityClients = Boolean(data.clients && data.clients.length > 0);
    const clients: ClientShowcaseItem[] = hasSanityClients
      ? data.clients!.map((doc) => {
          const hasLogo = Boolean(doc.logo?.asset);
          const isSvg = doc.logo?.asset?.mimeType === "image/svg+xml";
          const dims = doc.logo?.asset?.metadata?.dimensions;
          const aspectRatio =
            dims && dims.height > 0 ? dims.width / dims.height : 2.5;

          return {
            _id: doc._id,
            name: doc.name,
            website: doc.website,
            isPlaceholder: !hasLogo,
            logo:
              hasLogo && doc.logo
                ? {
                    url: isSvg
                      ? urlFor(doc.logo).url()
                      : urlFor(doc.logo)
                          .height(180)
                          .fit("max")
                          .auto("format")
                          .quality(90)
                          .url(),
                    alt: doc.logo.alt || `${doc.name} logo`,
                    width: Math.max(80, Math.round(64 * aspectRatio)),
                    height: 64,
                  }
                : undefined,
          };
        })
      : FALLBACK_CLIENTS;

    const validStats = (data.stats ?? []).filter(
      (item) => typeof item?.value === "number" && Boolean(item?.label)
    );
    const stats: StatItem[] =
      validStats.length > 0
        ? validStats.map((item) => ({
            _id: item._key,
            value: item.value,
            suffix: item.suffix ?? "+",
            label: item.label,
          }))
        : HOME_STATS;

    return {
      clients,
      stats,
      usingPlaceholders: !hasSanityClients,
    };
  } catch (error) {
    console.error("Failed to fetch clients page data from Sanity, using fallback:", error);
    return {
      clients: FALLBACK_CLIENTS,
      stats: HOME_STATS,
      usingPlaceholders: true,
    };
  }
}
