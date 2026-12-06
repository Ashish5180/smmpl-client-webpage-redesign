import { defineField, defineType } from "sanity";
import { Cpu } from "lucide-react";

export const machine = defineType({
  name: "machine",
  title: "Machines",
  type: "document",
  icon: Cpu,
  fields: [
    defineField({
      name: "machineType",
      title: "Machine Type",
      type: "string",
      description: "e.g. VMC, EDM, Wire Cut, Tool Master, Gun Drill",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "brand",
      title: "Brand / Make",
      type: "string",
      description: "e.g. PHILLIPS, STM, COSMOS, ZONJET, Electronic",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      type: "string",
      options: {
        list: [
          { title: "VMC Centers", value: "vmc" },
          { title: "EDM & Wire Cut", value: "edm-wirecut" },
          { title: "Tool Master & Gun Drill", value: "special" },
        ],
      },
      initialValue: "vmc",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "bedSize",
      title: "Bed Size / Working Envelope",
      type: "string",
      description: "e.g. 2600 × 1400 × 800 mm",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "capacity",
      title: "Load Capacity (Optional)",
      type: "string",
      description: "e.g. 1 Ton",
    }),
    defineField({
      name: "scope",
      title: "Application Scope",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required().max(180),
    }),
    defineField({
      name: "image",
      title: "Machine Photo",
      type: "image",
      description: "Upload a clean photo of the machine on your shop floor (recommended landscape 16:10 or 4:3).",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 1,
      validation: (rule) => rule.required().integer().min(1).max(50),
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
      brand: "brand",
      machineType: "machineType",
      bedSize: "bedSize",
      media: "image",
    },
    prepare({ brand, machineType, bedSize, media }) {
      return {
        title: `${brand || ""} ${machineType || ""}`.trim() || "Machine",
        subtitle: bedSize,
        media,
      };
    },
  },
});
