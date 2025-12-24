export const servicesData = [
  {
    id: 'registration',
    title: "Registration",
    shortDescription: "Complete business registration services to establish your legal entity.",
    fullDescription: "We provide comprehensive registration services for all types of business entities, ensuring proper legal setup and compliance from day one.",
    image: "/img/services/registration.jpg",
    features: [
      "Incorporation of Companies, LLPs & other Legal entities in India & Abroad",
      "Corporatization of Partnerships & Sole Proprietary firms",
      "Conversion of existing companies, partnership firms to LLP in cost & tax efficient manner & vis versa",
      "Registration of MSME, Startups and other business entities",
      "Establishment & Registration of Trust, NGOs & Societies",
      "Import Export Code Registration",
      "GST Registration",
      "RERA Registration"
    ],
    benefits: [
      "Legal entity establishment",
      "Proper documentation",
      "Regulatory compliance"
    ]
  },
  {
    id: 'compliance-regulatory',
    title: "Compliance & Regulatory",
    shortDescription: "Comprehensive compliance and regulatory services to keep your business on track.",
    fullDescription: "We ensure your business stays compliant with all applicable laws, regulations, and statutory requirements, minimizing legal risks.",
    image: "/img/services/compliance.png",
    features: [
      "Holding & convening statutory meetings",
      "Statutory records & filing with ROC for Companies & LLPs",
      "FEMA/ RBI return filing",
      "ECB filing",
      "Updating clients with regulatory framework",
      "Procedural compliance required towards merger, demerger, acquisition, amalgamation, takeover, slump sale, etc.",
      "Procedure for compromise & arrangements",
      "Company closure compliances – winding-up, strike off, etc.",
      "Corporate Secretarial Services",
      "Due Diligence Services"
    ],
    benefits: [
      "Reduced legal risks",
      "Timely compliance",
      "Peace of mind"
    ]
  },
  {
    id: 'audit-assurance',
    title: "Audit & Assurance",
    shortDescription: "Independent audit and assurance services to enhance trust and transparency.",
    fullDescription: "We provide comprehensive auditing and assurance services that strengthen stakeholder confidence, ensure regulatory compliance, and give you a clear view of your financial position. We also provide practical, up‑to‑date tax advisory and compliance support so you can focus on running your business. From planning and structuring to filing and representation, our team helps you manage both direct and indirect tax obligations smoothly.",
    image: "/img/services/audit and assurance.jpg",
    features: [
      "Secretarial Audit",
      "Compliance Audit",
      "Process Audit",
      "System Audit",
      "Tax planning & management",
      "Corporate & business taxation",
      "International taxation",
      "Indirect taxation",
      "Transfer Pricing",
      "Tax return filing"
    ],
    benefits: [
      "Enhanced financial credibility",
      "Improved internal controls",
      "Better compliance and governance",
      "Reduced risk of tax disputes",
      "Better visibility over tax outflows",
      "Optimized tax structure"
    ]
  },
  {
    id: 'intellectual-property-rights',
    title: "Intellectual Property Rights",
    shortDescription: "Comprehensive IP protection services for your trademarks, patents, and copyrights.",
    fullDescription: "We help you secure and safeguard your intellectual property through complete support for trademark, copyright, and patent registrations and enforcement.",
    image: "/img/services/IP.jpg",
    features: [
      "Registration of Trademarks and Brands, Copyrights, and Patents in India and abroad",
      "Representation before trademark authorities, handling oppositions",
      "Consultancy and legal representation against infringement, passing off of trademarks and copyrights",
      "Drafting contracts, agreements for lease, assignment and acquisition of trademarks, copyrights"
    ],
    benefits: [
      "Protected brand identity",
      "Secured intellectual assets",
      "Stronger competitive advantage"
    ]
  },
  {
    id: 'drafting-documentation',
    title: "Drafting & Documentation",
    shortDescription: "Legally sound drafting and documentation support for your business needs.",
    fullDescription: "Clear, well‑drafted documents reduce disputes and protect your interests. We help you prepare, review, and refine commercial agreements, policies, and internal documentation.",
    image: "/img/services/draftanddocumentation.jpg",
    features: [
      "Charter Regulatory documents",
      "Loan/Debt raising documents",
      "Non-Disclosure Agreement",
      "Memorandum of Understanding",
      "Joint Venture Agreement",
      "Share Purchase Agreement",
      "Commercial Agreements",
      "Lease/Rent Agreement"
    ],
    benefits: [
      "Lower risk of disputes",
      "Clarity for all parties",
      "Stronger legal posture"
    ]
  }
];

export function getServiceById(id) {
  return servicesData.find(service => service.id === id);
}

export function getAllServices() {
  return servicesData;
}