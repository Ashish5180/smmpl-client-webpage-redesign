import type { ComponentType } from "react";
import type { StructureResolver } from "sanity/structure";
import { Boxes, Cog, Component, Layers, Settings, Sparkles } from "lucide-react";
import { PRODUCT_CATEGORIES } from "../lib/products";

const MANAGED_SINGLETON_TYPES = new Set(["siteSettings", "product"]);

const PRODUCT_ICONS: Record<string, ComponentType> = {
  "plastic-moulds": Boxes,
  "casting-dies": Component,
  "casting-spares": Cog,
  "sheet-metal-tool": Layers,
  "chrome-plating": Sparkles,
};

export const structure: StructureResolver = (S) =>
  S.list()
    .title("SMMIPL Website Content")
    .items([
      S.listItem()
        .title("Site Settings (Stats, Leadership & Contact)")
        .id("siteSettings")
        .icon(Settings)
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("siteSettings")
            .title("Site Settings")
        ),
      S.divider(),
      ...PRODUCT_CATEGORIES.map((category) =>
        S.listItem()
          .title(category.title)
          .id(category._id)
          .icon(PRODUCT_ICONS[category.slug] ?? Boxes)
          .child(
            S.document()
              .schemaType("product")
              .documentId(category._id)
              .initialValueTemplate(category._id)
              .title(category.title)
          )
      ),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (listItem) => !MANAGED_SINGLETON_TYPES.has(listItem.getId() ?? "")
      ),
    ]);
