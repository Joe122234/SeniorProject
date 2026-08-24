export interface Country {
  id: string;
  name: string;
  code: string;
  flag: string;
  capital: string;
  population: string;
  youthPopulation: string;
  politics: {
    system: string;
    description: string;
    aseanRole: string;
    youthParticipation: number;
  };
  law: {
    overview: string;
    keyFrameworks: string[];
    corporateLaw: string;
    employmentLaw: string;
    digitalLaw: string;
    dataProtection: string;
  };
  business: {
    environment: string;
    easeOfDoingBusiness: number;
    startupEcosystem: string;
    youthEntrepreneurship: string;
  };
  youth: {
    concerns: string[];
    policies: string[];
    economicOpportunity: number;
    education: string;
    digitalParticipation: number;
  };
  digital: {
    regulation: string;
    dataProtection: string;
    digitalIdentity: string;
  };
  asean: {
    role: string;
    keyRelationships: string[];
    contributions: string[];
  };
  coordinates: [number, number];
}
