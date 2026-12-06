import { defineField, defineType } from "sanity";
import { Camera } from "lucide-react";

export const facilityPhoto = defineType({
  name: "facilityPhoto",
  title: "Facility Photos",
  type: "document",
  icon: Camera,
  fields: [
    defineField({
      name: "title",
      title: "Bay / Area Title",
      type: "string",
      description: "e.g. CNC & VMC Machining Bay",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slotCode",
      title: "Reference Code",
      type: "string",
      description: "Optional tag (e.g. img05, img02)",
    }),
    defineField({
      name: "highlightTag",
      title: "Highlighted Badge Text",
      type: "string",
      description: "e.g. Up to 2600 mm Bed",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "caption",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required().max(180),
    }),
    defineField({
      name: "image",
      title: "Facility Photo",
      type: "image",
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
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 1,
      validation: (rule) => rule.required().integer().min(1).max(20),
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
    select: {
      title: "title",
      slotCode: "slotCode",
      media: "image",
    },
    prepare({ title, slotCode, media }) {
      return {
        title: title || "Facility Photo",
        subtitle: slotCode ? `Slot: ${slotCode}` : undefined,
        media,
      };
    },
  },
});
