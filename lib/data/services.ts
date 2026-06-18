export interface Service {
  name: string;
  slug: string;
  description: string;
  icon: string;
  longDescription: string;
  benefits: string[];
}

export const services: Service[] = [
  {
    name: "Troubleshooting & Repairs",
    slug: "troubleshooting-repairs",
    description: "Fast diagnosis and repair of electrical problems in your home or business.",
    icon: "Wrench",
    longDescription:
      "Electrical problems can range from flickering lights and tripping breakers to more serious wiring faults. Salty's Electric provides thorough diagnostics and reliable repairs to get your electrical system back in safe, working order. Jared personally handles every service call with the attention to detail it deserves.",
    benefits: [
      "Same-day service available",
      "Full system diagnostics",
      "Code-compliant repairs",
      "Written estimate before work begins",
      "Warranty on all repairs",
    ],
  },
  {
    name: "Service & Panel Upgrades",
    slug: "service-panel-upgrades",
    description: "Upgrade your electrical panel to handle modern power demands safely.",
    icon: "Cpu",
    longDescription:
      "Older electrical panels can be a safety hazard and struggle to meet the demands of modern homes and businesses. Salty's Electric specializes in electrical panel upgrades and service upgrades, ensuring your system is safe, code-compliant, and ready for today's electrical loads.",
    benefits: [
      "200A, 400A, and custom upgrades",
      "Main service upgrades",
      "Sub-panel installations",
      "Utility coordination",
      "Permit-pulled work",
    ],
  },
  {
    name: "New Construction",
    slug: "new-construction",
    description: "Complete electrical installation for new homes and commercial buildings.",
    icon: "Building",
    longDescription:
      "From the ground up, Salty's Electric provides complete electrical rough-in and finish work for new construction projects throughout Southwest Washington. We work closely with builders, contractors, and homeowners to ensure every project meets code and is completed on schedule.",
    benefits: [
      "Full rough-in and trim-out",
      "Coordination with general contractors",
      "Inspection-ready work",
      "On-time project delivery",
      "Competitive new construction pricing",
    ],
  },
  {
    name: "Remodels & Additions",
    slug: "remodels-additions",
    description: "Electrical work for home remodels, room additions, and renovations.",
    icon: "HardHat",
    longDescription:
      "Whether you're adding a room, remodeling a kitchen, or finishing a basement, Salty's Electric handles all the electrical work your project requires. We integrate new wiring seamlessly with your existing system while meeting all current electrical codes.",
    benefits: [
      "Kitchen and bathroom remodels",
      "Room additions and ADUs",
      "Basement finishing",
      "Outlet and circuit additions",
      "Lighting upgrades",
    ],
  },
  {
    name: "Residential Electrical",
    slug: "residential-electrical",
    description: "Full-service residential electrical for homes throughout Southwest Washington.",
    icon: "Home",
    longDescription:
      "Your home's electrical system is critical for safety and comfort. Salty's Electric provides complete residential electrical services — from new installations and upgrades to troubleshooting and repairs. Jared treats every home like his own, delivering quality workmanship you can trust.",
    benefits: [
      "Whole-home rewiring",
      "Outlet and switch installation",
      "Ceiling fan and fixture installation",
      "Smoke/CO detector installation",
      "Home safety inspections",
    ],
  },
  {
    name: "Commercial Electrical",
    slug: "commercial-electrical",
    description: "Reliable electrical services for businesses, offices, and retail spaces.",
    icon: "Building2",
    longDescription:
      "Salty's Electric delivers professional commercial electrical services to businesses across Southwest Washington. We understand that downtime costs money, so we work efficiently and professionally to minimize disruption to your operations.",
    benefits: [
      "Office and retail electrical",
      "Lighting retrofits and upgrades",
      "Panel and service upgrades",
      "Tenant improvement work",
      "Code compliance upgrades",
    ],
  },
  {
    name: "Industrial Electrical",
    slug: "industrial-electrical",
    description: "Heavy-duty industrial electrical installations and maintenance.",
    icon: "Factory",
    longDescription:
      "Industrial facilities demand robust, reliable electrical systems. Salty's Electric has the expertise to handle high-voltage installations, motor controls, three-phase power, and complex industrial electrical requirements safely and efficiently.",
    benefits: [
      "Three-phase power installations",
      "Motor and machine connections",
      "High-voltage work",
      "Conduit installation",
      "Industrial panel upgrades",
    ],
  },
  {
    name: "EV Chargers",
    slug: "ev-chargers",
    description: "Professional Level 2 EV charger installation for your home or business.",
    icon: "Zap",
    longDescription:
      "Ready to charge your electric vehicle at home? Salty's Electric installs Level 2 EV charging stations for all makes and models. We assess your panel capacity, install the dedicated circuit, and get your charger up and running quickly and safely.",
    benefits: [
      "Level 2 charger installation",
      "Panel capacity assessment",
      "Dedicated circuit installation",
      "All major charger brands",
      "Commercial EV charging stations",
    ],
  },
  {
    name: "Generators",
    slug: "generators",
    description: "Generator installation and transfer switch wiring for backup power.",
    icon: "Power",
    longDescription:
      "Don't let power outages leave you in the dark. Salty's Electric installs standby generators and transfer switches to keep your home or business powered when the grid goes down. From portable generator hookups to automatic standby systems, we have you covered.",
    benefits: [
      "Automatic standby generators",
      "Manual transfer switches",
      "Portable generator connections",
      "Whole-home backup power",
      "Commercial generator systems",
    ],
  },
  {
    name: "Lighting",
    slug: "lighting",
    description: "Interior and exterior lighting installation, upgrades, and design.",
    icon: "Lightbulb",
    longDescription:
      "Good lighting transforms any space. Salty's Electric handles all types of lighting installations — from recessed cans and pendant fixtures to landscape lighting and commercial LED retrofits. We help you find the right lighting solution for your needs and budget.",
    benefits: [
      "Recessed and can lighting",
      "Pendant and chandelier installation",
      "Under-cabinet lighting",
      "Landscape and exterior lighting",
      "LED retrofits and upgrades",
    ],
  },
  {
    name: "Hot Tubs & Spas",
    slug: "hot-tubs-spas",
    description: "Safe, code-compliant electrical connections for hot tubs and spas.",
    icon: "Droplets",
    longDescription:
      "Hot tub and spa electrical work requires specialized knowledge of water safety codes and requirements. Salty's Electric provides safe, code-compliant electrical connections for all hot tub and spa installations, ensuring your system is properly bonded and grounded.",
    benefits: [
      "240V dedicated circuit installation",
      "GFCI protection",
      "Bonding and grounding",
      "All spa and hot tub brands",
      "Inspection-ready installations",
    ],
  },
  {
    name: "Tenant Improvements",
    slug: "tenant-improvements",
    description: "Electrical upgrades and modifications for commercial tenant improvements.",
    icon: "ClipboardList",
    longDescription:
      "Moving into a new commercial space or refreshing your current one? Salty's Electric handles all the electrical aspects of tenant improvement projects — from lighting and power outlets to full electrical system updates. We work on your timeline to get your space ready on time.",
    benefits: [
      "Office space electrical",
      "Retail electrical buildouts",
      "Restaurant electrical",
      "Lighting design and installation",
      "Data and low-voltage rough-in",
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
