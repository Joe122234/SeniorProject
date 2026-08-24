import { GraphNode, GraphEdge } from "@/types/relationship";

export const graphNodes: GraphNode[] = [
  // Top level
  { id: "asean", label: "ASEAN", type: "asean", description: "Association of Southeast Asian Nations" },

  // Regional frameworks
  { id: "aec", label: "ASEAN Economic Community", type: "policy", description: "Regional economic integration framework" },
  { id: "ahrd", label: "ASEAN Human Rights Declaration", type: "policy", description: "Regional human rights framework" },
  { id: "adgpi", label: "ASEAN Digital Data Governance Framework", type: "policy", description: "Digital economy governance" },

  // Institutions
  { id: "asean-sec", label: "ASEAN Secretariat", type: "institution", description: "Jakarta-based administrative body" },
  { id: "amsg", label: "ASEAN Ministers Meeting", type: "institution", description: "Ministerial-level decision making" },
  { id: "som", label: "Senior Officials Meeting", type: "institution", description: "Senior officials coordination" },

  // Law domains
  { id: "corporate-law", label: "Corporate Law", type: "law", description: "Business formation and governance" },
  { id: "employment-law", label: "Employment Law", type: "law", description: "Worker protections and conditions" },
  { id: "digital-law", label: "Digital Law", type: "law", description: "Technology and data regulation" },
  { id: "privacy-law", label: "Data Protection", type: "law", description: "Personal data privacy frameworks" },

  // Country-level politics
  { id: "th-gov", label: "Thailand Government", type: "politics", countryCode: "TH", description: "Constitutional monarchy" },
  { id: "sg-gov", label: "Singapore Government", type: "politics", countryCode: "SG", description: "Parliamentary republic" },
  { id: "id-gov", label: "Indonesia Government", type: "politics", countryCode: "ID", description: "Presidential republic" },

  // Businesses
  { id: "startups", label: "Startups & SMEs", type: "business", description: "Small and medium enterprises" },
  { id: "multinationals", label: "Multinational Corporations", type: "business", description: "Large international companies" },
  { id: "tech-companies", label: "Technology Companies", type: "business", description: "Digital platform operators" },

  // Youth
  { id: "youth-workers", label: "Young Workers", type: "youth", description: "Ages 15-24 in employment" },
  { id: "youth-entrepreneurs", label: "Young Entrepreneurs", type: "youth", description: "Ages 18-30 starting businesses" },
  { id: "youth-students", label: "Students", type: "youth", description: "University and vocational students" },
  { id: "youth-digital", label: "Digital Citizens", type: "youth", description: "Young people online" },

  // Evidence
  { id: "survey-1", label: "ASEAN Youth Survey 2024", type: "evidence", description: "DEMO: Survey of 2,000 youth across 6 countries" },
  { id: "research-1", label: "Youth Employment Study", type: "evidence", description: "DEMO: Research on youth employment barriers" },
];

export const graphEdges: GraphEdge[] = [
  // ASEAN → policies
  { id: "e1", source: "asean", target: "aec", label: "establishes", type: "IMPLEMENTS" },
  { id: "e2", source: "asean", target: "ahrd", label: "adopts", type: "IMPLEMENTS" },
  { id: "e3", source: "asean", target: "adgpi", label: "develops", type: "IMPLEMENTS" },

  // ASEAN → institutions
  { id: "e4", source: "asean", target: "asean-sec", label: "administered by", type: "PART_OF" },
  { id: "e5", source: "asean-sec", target: "amsg", label: "supports", type: "SUPPORTS" },
  { id: "e6", source: "amsg", target: "som", label: "oversees", type: "PART_OF" },

  // Policies → laws
  { id: "e7", source: "aec", target: "corporate-law", label: "shapes", type: "AFFECTS" },
  { id: "e8", source: "aec", target: "employment-law", label: "influences", type: "AFFECTS" },
  { id: "e9", source: "adgpi", target: "digital-law", label: "guides", type: "REGULATES" },
  { id: "e10", source: "adgpi", target: "privacy-law", label: "establishes", type: "REGULATES" },

  // Laws → countries
  { id: "e11", source: "corporate-law", target: "th-gov", label: "implemented by", type: "APPLIES_TO" },
  { id: "e12", source: "corporate-law", target: "sg-gov", label: "implemented by", type: "APPLIES_TO" },
  { id: "e13", source: "corporate-law", target: "id-gov", label: "implemented by", type: "APPLIES_TO" },

  // Countries → businesses
  { id: "e14", source: "th-gov", target: "startups", label: "regulates", type: "REGULATES" },
  { id: "e15", source: "sg-gov", target: "tech-companies", label: "hosts", type: "RELATED_TO" },
  { id: "e16", source: "id-gov", target: "multinationals", label: "attracts", type: "RELATED_TO" },

  // Businesses → youth
  { id: "e17", source: "startups", target: "youth-entrepreneurs", label: "employs", type: "AFFECTS" },
  { id: "e18", source: "tech-companies", target: "youth-digital", label: "serves", type: "AFFECTS" },
  { id: "e19", source: "multinationals", target: "youth-workers", label: "employs", type: "AFFECTS" },

  // Laws → youth
  { id: "e20", source: "employment-law", target: "youth-workers", label: "protects", type: "AFFECTS" },
  { id: "e21", source: "privacy-law", target: "youth-digital", label: "protects", type: "AFFECTS" },
  { id: "e22", source: "corporate-law", target: "youth-entrepreneurs", label: "enables", type: "SUPPORTS" },

  // Evidence connections
  { id: "e23", source: "survey-1", target: "youth-workers", label: "studies", type: "RELATED_TO" },
  { id: "e24", source: "research-1", target: "employment-law", label: "analyzes", type: "RELATED_TO" },
  { id: "e25", source: "survey-1", target: "youth-entrepreneurs", label: "includes", type: "RELATED_TO" },

  // Youth → education
  { id: "e26", source: "youth-students", target: "youth-workers", label: "becomes", type: "RELATED_TO" },
  { id: "e27", source: "youth-students", target: "youth-entrepreneurs", label: "may become", type: "RELATED_TO" },
];

export function getNodeById(id: string): GraphNode | undefined {
  return graphNodes.find((n) => n.id === id);
}

export function getEdgesForNode(nodeId: string): GraphEdge[] {
  return graphEdges.filter((e) => e.source === nodeId || e.target === nodeId);
}
