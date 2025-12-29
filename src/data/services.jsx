export const servicesData = [
  {
    id: 'corporate-legal',
    title: "Corporate and Legal",
    shortDescription: "Comprehensive legal and corporate support for your business needs.",
    fullDescription: "We provide expert legal and corporate advisory services to ensure your business operates within the legal framework while optimizing its structure and operations.",
    image: "/img/services/registration.jpg",
    features: [
      "Business Set-Up Service",
      "Company Law and Secretarial",
      "Commercial Contracts And Documentation"
    ],
    benefits: [
      "Streamlined legal processes",
      "Robust corporate governance",
      "Risk mitigation"
    ]
  },
  {
    id: 'intellectual-property-rights',
    title: "Intellectual Property Rights",
    shortDescription: "Protecting your innovation and brand identity.",
    fullDescription: "Our IP services help you safeguard your most valuable assets, from trademarks and copyrights to patents and trade secrets.",
    image: "/img/services/IP.jpg",
    features: [
      "Trademark Services",
      "Copyright",
      "Industrial Design Registration",
      "Trade Secrets",
      "International IP"
    ],
    benefits: [
      "Protected brand value",
      "Enforceable legal rights",
      "Global IP strategy"
    ]
  },
  {
    id: 'tax',
    title: "Tax",
    shortDescription: "Strategic tax planning and compliance services.",
    fullDescription: "We provide end-to-end tax solutions, from regular compliance and filing to strategic planning and representation before tax tribunals.",
    image: "/img/services/compliance.png",
    features: [
      "Direct Tax",
      "Indirect Tax",
      "Tax Compliance",
      "Corporate Tax Planning",
      "Tribunal Appearing"
    ],
    benefits: [
      "Optimized tax liability",
      "Timely compliance",
      "Expert representation"
    ]
  },
  {
    id: 'strategic-business-advisory',
    title: "Strategic Business Advisory",
    shortDescription: "Empowering your business with data-driven insights and growth strategies.",
    fullDescription: "We help businesses navigate complexity through strategic advisory, business analysis, and financial forecasting to drive sustainable growth.",
    image: "/img/services/draftanddocumentation.jpg",
    features: [
      "Business Analysis",
      "Forecasting",
      "Strategic Solutions",
      "Detailed Project Report (DPR)",
      "Project Budgeting"
    ],
    benefits: [
      "Informed decision making",
      "Financial predictability",
      "Goal-oriented strategy"
    ]
  },
  {
    id: 'audit-assurance',
    title: "Audit and Assurance",
    shortDescription: "Ensuring transparency and trust in your financial reporting.",
    fullDescription: "Our comprehensive audit and assurance services provide stakeholders with confidence in your financial statements and internal controls.",
    image: "/img/services/audit and assurance.jpg",
    features: [
      "Statutory Audit",
      "Interim Audit",
      "Internal Audit",
      "Cost Audit",
      "Stock Audit",
      "Account and Bookkeeping Services",
      "Business Valuation",
      "Accounting Support"
    ],
    benefits: [
      "Enhanced financial credibility",
      "Improved internal controls",
      "Regulatory compliance"
    ]
  }
];

export function getServiceById(id) {
  return servicesData.find(service => service.id === id);
}

export function getAllServices() {
  return servicesData;
}