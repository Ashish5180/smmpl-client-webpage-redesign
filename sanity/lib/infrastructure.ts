import { defineQuery } from "next-sanity";
import type { SanityImageSource } from "@sanity/image-url";
import {
  INFRASTRUCTURE_CONFIG,
  type FacilityGalleryItem,
  type MachineCategory,
  type MachineItem,
} from "@/lib/infrastructure-config";
import { client } from "./client";
import { urlFor } from "./image";

export const INFRASTRUCTURE_QUERY = defineQuery(`{
  "machines": *[_type == "machine"] | order(coalesce(order, 999) asc, _createdAt asc) {
    _id,
    machineType,
    brand,
    category,
    bedSize,
    capacity,
    scope,
    image {
      asset->{ _id, metadata { lqip } },
      alt,
      hotspot,
      crop
    }
  },
  "facilities": *[_type == "facilityPhoto" && defined(image.asset)] | order(coalesce(order, 999) asc, _createdAt asc) {
    _id,
    title,
    slotCode,
    highlightTag,
    caption,
    image {
      asset->{ _id, metadata { lqip } },
      alt,
      hotspot,
      crop
    }
  }
}`);

type SanityImageField = SanityImageSource & {
  alt?: string;
  asset?: {
    _id: string;
    metadata?: {
      lqip?: string;
    };
  };
};

interface RawInfrastructureResult {
  machines?: Array<{
    _id: string;
    machineType: string;
    brand: string;
    category: MachineCategory;
    bedSize: string;
    capacity?: string;
    scope: string;
    image?: SanityImageField;
  }>;
  facilities?: Array<{
    _id: string;
    title: string;
    slotCode?: string;
    highlightTag: string;
    caption: string;
    image: SanityImageField;
  }>;
}

const MACHINE_CATEGORY_LABELS: Record<MachineCategory, string> = {
  vmc: "VMC Machining Center",
  "edm-wirecut": "EDM & Wire Cut",
  special: "Tool Room Special Purpose",
};

export async function getInfrastructureData(): Promise<{
  machines: MachineItem[];
  facilities: FacilityGalleryItem[];
}> {
  try {
    const data = await client
      .withConfig({ useCdn: false })
      .fetch<RawInfrastructureResult>(
        INFRASTRUCTURE_QUERY,
        {},
        { next: { revalidate: 30, tags: ["infrastructure"] } }
      );

    const machines: MachineItem[] =
      data.machines && data.machines.length > 0
        ? data.machines.map((doc, idx) => ({
            _id: doc._id,
            code: String(idx + 1).padStart(2, "0"),
            machineType: doc.machineType,
            category: doc.category || "vmc",
            categoryLabel:
              MACHINE_CATEGORY_LABELS[doc.category] || "Machining Center",
            brand: doc.brand,
            bedSize: doc.bedSize,
            highlightSpec: doc.capacity
              ? `${doc.bedSize} (${doc.capacity})`
              : doc.bedSize,
            capacity: doc.capacity,
            scope: doc.scope,
            image: doc.image?.asset
              ? {
                  url: urlFor(doc.image)
                    .width(1400)
                    .height(920)
                    .fit("crop")
                    .auto("format")
                    .quality(85)
                    .url(),
                  alt: doc.image.alt || `${doc.brand} ${doc.machineType}`,
                  blurDataURL: doc.image.asset.metadata?.lqip,
                }
              : {
                  url: "",
                  alt: `${doc.brand} ${doc.machineType}`,
                },
          }))
        : INFRASTRUCTURE_CONFIG.machines;

    const facilities: FacilityGalleryItem[] =
      data.facilities && data.facilities.length > 0
        ? data.facilities.map((doc, idx) => ({
            _id: doc._id,
            slotCode: doc.slotCode || `bay-${String(idx + 1).padStart(2, "0")}`,
            title: doc.title,
            highlightTag: doc.highlightTag,
            caption: doc.caption,
            image: {
              url: urlFor(doc.image)
                .width(1600)
                .height(1000)
                .fit("crop")
                .auto("format")
                .quality(85)
                .url(),
              alt: doc.image.alt || doc.title,
              blurDataURL: doc.image.asset?.metadata?.lqip,
            },
          }))
        : INFRASTRUCTURE_CONFIG.facilities;

    return { machines, facilities };
  } catch (error) {
    console.error("Failed to fetch infrastructure data from Sanity, using fallback:", error);
    return {
      machines: INFRASTRUCTURE_CONFIG.machines,
      facilities: INFRASTRUCTURE_CONFIG.facilities,
    };
  }
}
