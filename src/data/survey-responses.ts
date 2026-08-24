export interface SurveyResponse {
  id: string;
  country: string;
  countryCode: string;
  topic: string;
  concern: string;
  level: number; // 1-10
  ageGroup: string;
}

export const surveyResponses: SurveyResponse[] = [
  // Thailand
  { id: "s1", country: "Thailand", countryCode: "TH", topic: "Employment", concern: "Finding quality jobs", level: 7, ageGroup: "18-24" },
  { id: "s2", country: "Thailand", countryCode: "TH", topic: "Education", concern: "Education-job mismatch", level: 8, ageGroup: "18-24" },
  { id: "s3", country: "Thailand", countryCode: "TH", topic: "Digital Privacy", concern: "Data misuse by companies", level: 6, ageGroup: "18-24" },
  { id: "s4", country: "Thailand", countryCode: "TH", topic: "Cost of Living", concern: "Rising costs in Bangkok", level: 8, ageGroup: "18-24" },
  { id: "s5", country: "Thailand", countryCode: "TH", topic: "Political Participation", concern: "Limited youth voice in policy", level: 7, ageGroup: "18-24" },
  { id: "s6", country: "Thailand", countryCode: "TH", topic: "Entrepreneurship", concern: "Access to startup funding", level: 6, ageGroup: "18-24" },

  // Singapore
  { id: "s7", country: "Singapore", countryCode: "SG", topic: "Employment", concern: "Competition for jobs", level: 5, ageGroup: "18-24" },
  { id: "s8", country: "Singapore", countryCode: "SG", topic: "Education", concern: "Academic pressure", level: 9, ageGroup: "18-24" },
  { id: "s9", country: "Singapore", countryCode: "SG", topic: "Cost of Living", concern: "Housing affordability", level: 9, ageGroup: "18-24" },
  { id: "s10", country: "Singapore", countryCode: "SG", topic: "Digital Privacy", concern: "Government surveillance", level: 4, ageGroup: "18-24" },
  { id: "s11", country: "Singapore", countryCode: "SG", topic: "Mental Health", concern: "Work-life balance stress", level: 8, ageGroup: "18-24" },
  { id: "s12", country: "Singapore", countryCode: "SG", topic: "Entrepreneurship", concern: "High cost of starting a business", level: 7, ageGroup: "18-24" },

  // Indonesia
  { id: "s13", country: "Indonesia", countryCode: "ID", topic: "Employment", concern: "Youth unemployment", level: 9, ageGroup: "18-24" },
  { id: "s14", country: "Indonesia", countryCode: "ID", topic: "Education", concern: "Quality of education", level: 7, ageGroup: "18-24" },
  { id: "s15", country: "Indonesia", countryCode: "ID", topic: "Digital Privacy", concern: "Data protection awareness", level: 5, ageGroup: "18-24" },
  { id: "s16", country: "Indonesia", countryCode: "ID", topic: "Cost of Living", concern: "Economic inequality", level: 8, ageGroup: "18-24" },
  { id: "s17", country: "Indonesia", countryCode: "ID", topic: "Political Participation", concern: "Corruption in governance", level: 8, ageGroup: "18-24" },
  { id: "s18", country: "Indonesia", countryCode: "ID", topic: "Entrepreneurship", concern: "Access to capital", level: 8, ageGroup: "18-24" },

  // Philippines
  { id: "s19", country: "Philippines", countryCode: "PH", topic: "Employment", concern: "Overseas migration pressure", level: 8, ageGroup: "18-24" },
  { id: "s20", country: "Philippines", countryCode: "PH", topic: "Education", concern: "Education quality", level: 7, ageGroup: "18-24" },
  { id: "s21", country: "Philippines", countryCode: "PH", topic: "Digital Privacy", concern: "Social media data misuse", level: 7, ageGroup: "18-24" },
  { id: "s22", country: "Philippines", countryCode: "PH", topic: "Cost of Living", concern: "Poverty and inequality", level: 9, ageGroup: "18-24" },
  { id: "s23", country: "Philippines", countryCode: "PH", topic: "Political Participation", concern: "Political dynasty influence", level: 8, ageGroup: "18-24" },
  { id: "s24", country: "Philippines", countryCode: "PH", topic: "Entrepreneurship", concern: "Regulatory complexity", level: 7, ageGroup: "18-24" },

  // Vietnam
  { id: "s25", country: "Vietnam", countryCode: "VN", topic: "Employment", concern: "Skills mismatch", level: 7, ageGroup: "18-24" },
  { id: "s26", country: "Vietnam", countryCode: "VN", topic: "Education", concern: "Access to quality education", level: 6, ageGroup: "18-24" },
  { id: "s27", country: "Vietnam", countryCode: "VN", topic: "Digital Privacy", concern: "Internet censorship", level: 7, ageGroup: "18-24" },
  { id: "s28", country: "Vietnam", countryCode: "VN", topic: "Cost of Living", concern: "Urban housing costs", level: 7, ageGroup: "18-24" },
  { id: "s29", country: "Vietnam", countryCode: "VN", topic: "Political Participation", concern: "Limited political pluralism", level: 6, ageGroup: "18-24" },
  { id: "s30", country: "Vietnam", countryCode: "VN", topic: "Entrepreneurship", concern: "Foreign investment barriers", level: 6, ageGroup: "18-24" },

  // Malaysia
  { id: "s31", country: "Malaysia", countryCode: "MY", topic: "Employment", concern: "Graduate unemployment", level: 7, ageGroup: "18-24" },
  { id: "s32", country: "Malaysia", countryCode: "MY", topic: "Education", concern: "Education quality", level: 6, ageGroup: "18-24" },
  { id: "s33", country: "Malaysia", countryCode: "MY", topic: "Digital Privacy", concern: "Data protection gaps", level: 6, ageGroup: "18-24" },
  { id: "s34", country: "Malaysia", countryCode: "MY", topic: "Cost of Living", concern: "Rising living costs", level: 7, ageGroup: "18-24" },
  { id: "s35", country: "Malaysia", countryCode: "MY", topic: "Political Participation", concern: "Youth disengagement", level: 6, ageGroup: "18-24" },
  { id: "s36", country: "Malaysia", countryCode: "MY", topic: "Entrepreneurship", concern: "Access to funding", level: 7, ageGroup: "18-24" },

  // Cambodia
  { id: "s37", country: "Cambodia", countryCode: "KH", topic: "Employment", concern: "Job opportunities", level: 8, ageGroup: "18-24" },
  { id: "s38", country: "Cambodia", countryCode: "KH", topic: "Education", concern: "Education access", level: 8, ageGroup: "18-24" },
  { id: "s39", country: "Cambodia", countryCode: "KH", topic: "Digital Privacy", concern: "Limited digital infrastructure", level: 5, ageGroup: "18-24" },

  // Laos
  { id: "s40", country: "Laos", countryCode: "LA", topic: "Employment", concern: "Migration to Thailand", level: 8, ageGroup: "18-24" },
  { id: "s41", country: "Laos", countryCode: "LA", topic: "Education", concern: "Education quality", level: 7, ageGroup: "18-24" },

  // Myanmar
  { id: "s42", country: "Myanmar", countryCode: "MM", topic: "Employment", concern: "Economic survival", level: 10, ageGroup: "18-24" },
  { id: "s43", country: "Myanmar", countryCode: "MM", topic: "Education", concern: "Education disruption", level: 10, ageGroup: "18-24" },
  { id: "s44", country: "Myanmar", countryCode: "MM", topic: "Political Participation", concern: "Political freedom", level: 10, ageGroup: "18-24" },

  // Brunei
  { id: "s45", country: "Brunei", countryCode: "BN", topic: "Employment", concern: "Private sector jobs", level: 5, ageGroup: "18-24" },
  { id: "s46", country: "Brunei", countryCode: "BN", topic: "Education", concern: "Education quality", level: 3, ageGroup: "18-24" },
  { id: "s47", country: "Brunei", countryCode: "BN", topic: "Cost of Living", concern: "Cost of living", level: 4, ageGroup: "18-24" },
];

export const surveyTopics = [
  "Employment",
  "Education",
  "Digital Privacy",
  "Cost of Living",
  "Political Participation",
  "Entrepreneurship",
  "Mental Health",
];

export function getResponsesByCountry(countryCode: string): SurveyResponse[] {
  return surveyResponses.filter((r) => r.countryCode === countryCode);
}

export function getResponsesByTopic(topic: string): SurveyResponse[] {
  return surveyResponses.filter((r) => r.topic === topic);
}

export function getAverageByCountry(countryCode: string): number {
  const responses = getResponsesByCountry(countryCode);
  if (responses.length === 0) return 0;
  return Math.round(responses.reduce((a, b) => a + b.level, 0) / responses.length);
}
