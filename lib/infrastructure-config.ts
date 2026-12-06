/**
 * Infrastructure & Manufacturing Facilities configuration shaped to mirror Sanity schemas.
 * Unconfirmed dimensions or spelling details are marked with TODO(client).
 */

export type MachineCategory = "vmc" | "edm-wirecut" | "special";

export interface InfrastructureImage {
  url: string;
  alt: string;
  blurDataURL?: string;
}

export interface MachineItem {
  _id: string;
  code: string;
  machineType: string;
  category: MachineCategory;
  categoryLabel: string;
  brand: string;
  bedSize: string;
  highlightSpec: string;
  capacity?: string;
  scope: string;
  /** Optional relative envelope [x, y] used for proportional blueprint preview when no photo exists yet */
  envelopeRatio?: [number, number];
  image: InfrastructureImage;
}

export interface FacilityGalleryItem {
  _id: string;
  slotCode: string;
  title: string;
  highlightTag: string;
  caption: string;
  image: InfrastructureImage;
}

export interface StrengthItem {
  _id: string;
  number: string;
  title: string;
  highlight?: string;
  detail?: string;
}

export interface InfrastructureHeroMetric {
  _id: string;
  value: string;
  label: string;
}

export interface InfrastructurePageConfig {
  hero: {
    breadcrumbHomeLabel: string;
    breadcrumbHomeHref: string;
    breadcrumbCurrent: string;
    heading: string;
    highlightPhrase: string;
    subtext: string;
    metrics: InfrastructureHeroMetric[];
  };
  machinesHeader: {
    eyebrow: string;
    heading: string;
    highlightWord: string;
    subtext: string;
    categories: Array<{ id: "all" | MachineCategory; label: string }>;
  };
  machines: MachineItem[];
  facilitiesHeader: {
    eyebrow: string;
    heading: string;
    highlightWord: string;
    subtext: string;
  };
  facilities: FacilityGalleryItem[];
  strengthsHeader: {
    eyebrow: string;
    heading: string;
    highlightWord: string;
    subtext: string;
  };
  strengths: StrengthItem[];
  cta: {
    heading: string;
    subtext: string;
    buttonLabel: string;
    buttonHref: string;
  };
}

export const INFRASTRUCTURE_CONFIG: InfrastructurePageConfig = {
  hero: {
    breadcrumbHomeLabel: "Home",
    breadcrumbHomeHref: "/",
    breadcrumbCurrent: "Infrastructure",
    heading: "Machining capacity built for precision tooling.",
    highlightPhrase: "precision tooling.",
    subtext:
      "Inside our IMT Manesar tool room — large-bed VMC machining centers, 1-ton EDM & wire cut, and in-house deep-hole cooling.",
    metrics: [
      {
        _id: "metric-max-bed",
        value: "2600 × 1400 × 800",
        label: "Largest VMC bed (mm)",
      },
      {
        _id: "metric-machines",
        value: "11",
        label: "Core machines",
      },
      {
        _id: "metric-cavities",
        value: "64 cavities",
        label: "Multi-cavity proven",
      },
      {
        _id: "metric-hot-runner",
        value: "4-drop sequential",
        label: "Hot runner developed",
      },
    ],
  },

  machinesHeader: {
    eyebrow: "OUR MACHINE",
    heading: "Manufacturing Facility Tools",
    highlightWord: "Facility Tools",
    subtext:
      "Select a category or browse through each machine to inspect working bed size and machining role.",
    categories: [
      { id: "all", label: "All" },
      { id: "vmc", label: "VMC" },
      { id: "edm-wirecut", label: "EDM & Wire Cut" },
      { id: "special", label: "Tool Master & Gun Drill" },
    ],
  },

  machines: [
    {
      _id: "mc-01-phillips-vmc",
      code: "01",
      machineType: "VMC",
      category: "vmc",
      categoryLabel: "Large-Bed VMC",
      brand: "PHILLIPS",
      bedSize: "2600 × 1400 × 800 mm",
      highlightSpec: "2600 × 1400 × 800 mm",
      scope: "Heavy mould bases, appliance housings, and large HPDC die blocks.",
      envelopeRatio: [2600, 1400],
      image: { url: "", alt: "PHILLIPS VMC 2600x1400x800 at SMMIPL" },
    },
    {
      _id: "mc-02-stm-vmc-1600",
      code: "02",
      machineType: "VMC",
      category: "vmc",
      categoryLabel: "VMC Machining Center",
      brand: "STM",
      bedSize: "1600 × 800 × 750 mm",
      highlightSpec: "1600 × 800 × 750 mm",
      scope: "Medium-to-large core & cavity machining and tandem stamping plates.",
      envelopeRatio: [1600, 800],
      image: { url: "", alt: "STM VMC 1600x800x750 at SMMIPL" },
    },
    {
      _id: "mc-03-zonjet-vmc",
      code: "03",
      machineType: "VMC",
      category: "vmc",
      categoryLabel: "VMC Machining Center",
      brand: "ZONJET",
      // TODO(client): Confirm Z-axis travel (pasted as 1300*1000*120910)
      bedSize: "1300 × 1000 × 120910",
      highlightSpec: "1300 × 1000 × 120910",
      scope: "Deep-cavity automotive moulds and tall core inserts.",
      envelopeRatio: [1300, 1000],
      image: { url: "", alt: "ZONJET VMC at SMMIPL" },
    },
    {
      _id: "mc-04-cosmos-vmc-1300",
      code: "04",
      machineType: "VMC",
      category: "vmc",
      categoryLabel: "VMC Machining Center",
      brand: "COSMOS",
      bedSize: "1300 × 700 × 700 mm",
      highlightSpec: "1300 × 700 × 700 mm",
      scope: "High-speed contour finishing on hardened inserts and precision fixtures.",
      envelopeRatio: [1300, 700],
      image: { url: "", alt: "COSMOS VMC 1300x700x700 at SMMIPL" },
    },
    {
      _id: "mc-05-stm-vmc-1050",
      code: "05",
      machineType: "VMC",
      category: "vmc",
      categoryLabel: "VMC Machining Center",
      brand: "STM",
      bedSize: "1050 × 610 × 650 mm",
      highlightSpec: "1050 × 610 × 650 mm",
      scope: "Precision cavity plates, checking fixtures, and 2K mould sub-assemblies.",
      envelopeRatio: [1050, 610],
      image: { url: "", alt: "STM VMC 1050x610x650 at SMMIPL" },
    },
    {
      _id: "mc-06-stm-vmc-850",
      code: "06",
      machineType: "VMC",
      category: "vmc",
      categoryLabel: "VMC Machining Center",
      brand: "STM",
      bedSize: "850 × 500 × 510 mm",
      highlightSpec: "850 × 500 × 510 mm",
      scope: "Multi-cavity insert blocks, core pins, and copper/graphite electrodes.",
      envelopeRatio: [850, 500],
      image: { url: "", alt: "STM VMC 850x500x510 at SMMIPL" },
    },
    {
      _id: "mc-07-cosmos-vmc-800",
      code: "07",
      machineType: "VMC",
      category: "vmc",
      categoryLabel: "VMC Machining Center",
      brand: "COSMOS",
      bedSize: "800 × 500 × 500 mm",
      highlightSpec: "800 × 500 × 500 mm",
      scope: "Compact precision tooling, gauges, and fine parting-line finishing.",
      envelopeRatio: [800, 500],
      image: { url: "", alt: "COSMOS VMC 800x500x500 at SMMIPL" },
    },
    {
      _id: "mc-08-phillips-edm",
      code: "08",
      machineType: "EDM",
      category: "edm-wirecut",
      categoryLabel: "Spark Erosion EDM",
      brand: "PHILLIPS",
      bedSize: "1000 × 500 × 500 mm",
      highlightSpec: "1000 × 500 × 500 (1 Ton)",
      capacity: "1 Ton",
      scope: "Sharp internal ribs and blind precision pockets up to 1-ton table load.",
      envelopeRatio: [1000, 500],
      image: { url: "", alt: "PHILLIPS 1 Ton EDM at SMMIPL" },
    },
    {
      _id: "mc-09-electronic-wirecut",
      code: "09",
      machineType: "Wire Cut",
      category: "edm-wirecut",
      categoryLabel: "Precision Wire Cut",
      // TODO(client): Confirm OEM spelling ("Electronic" vs "Electronica")
      brand: "Electronic",
      bedSize: "1000 × 500 × 500 mm",
      highlightSpec: "1000 × 500 × 500 (1 Ton)",
      capacity: "1 Ton",
      scope: "Taper profiling, stamping punches/dies, and tight-clearance core slots.",
      envelopeRatio: [1000, 500],
      image: { url: "", alt: "Electronic 1 Ton Wire Cut at SMMIPL" },
    },
    {
      _id: "mc-10-tool-master",
      code: "10",
      machineType: "Tool Master",
      category: "special",
      categoryLabel: "Tool Room Milling",
      // TODO(client): Confirm Tool Master make & bed dimensions
      brand: "In-House Tool Room",
      bedSize: "Precision Tooling Setup",
      highlightSpec: "Tool Master",
      scope: "Dedicated tool-room milling, slotting, and secondary die fitting.",
      envelopeRatio: [900, 500],
      image: { url: "", alt: "Tool Master machine at SMMIPL" },
    },
    {
      _id: "mc-11-gun-drill",
      code: "11",
      machineType: "Gun Drill",
      category: "special",
      categoryLabel: "Deep-Hole Cooling Drilling",
      // TODO(client): Confirm Gun Drill capacity & max drilling depth
      brand: "In-House Tool Room",
      bedSize: "Deep-Hole Cooling Channels",
      highlightSpec: "Gun Drill",
      scope: "Balanced cooling circuits and deep ejector/heater bores in mould plates.",
      envelopeRatio: [1200, 600],
      image: { url: "", alt: "Gun Drill deep-hole machine at SMMIPL" },
    },
  ],

  facilitiesHeader: {
    eyebrow: "MANUFACTURING FACILITIES",
    heading: "Shop-Floor Bays",
    highlightWord: "Shop-Floor",
    subtext:
      "Dedicated zones for heavy CNC milling, spark erosion, fitting, and pre-dispatch inspection.",
  },

  facilities: [
    {
      _id: "facility-img05",
      slotCode: "img05",
      title: "CNC & VMC Machining Floor",
      highlightTag: "Up to 2600 mm Bed",
      caption:
        "Heavy-duty VMC line for large mould bases, HPDC die bolsters, and multi-cavity plates.",
      image: { url: "", alt: "SMMIPL manufacturing facility img05" },
    },
    {
      _id: "facility-img02",
      slotCode: "img02",
      title: "EDM, Fitting & Inspection Bay",
      highlightTag: "EDM · Wire Cut · Fitting",
      caption:
        "Precision finishing benches, spark erosion cells, and mould assembly verification.",
      image: { url: "", alt: "SMMIPL manufacturing facility img02" },
    },
  ],

  strengthsHeader: {
    eyebrow: "OUR SMMIPL",
    heading: "Strengths & Capabilities",
    highlightWord: "Capabilities",
    subtext:
      "Proven tooling engineering from compact multi-cavity parts to heavy casting dies and inspection fixtures.",
  },

  strengths: [
    {
      _id: "str-01",
      number: "01",
      title: "Standard Moulds",
      highlight: "Small to large size moulds",
    },
    {
      _id: "str-02",
      number: "02",
      title: "Hot Runner Moulds",
      highlight: "Already developed with 4-drop sequential",
    },
    {
      _id: "str-03",
      number: "03",
      title: "Multi-Cavity Moulds",
      highlight: "Already developed up to 64 cavities",
    },
    {
      _id: "str-04",
      number: "04",
      title: "Precision Moulds",
    },
    {
      _id: "str-05",
      number: "05",
      title: "Insert Moulding Moulds",
    },
    {
      _id: "str-06",
      number: "06",
      title: "2K Moulding Moulds",
    },
    {
      _id: "str-07",
      number: "07",
      title: "HPDC Dies",
    },
    {
      _id: "str-08",
      number: "08",
      title: "LPDC Dies",
    },
    {
      _id: "str-09",
      number: "09",
      title: "Sheet Metal Tandem Tools",
    },
    {
      _id: "str-10",
      number: "10",
      title: "Jigs & Gauges",
    },
    {
      _id: "str-11",
      number: "11",
      title: "Fixtures",
      highlight: "Trimming, Checking, Shrinkage",
    },
  ],

  cta: {
    heading: "Have a tooling project ready for machining?",
    subtext:
      "Share your CAD drawings with our IMT Manesar engineers for cycle time, cavity layout, and quote turnaround.",
    buttonLabel: "Get a Quote",
    buttonHref: "/contact",
  },
};
