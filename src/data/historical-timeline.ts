export interface TimelineEvent {
  year: number;
  country: string;
  countryCode: string;
  event: string;
  category: "law" | "politics" | "business" | "digital" | "youth" | "asean";
  impact: string;
  significance: number; // 1-5
}

export const timelineEvents: TimelineEvent[] = [
  // Thailand
  { year: 2014, country: "Thailand", countryCode: "TH", event: "Military coup d'état", category: "politics", impact: "Military government suspends constitution. Youth political participation drops significantly.", significance: 5 },
  { year: 2017, country: "Thailand", countryCode: "TH", event: "New Constitution adopted", category: "law", impact: "Military-appointed Senate retains legislative power. Constitutional Court can dissolve parties.", significance: 4 },
  { year: 2019, country: "Thailand", countryCode: "TH", event: "PDPA enacted", category: "digital", impact: "Thailand's comprehensive data protection law. 2-year transition period before enforcement.", significance: 4 },
  { year: 2020, country: "Thailand", countryCode: "TH", event: "Youth-led pro-democracy protests", category: "youth", impact: "Largest youth political movement in decades. Demands for constitutional reform and monarchy reform.", significance: 5 },
  { year: 2022, country: "Thailand", countryCode: "TH", event: "PDPA fully enforced", category: "digital", impact: "All organizations must comply. First enforcement actions begin.", significance: 4 },
  { year: 2024, country: "Thailand", countryCode: "TH", event: "New government forms", category: "politics", impact: "Pheu Thai-led coalition. Debate over constitutional amendment continues.", significance: 3 },

  // Singapore
  { year: 2015, country: "Singapore", countryCode: "SG", event: "Smart Nation initiative launched", category: "digital", impact: "Government-led digital transformation. Digital identity (SingPass) rollout begins.", significance: 4 },
  { year: 2018, country: "Singapore", countryCode: "SG", event: "PDPA amendments proposed", category: "digital", impact: "Mandatory breach notification introduced. Penalties increased.", significance: 4 },
  { year: 2020, country: "Singapore", countryCode: "SG", event: "PDPA major amendments", category: "digital", impact: "Penalties increased to 10% of turnover. Mandatory breach notification for significant breaches.", significance: 5 },
  { year: 2021, country: "Singapore", countryCode: "SG", event: "AI Governance Framework released", category: "digital", impact: "Model AI Governance Framework for industry. Advisory guidelines on AI use.", significance: 4 },
  { year: 2023, country: "Singapore", countryCode: "SG", event: "Generative AI governance", category: "digital", impact: "Advisory on generative AI use. Focus on responsible AI deployment.", significance: 3 },
  { year: 2024, country: "Singapore", countryCode: "SG", event: "Platform Workers Protection Act", category: "youth", impact: "New protections for gig workers including CPF contributions and injury compensation.", significance: 4 },

  // Indonesia
  { year: 2016, country: "Indonesia", countryCode: "ID", event: "CYBER Law enacted", category: "digital", impact: "Electronic Information and Transactions Law amended. Criminalizes online defamation.", significance: 3 },
  { year: 2020, country: "Indonesia", countryCode: "ID", event: "Omnibus Law on Job Creation", category: "law", impact: "Sweeping reform of labour, business, and investment laws. Controversial labour provisions.", significance: 5 },
  { year: 2022, country: "Indonesia", countryCode: "ID", event: "Personal Data Protection Law enacted", category: "digital", impact: "Comprehensive data protection framework. 2-year transition period.", significance: 4 },
  { year: 2022, country: "Indonesia", countryCode: "ID", event: "Constitutional Court ruling on Omnibus Law", category: "law", impact: "Court upholds Omnibus Law but requires amendments within 2 years.", significance: 4 },
  { year: 2024, country: "Indonesia", countryCode: "ID", event: "New president inaugurated", category: "politics", impact: "Prabowo Subianto takes office. Digital economy priorities continue.", significance: 4 },
  { year: 2024, country: "Indonesia", countryCode: "ID", event: "UU PDP enforcement begins", category: "digital", impact: "Transition period ends. Full enforcement of data protection law.", significance: 5 },

  // Philippines
  { year: 2016, country: "Philippines", countryCode: "PH", event: "K-12 education reform implemented", category: "youth", impact: "Senior high school program adds 2 years. Affects youth employment timing.", significance: 4 },
  { year: 2018, country: "Philippines", countryCode: "PH", event: "Data Privacy Act enforcement intensifies", category: "digital", impact: "NPC issues first major fines. Organizations increase compliance efforts.", significance: 3 },
  { year: 2021, country: "Philippines", countryCode: "PH", event: "Sogod Bayo Bill vetoed", category: "youth", impact: "Congress passes bill creating new autonomous region. Presidential veto.", significance: 3 },
  { year: 2022, country: "Philippines", countryCode: "PH", event: "New president inaugurated", category: "politics", impact: "Ferdinand Marcos Jr. takes office. Continuity in digital economy policy.", significance: 4 },
  { year: 2024, country: "Philippines", countryCode: "PH", event: "PhilSys national ID rollout continues", category: "digital", impact: "Digital identity system reaches 50M+ registered citizens.", significance: 3 },

  // Vietnam
  { year: 2018, country: "Vietnam", countryCode: "VN", event: "Cybersecurity Law enacted", category: "digital", impact: "Data localization requirements. Content regulation. Concerns about internet freedom.", significance: 4 },
  { year: 2019, country: "Vietnam", countryCode: "VN", event: "Labor Code 2019 enacted", category: "law", impact: "Modernized employment framework. New provisions for contract and platform workers.", significance: 4 },
  { year: 2020, country: "Vietnam", countryCode: "VN", event: "CPTPP takes effect", category: "asean", impact: "Comprehensive trade agreement with IP and labor provisions.", significance: 4 },
  { year: 2023, country: "Vietnam", countryCode: "VN", event: "Personal Data Protection Decree", category: "digital", impact: "First comprehensive data protection framework. Effective July 2023.", significance: 5 },
  { year: 2024, country: "Vietnam", countryCode: "VN", event: "Digital transformation acceleration", category: "digital", impact: "Government pushes digital economy targets. AI strategy announced.", significance: 3 },

  // Malaysia
  { year: 2016, country: "Malaysia", countryCode: "MY", event: "Companies Act 2016 enacted", category: "law", impact: "Modernized company law. One-person companies permitted.", significance: 4 },
  { year: 2019, country: "Malaysia", countryCode: "MY", event: "Digital economy initiatives", category: "digital", impact: "Malaysia Digital Economy Corporation (MDEC) expands programmes.", significance: 3 },
  { year: 2022, country: "Malaysia", countryCode: "MY", event: "Employment Act amendments", category: "law", impact: "Extended protections to more workers. Flexible work arrangements formalized.", significance: 4 },
  { year: 2023, country: "Malaysia", countryCode: "MY", event: "PDPA modernization announced", category: "digital", impact: "Government announces plans to update Personal Data Protection Act.", significance: 4 },
  { year: 2024, country: "Malaysia", countryCode: "MY", event: "Minimum wage increase", category: "law", impact: "National minimum wage increased to MYR 1,500/month.", significance: 3 },

  // Cambodia
  { year: 2019, country: "Cambodia", countryCode: "KH", event: "E-Commerce Law enacted", category: "digital", impact: "First legal framework for electronic commerce and digital transactions.", significance: 4 },
  { year: 2021, country: "Cambodia", countryCode: "KH", event: "National Youth Policy updated", category: "youth", impact: "Updated framework for youth development and participation.", significance: 3 },

  // Vietnam
  { year: 2019, country: "Vietnam", countryCode: "VN", event: "Cybersecurity Law implementation", category: "digital", impact: "Data localization requirements enforced. Internet censorship concerns.", significance: 4 },

  // Laos
  { year: 2017, country: "Laos", countryCode: "LA", event: "Electronic Data Protection Law", category: "digital", impact: "First data protection framework. Basic provisions for data processing.", significance: 3 },

  // Myanmar
  { year: 2021, country: "Myanmar", countryCode: "MM", event: "Military coup", category: "politics", impact: "Democracy suspended. Internet shutdowns. Youth political participation collapses.", significance: 5 },

  // Brunei
  { year: 2020, country: "Brunei", countryCode: "BN", event: "Digital Economy Strategy 2020-2025", category: "digital", impact: "National strategy for digital transformation. E-government initiatives.", significance: 3 },
];

export function getTimelineByCountry(countryCode: string): TimelineEvent[] {
  return timelineEvents
    .filter((e) => e.countryCode === countryCode)
    .sort((a, b) => a.year - b.year);
}

export function getTimelineByCategory(category: string): TimelineEvent[] {
  return timelineEvents
    .filter((e) => e.category === category)
    .sort((a, b) => a.year - b.year);
}
