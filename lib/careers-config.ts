/**
 * Careers page configuration shaped to mirror a future Sanity schema.
 * Unconfirmed openings and headcount notes are marked with TODO(client).
 */

export type CareerDepartment =
  | "Machining & CNC"
  | "Design & Engineering"
  | "Assembly & Quality";

export interface CareerRole {
  _id: string;
  code: string;
  title: string;
  department: CareerDepartment;
  location: string;
  employmentType: string;
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export interface CareerFact {
  _id: string;
  value: string;
  label: string;
}

export interface HiringStep {
  _id: string;
  number: string;
  title: string;
  detail: string;
}

export const RESUME_FILE_RULES = {
  acceptedExtensions: [".pdf", ".doc", ".docx"],
  acceptedAcceptAttr: ".pdf,.doc,.docx",
  acceptedDisplay: "PDF, DOC, DOCX",
  maxFileSizeBytes: 5 * 1024 * 1024, // 5 MB
  maxFileSizeLabel: "5 MB",
} as const;

export const CAREERS_CONFIG = {
  hero: {
    breadcrumbHomeLabel: "Home",
    breadcrumbHomeHref: "/",
    breadcrumbCurrent: "Careers",
    heading: "Build precision tooling from CAD to steel.",
    highlightPhrase: "from CAD to steel.",
    subtext:
      "Inside our IMT Manesar tool room, mould designers, VMC programmers, and fitters see every tool through from raw block to customer trial.",
    facts: [
      {
        _id: "career-fact-location",
        value: "IMT Manesar",
        label: "Sector 7, Gurugram (On-site)",
      },
      {
        _id: "career-fact-team",
        // TODO(client): Confirm current headcount across tool room & design
        value: "50+",
        label: "Engineers and technicians",
      },
      {
        _id: "career-fact-floor",
        value: "6,500 sq ft",
        label: "Tool room manufacturing floor",
      },
    ] as CareerFact[],
  },

  departments: [
    "All",
    "Machining & CNC",
    "Design & Engineering",
    "Assembly & Quality",
  ] as const,

  // TODO(client): Confirm active job openings, experience bands, and add/archive roles in CMS
  roles: [
    {
      _id: "role-vmc-programmer",
      code: "TR-01",
      title: "VMC Operator & CNC Programmer",
      department: "Machining & CNC",
      location: "IMT Manesar, Gurugram",
      employmentType: "Full-time · On-site",
      experience: "2–6 years",
      summary:
        "Set up, program, and run 3-axis VMC centers (Phillips, STM, Cosmos, Zonjet) for core, cavity, and mould-base machining.",
      responsibilities: [
        "Generate efficient roughing and semi-finish/finish CAM toolpaths for hardened tool steel and P20 plates",
        "Perform job clamping, dial alignment, and zero-point offset verification on bed sizes up to 2600 × 1400 mm",
        "Inspect machined pockets and parting lines using bore gauges, micrometers, and height gauges",
      ],
      requirements: [
        "Hands-on experience on Fanuc / Mitsubishi / Siemens CNC controllers",
        "Proficiency with CAM programming (Delcam / PowerMill / NX CAM or equivalent)",
        "Ability to read GD&T engineering drawings and surface finish callouts",
      ],
    },
    {
      _id: "role-mould-designer",
      code: "DE-02",
      title: "Mould & Die Design Engineer",
      department: "Design & Engineering",
      location: "IMT Manesar, Gurugram",
      employmentType: "Full-time · On-site",
      experience: "3–7 years",
      summary:
        "Design single/multi-cavity plastic injection moulds, 4-drop hot runner layouts, and HPDC/LPDC casting dies from customer CAD.",
      responsibilities: [
        "Conduct DFM reviews covering draft angles, parting lines, gating, ejection, and cooling circuits",
        "Build complete 3D mould assemblies, BOMs, and 2D machining/fitting drawings",
        "Coordinate closely with CNC machining and assembly teams during tool build and trials",
      ],
      requirements: [
        "Degree or diploma in Tool & Die Engineering / Mechanical Engineering",
        "Strong 3D CAD skills in Siemens NX / SolidWorks / Creo for mould design",
        "Experience with multi-cavity, insert, or sequential hot-runner tooling preferred",
      ],
    },
    {
      _id: "role-edm-wirecut",
      code: "TR-03",
      title: "EDM & Wire Cut Operator",
      department: "Machining & CNC",
      location: "IMT Manesar, Gurugram",
      employmentType: "Full-time · On-site",
      experience: "2–5 years",
      summary:
        "Operate spark erosion EDM and precision wire-cut machines (up to 1-ton table capacity) for sharp internal profiles and die punches.",
      responsibilities: [
        "Set up copper/graphite electrodes and execute precision spark erosion with minimal overcut",
        "Run taper and multi-pass skim cuts on wire-cut machines for progressive stamping dies and core inserts",
        "Maintain electrode logs, dielectric cleanliness, and dimensional accuracy records",
      ],
      requirements: [
        "ITI / Diploma in Tool & Die Making or equivalent shop-floor experience",
        "Proven experience operating 1-ton capacity sinker EDM or CNC Wire Cut",
        "Understanding of spark gaps, surface finish grades, and clamping stability",
      ],
    },
    {
      _id: "role-tool-fitter",
      code: "AQ-04",
      title: "Tool Room Fitter & Assembly Technician",
      department: "Assembly & Quality",
      location: "IMT Manesar, Gurugram",
      employmentType: "Full-time · On-site",
      experience: "3–8 years",
      summary:
        "Handle precision fitting, blue-matching, polishing, slider alignment, and pre-dispatch assembly across injection moulds and dies.",
      responsibilities: [
        "Assemble complete mould stacks, hot-runner manifolds, hydraulic/mechanical lifters, and ejector systems",
        "Perform spotting and parting-line matching to prevent flash during high-pressure trials",
        "Support mould trials, corrective modifications, and preventive maintenance",
      ],
      requirements: [
        "Strong command of hand polishing, fitting tolerances, and hydraulic/cooling checks",
        "Experience assembling multi-cavity moulds or HPDC/LPDC dies",
        "Detail-oriented work ethic with safety and cleanliness discipline",
      ],
    },
    {
      _id: "role-cmm-quality",
      code: "AQ-05",
      title: "Quality & Inspection Engineer",
      department: "Assembly & Quality",
      location: "IMT Manesar, Gurugram",
      employmentType: "Full-time · On-site",
      experience: "2–5 years",
      summary:
        "Verify incoming steel hardness, in-process electrode/insert tolerances, and checking-fixture alignment for OEM dispatch.",
      responsibilities: [
        "Prepare first-article inspection (FAI) and dimensional layout reports for moulded parts and fixtures",
        "Calibrate checking fixtures, trimming gauges, and shrinkage verification blocks",
        "Track rework root causes and maintain ISO inspection documentation",
      ],
      requirements: [
        "Diploma or B.Tech in Mechanical / Production Engineering",
        "Hands-on experience with CMM / vision measuring / vernier & micrometer inspection",
        "Clear documentation habits and knowledge of OEM PPAP / dimensional reports",
      ],
    },
  ] as CareerRole[],

  generalRoleLabel: "General Application / Walk-in",

  hiringSteps: [
    {
      _id: "step-review",
      number: "01",
      title: "Application review",
      detail:
        "Our tool room lead reviews your resume and machine or CAD background within 3 working days.",
    },
    {
      _id: "step-floor",
      number: "02",
      title: "Technical & floor round",
      detail:
        "Hands-on discussion in IMT Manesar covering drawings, tolerances, or controller/CAD workflow.",
    },
    {
      _id: "step-offer",
      number: "03",
      title: "Offer & onboarding",
      detail:
        "Direct role clarity, shift schedule confirmation, and onboarding with your bay team.",
    },
  ] as HiringStep[],

  formCopy: {
    heading: "Apply directly",
    subtext:
      "Select an open role or submit a general application with your resume.",
    submitLabel: "Submit application",
    submittingLabel: "Sending application...",
    successHeading: "Application received",
    successBody:
      "Thank you for applying to SMMIPL. Our hiring team will review your resume and reach out if your profile matches an active requirement.",
  },
} as const;
