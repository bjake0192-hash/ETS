export type IconKey =
  | "Building2"
  | "Factory"
  | "Wrench"
  | "ClipboardCheck"
  | "Leaf"
  | "Lightbulb"
  | "ShieldAlert"
  | "Network"
  | "Stethoscope"
  | "ShoppingBag"
  | "GraduationCap"
  | "Zap";

export interface Service {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  description: string;
  capabilities: string[];
  image: string;
  gallery?: string[];
  icon: IconKey;
}

export interface Sector {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
  points: string[];
  image: string;
  icon: IconKey;
}

export interface Project {
  slug: string;
  title: string;
  location: string;
  type: string;
  value: string;
  duration: string;
  image: string;
  overview: string;
  scope: string[];
  outcome: string;
}

export const services: Service[] = [
  {
    slug: "commercial-installations",
    title: "Commercial Installations",
    tagline: "Complete electrical fit-outs for offices, retail and corporate environments.",
    summary:
      "End-to-end electrical design and installation for commercial fit-outs, refurbishments and new-build workplaces.",
    description:
      "We deliver complete electrical infrastructure for commercial spaces — from Cat A shell-and-core through to Cat B fit-out. Our teams work alongside main contractors, architects and designers to deliver installations that are on programme, fully compliant and finished to a premium standard, with minimal disruption to surrounding operations.",
    capabilities: [
      "Cat A & Cat B Office Fit-outs",
      "Retail & Hospitality Power",
      "Custom Lighting Design",
      "Power Distribution & Containment",
      "Small Power & Structured Data",
      "Landlord & Tenant Works",
    ],
    image: "/services2.jpg",
    icon: "Building2",
  },
  {
    slug: "industrial-electrical",
    title: "Industrial Electrical",
    tagline: "Heavy-duty power distribution and control for factories, warehouses and logistics sites.",
    summary:
      "Robust LV and HV power distribution, control and lighting for manufacturing, warehousing and logistics environments.",
    description:
      "Industrial sites demand electrical systems engineered to withstand harsh conditions and continuous high-load demand. We design and install heavy-duty power distribution, machinery connections, control panel wiring and high-bay lighting built for round-the-clock reliability and future capacity.",
    capabilities: [
      "High Voltage & LV Distribution",
      "Machinery Power & Connections",
      "Control Panel Wiring & Automation",
      "High-Bay & Warehouse Lighting",
      "Busbar & Cable Management",
      "Three-Phase Installations",
    ],
    image: "/services1.jpg",
    icon: "Factory",
  },
  {
    slug: "maintenance-support",
    title: "Maintenance & Support",
    tagline: "Planned and reactive maintenance that keeps operations running.",
    summary:
      "Scheduled and reactive electrical maintenance to protect uptime, safety and compliance across your estate.",
    description:
      "Downtime is costly. Our maintenance contracts combine planned preventive inspections with rapid reactive response, fault finding and condition reporting, so your electrical infrastructure stays safe, compliant and operational — with clear asset records and predictable scheduling.",
    capabilities: [
      "Planned Preventive Maintenance",
      "Rapid Reactive Response",
      "Fault Finding & Repair",
      "Condition & Asset Reporting",
      "Compliance Scheduling",
      "Multi-Site Estate Support",
    ],
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop",
    icon: "Wrench",
  },
  {
    slug: "testing-commissioning",
    title: "Testing & Commissioning",
    tagline: "Inspection, testing and certification to BS 7671.",
    summary:
      "EICR reports, PAT testing, emergency lighting testing and full system commissioning with certification.",
    description:
      "Our inspection and testing services keep your facilities compliant with the latest BS 7671 regulations. From periodic EICR condition reports to new-installation certification and specialist commissioning, every survey is documented with clear, actionable findings.",
    capabilities: [
      "EICR Condition Reports",
      "PAT Testing",
      "Emergency Lighting Testing",
      "Thermal Imaging Surveys",
      "New Installation Certification",
      "System Commissioning",
    ],
    image: "/lighting2.jpg",
    icon: "ClipboardCheck",
  },
  {
    slug: "energy-efficiency",
    title: "Energy Efficiency",
    tagline: "EV charging, LED upgrades and renewable integration.",
    summary:
      "Energy-saving lighting, EV charging infrastructure and renewable integration to cut running costs.",
    description:
      "As an OLEV-approved installer, we help commercial clients reduce energy costs and carbon impact. We deliver scalable EV charging infrastructure, LED lighting upgrades with intelligent controls, load monitoring and renewable integration — engineered for commercial fleets and public environments.",
    capabilities: [
      "EV Charging Infrastructure",
      "LED Lighting Upgrades",
      "Lighting Controls & Sensors",
      "Load Monitoring",
      "Solar & Renewable Integration",
      "Energy Audits",
    ],
    image: "/charger1.jpg",
    gallery: ["/charger1.jpg", "/charger2.jpg", "/charger3.jpg"],
    icon: "Leaf",
  },
  {
    slug: "emergency-lighting",
    title: "Emergency Lighting",
    tagline: "Design, installation and testing of compliant systems.",
    summary:
      "Compliant emergency lighting design, installation, testing and certification for safe evacuation.",
    description:
      "Emergency lighting is a life-safety system and a legal requirement. We design and install self-contained and central battery systems, provide monthly and annual testing, and deliver the documentation needed to demonstrate full compliance across escape routes and open areas.",
    capabilities: [
      "Compliance-Led Design",
      "Self-Test Systems",
      "Central Battery & Self-Contained",
      "Escape Route Illumination",
      "Monthly & Annual Testing",
      "Documentation & Certification",
    ],
    image: "/lighting2.jpg",
    icon: "Lightbulb",
  },
  {
    slug: "fire-alarm-systems",
    title: "Fire Alarm Systems",
    tagline: "Detection, alarm and integration to commercial safety standards.",
    summary:
      "Design, installation and servicing of addressable and conventional fire detection and alarm systems.",
    description:
      "We design, install, commission and maintain fire detection and alarm systems tailored to each building's risk profile and occupancy. Systems are integrated with BMS and emergency systems where required, with cause-and-effect programming and ongoing servicing to keep detection fully operational.",
    capabilities: [
      "Addressable & Conventional Systems",
      "Detection Design",
      "BMS & Emergency Integration",
      "Cause & Effect Programming",
      "Installation & Commissioning",
      "Servicing & Certification",
    ],
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop",
    icon: "ShieldAlert",
  },
  {
    slug: "data-infrastructure",
    title: "Data & Infrastructure",
    tagline: "Structured cabling, server rooms and integrated data solutions.",
    summary:
      "Structured cabling, comms rooms and integrated data infrastructure for modern commercial environments.",
    description:
      "Reliable data infrastructure underpins every modern workplace. We install structured cabling, fit out server and comms rooms, and deliver tested, certified data networks — integrated cleanly alongside power and containment for a single, coordinated installation.",
    capabilities: [
      "Structured Cabling (Cat5e / 6 / 6a)",
      "Server Room Fit-outs",
      "Comms Cabinets & Patch Panels",
      "Fibre Optic Installations",
      "Network Testing & Certification",
      "Integrated AV & Data",
    ],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2070&auto=format&fit=crop",
    icon: "Network",
  },
];

export const sectors: Sector[] = [
  {
    slug: "commercial-corporate",
    title: "Commercial & Corporate",
    subtitle: "High-Performance Workplaces",
    description:
      "Modern office environments require robust, flexible electrical infrastructure. From Cat A/B fit-outs to intelligent lighting and power distribution systems, we deliver environments that foster productivity.",
    detail:
      "We work with occupiers, developers and fit-out contractors to deliver workplaces that are flexible, efficient and finished to a high standard. Whether it's a single floor or a full headquarters, our installations are coordinated with the wider construction programme and built for long-term adaptability.",
    points: [
      "Architectural Lighting Systems",
      "Floor Box & Underfloor Power",
      "Server Room Infrastructure",
      "Energy Management",
    ],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
    icon: "Building2",
  },
  {
    slug: "industrial-logistics",
    title: "Industrial & Logistics",
    subtitle: "24/7 Operational Reliability",
    description:
      "Downtime is not an option in logistics and manufacturing. We engineer heavy-duty electrical systems designed to withstand harsh environments and continuous high-load demand.",
    detail:
      "From distribution centres to production lines, we deliver power infrastructure sized for continuous operation and future expansion. Installations are planned around live operations to minimise disruption, with durable components specified for demanding industrial environments.",
    points: [
      "High Voltage Installations",
      "Machinery Power Drops",
      "High-Bay LED Lighting",
      "Automated Control Systems",
    ],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
    icon: "Factory",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    subtitle: "Critical Systems & Compliance",
    description:
      "Working in live healthcare environments requires extreme care, precision, and infection control. We install critical backup systems and medical-grade infrastructure.",
    detail:
      "Healthcare estates demand absolute reliability and strict compliance. We install and maintain critical power, UPS and medical-grade infrastructure while working safely within live, occupied clinical environments, coordinating closely with estates teams to avoid disruption to patient care.",
    points: [
      "Uninterruptible Power Supplies (UPS)",
      "Medical IT Systems",
      "Nurse Call Installations",
      "HTM 06-01 Compliance",
    ],
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop",
    icon: "Stethoscope",
  },
  {
    slug: "retail-leisure",
    title: "Retail & Leisure",
    subtitle: "Customer-Centric Environments",
    description:
      "In retail, atmosphere is everything. We work alongside designers and architects to deliver complex lighting schemes and point-of-sale infrastructure that enhance the customer experience.",
    detail:
      "Retail and leisure projects move fast and are often delivered out of hours. We deliver fast-track fit-outs, feature and display lighting, point-of-sale power and life-safety systems that meet brand standards while keeping to tight handover deadlines.",
    points: [
      "Display & Accent Lighting",
      "POS Power Infrastructure",
      "Fire Alarm Systems",
      "Fast-Track Fit-outs",
    ],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop",
    icon: "ShoppingBag",
  },
  {
    slug: "education",
    title: "Education",
    subtitle: "Safe Learning Spaces",
    description:
      "From primary schools to university campuses, we upgrade legacy systems and install modern technologies to create safe, energy-efficient learning environments.",
    detail:
      "Educational estates combine ageing infrastructure with evolving technology needs. We upgrade legacy systems, install modern power and data, and deliver safeguarding and life-safety provisions — with works scheduled around term times to keep learning uninterrupted.",
    points: [
      "Campus Networking & Power",
      "Interactive Classroom Setup",
      "Safeguarding & Access Control",
      "Holiday Period Scheduling",
    ],
    image: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2086&auto=format&fit=crop",
    icon: "GraduationCap",
  },
  {
    slug: "ev-green-energy",
    title: "EV & Green Energy",
    subtitle: "Sustainable Infrastructure",
    description:
      "As the UK transitions to sustainable energy, we are at the forefront of installing scalable electric vehicle charging networks and renewable integration for commercial clients.",
    detail:
      "We help commercial clients make the transition to sustainable energy with scalable EV charging networks, load management and renewable integration. From site capacity assessments through to multi-point installation and ongoing maintenance, we deliver infrastructure ready to grow with demand.",
    points: [
      "Commercial Fleet Charging",
      "Public Infrastructure",
      "Load Management Systems",
      "Renewable Integration",
    ],
    image: "https://images.unsplash.com/photo-1620803593652-19e340a631e8?q=80&w=2069&auto=format&fit=crop",
    icon: "Zap",
  },
];

export const projects: Project[] = [
  {
    slug: "global-tech-headquarters",
    title: "Global Tech Headquarters",
    location: "Central London",
    type: "Complete Commercial Fit-out",
    value: "£2.4M",
    duration: "14 Months",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2070&auto=format&fit=crop",
    overview:
      "A full electrical fit-out of a multi-floor corporate headquarters, delivered alongside the principal contractor to a demanding programme and premium finish standard.",
    scope: [
      "Complete power distribution and containment",
      "Architectural and feature lighting",
      "Structured data and comms rooms",
      "Fire detection and life-safety systems",
    ],
    outcome:
      "Delivered on programme and within budget, with a coordinated installation that supported the building's handover and ongoing fit-out phases.",
  },
  {
    slug: "national-logistics-hub",
    title: "National Logistics Hub",
    location: "Manchester Gateway",
    type: "Industrial Infrastructure",
    value: "£1.8M",
    duration: "9 Months",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop",
    overview:
      "Industrial power infrastructure for a large distribution facility, engineered for continuous high-load operation and future expansion.",
    scope: [
      "High-bay LED lighting installation",
      "LV distribution and busbar systems",
      "Machinery and charging-bay power",
      "Warehouse containment and controls",
    ],
    outcome:
      "A robust, expandable power system designed around live logistics operations, delivered with minimal disruption to the site.",
  },
  {
    slug: "advanced-research-facility",
    title: "Advanced Research Facility",
    location: "Cambridge Science Park",
    type: "Specialist Engineering",
    value: "£3.1M",
    duration: "18 Months",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070&auto=format&fit=crop",
    overview:
      "Specialist electrical engineering for a research facility, including resilient power and controlled environments demanding precise tolerances.",
    scope: [
      "Resilient and backup power systems",
      "Specialist containment and earthing",
      "Environmental and systems integration",
      "Testing and commissioning",
    ],
    outcome:
      "A precision installation supporting sensitive research environments, fully commissioned and certified on completion.",
  },
  {
    slug: "metro-retail-center",
    title: "Metro Retail Center",
    location: "Birmingham City Centre",
    type: "Retail Power Systems",
    value: "£950k",
    duration: "6 Months",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop",
    overview:
      "A fast-track retail power and lighting scheme delivered to a fixed opening date across a busy city-centre destination.",
    scope: [
      "Feature and display lighting",
      "Point-of-sale power infrastructure",
      "Fire alarm and life-safety systems",
      "Out-of-hours installation",
    ],
    outcome:
      "Completed to a fixed retail launch deadline, meeting brand lighting standards throughout.",
  },
  {
    slug: "nhs-healthcare-trust",
    title: "NHS Healthcare Trust",
    location: "Leeds",
    type: "Critical Power & Backup",
    value: "£1.2M",
    duration: "11 Months",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop",
    overview:
      "Critical power and backup infrastructure delivered within a live healthcare environment, working to strict compliance and infection-control requirements.",
    scope: [
      "Uninterruptible power supply (UPS) systems",
      "Critical distribution and resilience",
      "Medical IT and life-safety systems",
      "Compliance testing and certification",
    ],
    outcome:
      "Delivered safely within an occupied clinical setting, maintaining continuity of care throughout works.",
  },
  {
    slug: "ev-fleet-charging-network",
    title: "EV Fleet Charging Network",
    location: "Nationwide Rollout",
    type: "Infrastructure",
    value: "£4.5M",
    duration: "Ongoing",
    image: "https://images.unsplash.com/photo-1620803593652-19e340a631e8?q=80&w=2069&auto=format&fit=crop",
    overview:
      "A scalable, multi-site commercial EV charging rollout designed to grow with fleet demand and grid capacity.",
    scope: [
      "Site capacity assessments",
      "Multi-point charger installations",
      "Load management and balancing",
      "Ongoing maintenance and support",
    ],
    outcome:
      "A phased infrastructure programme enabling commercial fleets to transition to electric at scale.",
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((item) => item.slug === slug);
}

export function getSector(slug: string): Sector | undefined {
  return sectors.find((item) => item.slug === slug);
}

export function getProject(slug: string): Project | undefined {
  return projects.find((item) => item.slug === slug);
}
