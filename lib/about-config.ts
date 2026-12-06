/**
 * About Us / Our Story page configuration shaped to mirror a future Sanity "aboutPage" singleton.
 * Unconfirmed items are marked with TODO(client).
 */

export interface AboutImageField {
  url: string;
  alt: string;
}

export interface AboutLeader {
  _id: string;
  name: string;
  title: string;
  photo: AboutImageField;
}

export interface AboutFact {
  _id: string;
  value: string;
  numericValue?: number;
  suffix?: string;
  label: string;
}

export interface AboutPillar {
  _id: string;
  number: string;
  icon: "Cpu" | "Globe" | "ShieldCheck";
  title: string;
  description: string;
  clientNames?: string[];
}

export interface MissionCommitment {
  _id: string;
  number: string;
  label: string;
  startWord: number;
  endWord: number;
}

export interface MissionVisionBlock {
  eyebrow: string;
  statement: string;
  highlights: string[];
  commitments: MissionCommitment[];
}

export interface AboutPageConfig {
  hero: {
    breadcrumbHomeLabel: string;
    breadcrumbHomeHref: string;
    breadcrumbCurrent: string;
    eyebrow: string;
    heading: string;
    subtext: string;
    // Leave url empty until a real wide tool-room photo is available
    image: AboutImageField;
  };
  leaders: AboutLeader[];
  story: {
    eyebrow: string;
    verticalLabel: string;
    lead: string;
    paragraphs: string[];
  };
  facts: AboutFact[];
  lookingAhead: {
    label: string;
    industries: string[];
  };
  mission: MissionVisionBlock;
  // Optional second block so a dedicated Vision statement can be added without changing MissionScroll
  vision?: MissionVisionBlock;
  pillars: {
    eyebrow: string;
    heading: string;
    // TODO(client): Set to true only after written approval to display client names publicly
    clientNamesApproved: boolean;
    items: AboutPillar[];
  };
  cta: {
    heading: string;
    subtext: string;
    buttonLabel: string;
    buttonHref: string;
  };
}

export const ABOUT_PAGE_CONFIG: AboutPageConfig = {
  hero: {
    breadcrumbHomeLabel: "Home",
    breadcrumbHomeHref: "/",
    breadcrumbCurrent: "About Us",
    eyebrow: "ABOUT US",
    heading: "Our Story",
    subtext: "Molding Excellence, Shaping Futures.",
    // TODO(client): Add a real 21:9 wide tool-room photograph when ready
    image: {
      url: "",
      alt: "SMMIPL precision tool room manufacturing floor in IMT Manesar",
    },
  },

  leaders: [
    {
      _id: "leader-arvind-rana",
      name: "Mr. Arvind Rana",
      title: "Managing Director",
      // TODO(client): Upload real portrait photograph
      photo: {
        url: "",
        alt: "Mr. Arvind Rana, Managing Director at SMMIPL",
      },
    },
    {
      _id: "leader-anuj-kumar",
      name: "Mr. Anuj Kumar",
      // TODO(client): Confirm exact designation for second leadership profile
      title: "GM - Business Development",
      // TODO(client): Upload real portrait photograph
      photo: {
        url: "",
        alt: "Mr. Anuj Kumar, GM - Business Development at SMMIPL",
      },
    },
  ],

  story: {
    eyebrow: "WELCOME TO SHRI MARUTI MOULDS INDIA PRIVATE LIMITED",
    verticalLabel: "MOLDING EXCELLENCE, SHAPING FUTURES",
    lead: "One of India's leading commercial tool rooms, serving the automotive and engineering industries.",
    paragraphs: [
      "With 7+ years of experience, a state-of-the-art manufacturing facility and strong project management expertise, we are a trusted tooling supplier to numerous OEMs.",
      "We are dedicated to delivering tooling solutions that drive success for our customers across industries.",
      "We excel in the design, development and manufacturing of high-quality tooling solutions.",
      "Our 6,500 sq ft tool room is located in the industrial hub of IMT Manesar, Gurugram, in the NCR.",
    ],
  },

  facts: [
    {
      _id: "fact-experience",
      // TODO(client): Confirm exact years in operation
      value: "7+",
      numericValue: 7,
      suffix: "+",
      label: "Years of experience",
    },
    {
      _id: "fact-facility",
      value: "6,500",
      numericValue: 6500,
      suffix: "",
      label: "Sq ft tool room",
    },
    {
      _id: "fact-location",
      value: "IMT Manesar",
      label: "Gurugram, NCR",
    },
    {
      _id: "fact-industries",
      value: "Automotive & Engineering",
      label: "Industries served",
    },
  ],

  lookingAhead: {
    label: "EXPANDING INTO",
    industries: [
      "Electric Vehicles",
      "Electronics",
      "Lighting",
      "Medical Healthcare",
      "Sanitary Ware",
      "Packaging Boxes and Containers",
    ],
  },

  mission: {
    // TODO(client): Client to confirm final mission wording, highlights, and commitment milestones
    eyebrow: "OUR MISSION",
    statement:
      "To be a world-renowned player in the global arena, through world-class manufacturing systems, high-precision quality work, and an employee-centric work environment that delights our customers and contributes to the growth of our stakeholders and society.",
    highlights: [
      "world-renowned",
      "world-class manufacturing systems",
      "high-precision quality",
      "employee-centric",
      "delights our customers",
      "stakeholders and society",
    ],
    commitments: [
      {
        _id: "commitment-global",
        number: "01",
        label: "Global standing",
        startWord: 0,
        endWord: 8,
      },
      {
        _id: "commitment-systems",
        number: "02",
        label: "Manufacturing systems",
        startWord: 9,
        endWord: 12,
      },
      {
        _id: "commitment-quality",
        number: "03",
        label: "Precision quality",
        startWord: 13,
        endWord: 15,
      },
      {
        _id: "commitment-people",
        number: "04",
        label: "People first",
        startWord: 16,
        endWord: 20,
      },
      {
        _id: "commitment-growth",
        number: "05",
        label: "Shared growth",
        startWord: 21,
        endWord: 34,
      },
    ],
  },

  pillars: {
    eyebrow: "WHY SMMIPL",
    heading: "Why Choose Shri Maruti Moulds India?",
    // TODO(client): Confirm permission before flipping to true
    clientNamesApproved: false,
    items: [
      {
        _id: "pillar-technology",
        number: "01",
        icon: "Cpu",
        title: "Cutting-Edge Technology",
        description:
          "We are a forward-thinking, systems-driven company committed to adopting the latest technological advancements in our field.",
      },
      {
        _id: "pillar-expertise",
        number: "02",
        icon: "Globe",
        title: "Global Expertise",
        description:
          "Our work with renowned international clients has enriched our expertise and reinforced our position as a preferred tooling partner.",
        clientNames: [
          "Hitachi",
          "Mindarika",
          "The Supreme Industries",
          "Welspun",
          "Rico India",
          "Uno Minda",
          "Mothersons",
          "Panasonic",
        ],
      },
      {
        _id: "pillar-service",
        number: "03",
        icon: "ShieldCheck",
        title: "Dependable Service",
        description:
          "With a focus on consistent performance and reliable after-sales support, we have earned the trust of our clients, reflected in repeat orders and accolades over the years.",
      },
    ],
  },

  cta: {
    heading: "Have a tooling requirement? Let's talk.",
    subtext:
      "Share your part drawings or production targets with our IMT Manesar tool room engineers.",
    buttonLabel: "Get a Quote",
    buttonHref: "/contact",
  },
};
