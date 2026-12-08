import { defineField, defineType } from "sanity";
import { Boxes } from "lucide-react";

export const product = defineType({
  name: "product",
  title: "Products",
  type: "document",
  icon: Boxes,
  fields: [
    defineField({
      name: "title",
      title: "Product Category Name",
      type: "string",
      description: "e.g. Plastic Moulds, Casting Dies",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tagline",
      title: "Category Tagline (Optional)",
      type: "string",
      description: "Short engineering summary shown on the category hero.",
    }),
    defineField({
      name: "description",
      title: "Short Description",
      type: "text",
      rows: 3,
      description: "Max 160 characters (2 lines under preview image).",
      validation: (rule) => rule.required().max(160),
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Meta Description (Optional)",
      type: "text",
      rows: 2,
      description: "Search-engine summary (recommended under 160 characters).",
      validation: (rule) => rule.max(160),
    }),
    defineField({
      name: "image",
      title: "Cover Photo",
      type: "image",
      description: "Primary photo shown on Homepage & Products overview (at least 1200px wide).",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "gallery",
      title: "Product Photo Gallery",
      type: "array",
      description:
        "Upload all product photographs for this category. Every image uploaded here dynamically appears on the category page and strengthens Google Image SEO.",
      options: {
        layout: "grid",
      },
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "title",
              title: "Part / Specimen Name",
              type: "string",
              description: "e.g. Multi-Cavity Automotive Connector Mould",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "alt",
              title: "SEO Alt Text",
              type: "string",
              description: "Clear description of what the photograph shows for accessibility & Google Image search.",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "tag",
              title: "Material / Spec Tag (Optional)",
              type: "string",
              description: "e.g. 64 Cavity · H13 Steel · SPI A1",
            }),
            defineField({
              name: "caption",
              title: "Engineering Note (Optional)",
              type: "string",
              description: "One-line detail shown cleanly beneath the photo.",
            }),
          ],
        },
      ],
    }),
    defineField({
      name: "specifications",
      title: "Key Capabilities / Specs (Optional)",
      type: "array",
      description: "Displayed as a clean technical table on the category page.",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Parameter",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "value",
              title: "Capability / Detail",
              type: "string",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "label", subtitle: "value" },
          },
        },
      ],
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Controls 01, 02, 03 numbering on homepage.",
      initialValue: 1,
      validation: (rule) => rule.required().integer().min(1).max(30),
    }),
  ],
  orderings: [
    {
      title: "Display Order (1 → N)",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "title", order: "order", media: "image" },
    prepare({ title, order, media }) {
      const num = order ? String(order).padStart(2, "0") : "--";
      return {
        title: `${num} — ${title || "Untitled Product"}`,
        media,
      };
    },
  },
});
