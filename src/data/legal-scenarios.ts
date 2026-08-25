export interface LegalScenario {
  id: string;
  title: string;
  description: string;
  irac: Record<string, IracAnalysis>;
}

export interface IracAnalysis {
  issue: string;
  rule: string;
  application: string;
  conclusion: string;
  citation: string;
  penalty?: string;
}

export const legalScenarios: LegalScenario[] = [
  {
    id: "start-company",
    title: "Starting a Tech Company",
    description: "A 19-year-old wants to form an LLC to build a mobile app.",
    irac: {
      TH: {
        issue: "Can a 19-year-old foreigner own and operate a technology company in Thailand?",
        rule: "Foreign Business Act B.E. 2542 (1999), Section 4(1): A company is 'foreign' if more than 49% of shares are held by non-Thai nationals. Section 6: Foreign businesses must obtain a Foreign Business Certificate or BOI promotion.",
        application: "An LLC with a foreign founder (60% ownership) exceeds the 49% threshold. The founder must either: (a) apply for BOI promotion under the Investment Promotion Act, which grants exemptions for target industries including software; or (b) structure the company with a Thai nominee shareholder, which is technically legal but raises corporate governance concerns.",
        conclusion: "Possible with BOI promotion for technology sector. Timeline: 1-2 months. Without BOI, the founder must restructure ownership to comply with the 49% foreign cap.",
        citation: "Foreign Business Act B.E. 2542, §§ 4, 6, 18; Investment Promotion Act B.E. 2520, §§ 20-25",
        penalty: "Section 36: Fine of THB 100,000-1,000,000 and/or imprisonment up to 3 years. Court may order dissolution of the company.",
      },
      SG: {
        issue: "Can a 19-year-old foreigner own and operate a technology company in Singapore?",
        rule: "Companies Act (Cap. 50), Section 18: One-person company permitted. No foreign ownership restrictions for technology companies. Singapore does not impose nationality requirements on company directors (Section 145), though at least one director must be ordinarily resident in Singapore.",
        application: "A 19-year-old can incorporate a one-person private limited company in 1 day via ACRA's BizFile+ portal. The founder needs a local resident director (can be appointed through a nominee service). No minimum capital requirement for private companies.",
        conclusion: "Fully permitted. Same-day incorporation. Cost: approximately SGD 300 for registration plus nominee director fees if needed.",
        citation: "Companies Act (Cap. 50), §§ 18, 145; Business Registration Act (Cap. 50)",
      },
      ID: {
        issue: "Can a 19-year-old foreigner own and operate a technology company in Indonesia?",
        rule: "Law No. 25/2007 on Investment (as amended by the Omnibus Law on Job Creation, Law No. 11/2020): Foreign investment is permitted in most sectors subject to the Positive Investment List. Presidential Regulation No. 10/2021 lists sectors open to foreign investment.",
        application: "Technology companies are generally open to 100% foreign ownership under the Positive Investment List. However, the founder must establish a PT PMA (Penanaman Modal Asing - foreign investment company) with minimum capital of IDR 10 billion (approximately USD 650,000). A 19-year-old may face practical barriers in meeting capital requirements.",
        conclusion: "Legally permitted but practically difficult due to high minimum capital requirement. The Omnibus Law simplified registration but did not reduce capital thresholds for foreign-owned companies.",
        citation: "Law No. 25/2007, §§ 5, 9; Presidential Regulation No. 10/2021; Omnibus Law No. 11/2020",
        penalty: "Administrative sanctions, fines up to IDR 2 billion, and potential revocation of investment approval.",
      },
      PH: {
        issue: "Can a 19-year-old foreigner own and operate a technology company in the Philippines?",
        rule: "Corporation Code of the Philippines (Batas Pambansa Blg. 68), as amended by the Revised Corporation Code (RA 11232, 2019): Foreign ownership up to 100% is permitted in most sectors. The Foreign Investments Act (RA 7042, as amended by RA 11647) restricts foreign ownership only in specific nationalized sectors.",
        application: "Technology is not a nationalized industry. A 19-year-old can form a domestic corporation with foreign directors. The company must register with the SEC, BIR, and local government. Minimum paid-up capital for foreign-owned enterprises is USD 200,000 (reduced from USD 200,000 for domestic corporations).",
        conclusion: "Permitted with relatively straightforward registration. Timeline: 2-4 weeks. Capital requirements may pose barriers for young entrepreneurs.",
        citation: "RA 11232 (Revised Corporation Code), §§ 12-14; RA 11647 (FIA Amendments); SEC Memorandum Circular",
      },
      VN: {
        issue: "Can a 19-year-old foreigner own and operate a technology company in Vietnam?",
        rule: "Law on Enterprises No. 59/2020/QH14: Foreign investors may establish LLCs (TNHH) or JSCs (Cổ phần) in Vietnam. Investment Law No. 61/2020/QH14 requires an Investment Registration Certificate for foreign-invested enterprises.",
        application: "Technology companies can have 100% foreign ownership in most cases. However, the founder must obtain both an Investment Registration Certificate from the provincial Department of Planning and Investment and an Enterprise Registration Certificate. Total minimum capital is not prescribed by law but must be 'reasonable' for the business plan.",
        conclusion: "Permitted but requires dual registration process. Timeline: 1-2 months. The Communist Party's role in enterprise governance (Enterprise Law Article 10) means political considerations may affect approval.",
        citation: "Enterprise Law No. 59/2020, §§ 11, 17; Investment Law No. 61/2020, §§ 22-25",
      },
      MY: {
        issue: "Can a 19-year-old foreigner own and operate a technology company in Malaysia?",
        rule: "Companies Act 2016, Section 19: A company may be formed with one or more members. The Companies Commission of Malaysia (SSM) handles registration. The Malaysia Digital Economy Corporation (MDEC) offers incentives for tech companies under the Malaysia Digital Corridor initiative.",
        application: "Foreign ownership up to 100% is permitted for technology companies. Registration via SSM takes 1-2 days. The founder may apply for MDEC status for tax incentives. No minimum capital requirement for most sectors.",
        conclusion: "Permitted with fast registration. MDEC incentives include tax holidays and grants for eligible technology companies.",
        citation: "Companies Act 2016, §§ 19, 22; MDEC Act 1998",
      },
    },
  },
  {
    id: "hire-employee",
    title: "Hiring Your First Employee",
    description: "The company needs to hire a full-time developer.",
    irac: {
      TH: {
        issue: "What employment obligations arise from hiring a full-time employee in Thailand?",
        rule: "Labour Protection Act B.E. 2541 (1998), §§ 33-39: Employers must register employees with the Social Security Office within 30 days. Social Security Act B.E. 2533 requires contributions of 5% of wages (capped at THB 750/month) from both employer and employee.",
        application: "Upon hiring, the employer must: (1) register the employee with the Social Security Office within 30 days; (2) contribute 5% of wages to social security; (3) pay at least the provincial minimum wage (THB 328-354/day in Bangkok); (4) provide overtime pay at 1.5x for weekdays, 3x for holidays; (5) provide at least 6 working days of annual leave.",
        conclusion: "Employment law compliance adds approximately 15-20% to labor costs. Non-compliance risks fines and criminal penalties.",
        citation: "Labour Protection Act B.E. 2541, §§ 33-39, 54-56; Social Security Act B.E. 2533, §§ 33-35",
        penalty: "Labour Protection Act §144: Fine of THB 50,000-200,000. Social Security Act §93: Fine of THB 20,000-50,000 and/or imprisonment up to 6 months.",
      },
      SG: {
        issue: "What employment obligations arise from hiring a full-time employee in Singapore?",
        rule: "Employment Act (Cap. 91), Part II: Covers all employees earning up to SGD 6,000/month. Central Provident Fund Act (Cap. 36): Mandatory employer contributions of 17% of wages for employees aged 55 and below.",
        application: "The employer must: (1) register for CPF within 1 month of hiring; (2) contribute 17% of wages to CPF; (3) provide at least 7 days of annual leave; (4) provide 14 days of sick leave (outpatient) + 60 days (hospitalization); (5) comply with the Progressive Wage Model for applicable sectors.",
        conclusion: "CPF contributions add 17% to labor costs. Singapore's employment framework is well-structured and efficiently enforced.",
        citation: "Employment Act (Cap. 91), §§ 17, 36; CPF Act (Cap. 36), §§ 19, 22",
        penalty: "Employment Act §87: Fine up to SGD 5,000 and/or imprisonment up to 6 months. CPF Act §40: Interest charged on unpaid contributions plus penalties.",
      },
      ID: {
        issue: "What employment obligations arise from hiring a full-time employee in Indonesia?",
        rule: "Omnibus Law on Job Creation (Law No. 11/2020), Article 81: Amended the Manpower Law (Law No. 13/2003). Government Regulation No. 35/2021 provides detailed provisions on fixed-term employment, outsourcing, working time, and severance.",
        application: "The employer must: (1) register employees with BPJS Ketenagakerjaan (social security); (2) contribute to health (BPJS Kesehatan) and employment insurance; (3) pay minimum wage set by provincial governor; (4) provide severance of 1-9 months' wages depending on tenure and reason for termination.",
        conclusion: "Indonesia's employment framework was significantly reformed by the Omnibus Law. Severance obligations are the highest in ASEAN.",
        citation: "Omnibus Law No. 11/2020, Art. 81; Manpower Law No. 13/2003, §§ 151-155; GR No. 35/2021",
        penalty: "Manpower Law §187: Criminal penalties up to 4 years imprisonment and/or fine up to IDR 400 million.",
      },
      PH: {
        issue: "What employment obligations arise from hiring a full-time employee in the Philippines?",
        rule: "Labor Code of the Philippines (PD 442, as amended), Book III: Comprehensive employment standards. Social Security Act of 1997 (RA 8283): Mandatory SSS, PhilHealth, and Pag-IBIG contributions.",
        application: "The employer must: (1) register with SSS, PhilHealth, and Pag-IBIG; (2) contribute to all three systems; (3) pay 13th month pay (mandatory); (4) provide Service Incentive Leave of 5 days/year; (5) comply with minimum wage orders per region.",
        conclusion: "The Philippines has the most comprehensive worker protections in ASEAN. Mandatory 13th month pay and triple-layer social security system significantly increase labor costs.",
        citation: "Labor Code, §§ 82-89; RA 8283 (SSS); RA 7875 (PhilHealth); RA 9679 (Pag-IBIG)",
        penalty: "Labor Code Art. 288: Imprisonment of 1 month to 1 year and/or fine of PHP 1,000-10,000.",
      },
      VN: {
        issue: "What employment obligations arise from hiring a full-time employee in Vietnam?",
        rule: "Labor Code No. 45/2019/QH14, effective January 1, 2021: Comprehensive employment framework. Social Insurance Law No. 58/2017/QH14: Mandatory social insurance contributions.",
        application: "The employer must: (1) register for social insurance, health insurance, and unemployment insurance; (2) contribute approximately 21.5% of wages (employer share); (3) pay at least the regional minimum wage; (4) provide 12 days annual leave; (5) comply with working hour limits (8 hours/day, 48 hours/week).",
        conclusion: "Vietnam's 2019 Labor Code modernized employment standards. Social insurance contributions add significant cost but provide comprehensive coverage.",
        citation: "Labor Code No. 45/2019, §§ 55-68; Social Insurance Law No. 58/2017, §§ 86-89",
        penalty: "Labor Code Article 178: Fines from VND 1-5 million for individuals, VND 5-20 million for organizations.",
      },
      MY: {
        issue: "What employment obligations arise from hiring a full-time employee in Malaysia?",
        rule: "Employment Act 1955 (as amended 2022): Covers employees earning up to MYR 4,000/month. Employees Provident Fund Act 1991: Mandatory EPF contributions. SOCSO Act 1969: Employment injury and invalidity insurance.",
        application: "The employer must: (1) register for EPF and contribute 13% (employer) + 11% (employee); (2) register for SOCSO; (3) pay minimum wage (MYR 1,500/month); (4) provide 14 days annual leave; (5) comply with working hour limits (45 hours/week for West Malaysia).",
        conclusion: "EPF contributions add 13% to labor costs. The 2022 amendments extended protections to more workers including domestic workers.",
        citation: "Employment Act 1955, §§ 60A-60D; EPF Act 1991, §§ 43-44; SOCSO Act 1969, §§ 13-15",
        penalty: "Employment Act §117: Fine up to MYR 10,000. EPF Act §45: Interest charged on unpaid contributions.",
      },
    },
  },
  {
    id: "collect-data",
    title: "Collecting User Data",
    description: "The app collects user analytics and email addresses.",
    irac: {
      TH: {
        issue: "What data protection obligations arise from collecting user analytics and email addresses in Thailand?",
        rule: "Personal Data Protection Act B.E. 2562 (2019), fully enforced from June 1, 2022. Sections 21-24: Consent required for collection, use, and disclosure of personal data. Section 37: Data breach notification required within 72 hours.",
        application: "The company must: (1) obtain explicit consent before collecting analytics or email addresses; (2) provide a clear privacy policy; (3) implement data security measures; (4) appoint a Data Protection Officer if processing at scale; (5) notify the Personal Data Protection Committee within 72 hours of a breach.",
        conclusion: "PDPA compliance requires organizational changes but is achievable. The 72-hour breach notification is among the strictest in ASEAN.",
        citation: "PDPA B.E. 2562, §§ 21-24, 37, 38, 41",
        penalty: "Section 90: Administrative fines up to THB 5 million. Section 91: Criminal penalties up to 1 year imprisonment and/or fine up to THB 1 million. Private right of action for actual damages plus punitive damages up to 2x.",
      },
      SG: {
        issue: "What data protection obligations arise from collecting user analytics and email addresses in Singapore?",
        rule: "Personal Data Protection Act 2012 (No. 26 of 2012), as amended 2020: Section 13: Consent obligation. Section 24: Protection obligation. Section 26: Data breach notification mandatory for significant breaches.",
        application: "The company must: (1) obtain consent for collection; (2) notify purpose of collection; (3) implement reasonable security arrangements; (4) notify PDPC within 3 calendar days of significant breaches (affecting 500+ individuals or involving sensitive data).",
        conclusion: "Singapore's PDPA is mature and well-enforced. The 3-day breach notification is the shortest in ASEAN. Fines can reach 10% of annual turnover.",
        citation: "PDPA 2012, §§ 13, 20, 24, 26A-26E",
        penalty: "Section 48J: Fine up to SGD 1 million or 10% of annual turnover (whichever higher). Criminal penalties for unauthorized disclosure.",
      },
      ID: {
        issue: "What data protection obligations arise from collecting user analytics and email addresses in Indonesia?",
        rule: "Personal Data Protection Law (UU No. 27/2022), effective October 2024 after 2-year transition. Article 21: Lawful basis for processing. Article 67: Data breach notification within 72 hours.",
        application: "The company must: (1) obtain consent or establish legitimate interest; (2) implement data protection impact assessment for high-risk processing; (3) notify data subjects and authority within 72 hours of breach; (4) appoint a Data Protection Officer for large-scale processing.",
        conclusion: "UU PDP is comprehensive but still in early enforcement phase. The 2-year transition period ends October 2024.",
        citation: "UU No. 27/2022, §§ 21, 34, 67",
        penalty: "Article 67: Fines up to 2% of annual revenue. Criminal penalties up to 5 years imprisonment for unauthorized data processing.",
      },
      PH: {
        issue: "What data protection obligations arise from collecting user analytics and email addresses in the Philippines?",
        rule: "Data Privacy Act of 2012 (RA 10173), Section 12: Processing must have a lawful basis. Section 20: Notification of data breach to NPC and data subjects within 72 hours.",
        application: "The company must: (1) identify lawful basis for processing; (2) implement security measures; (3) appoint an IRO (Information Risk Owner); (4) register with NPC if processing sensitive personal information; (5) notify NPC within 72 hours of breach affecting 500+ individuals.",
        conclusion: "The Philippines has one of the most active data protection authorities in ASEAN. The NPC actively investigates and penalizes non-compliance.",
        citation: "RA 10173, §§ 12, 20, 21",
        penalty: "Section 25-36: Imprisonment of 1-6 years and/or fine of PHP 500,000-5 million.",
      },
      VN: {
        issue: "What data protection obligations arise from collecting user analytics and email addresses in Vietnam?",
        rule: "Personal Data Protection Decree No. 13/2023/NĐ-CP (effective July 1, 2023). Article 17: Consent required. Article 48: Data localization for certain categories. Cybersecurity Law (2018), Article 26: Cross-border data transfer requirements.",
        application: "The company must: (1) obtain consent for processing; (2) conduct data protection impact assessment; (3) notify data subjects within 72 hours of breach; (4) may need to localize data depending on data type; (5) cross-border transfers require security assessment.",
        conclusion: "Vietnam's data protection framework is evolving rapidly. The Cybersecurity Law's data localization requirements add complexity for foreign companies.",
        citation: "Decree No. 13/2023, §§ 17, 48; Cybersecurity Law 2018, Art. 26",
        penalty: "Decree No. 13/2023, Art. 99: Fines from VND 50-100 million. Cybersecurity Law: Additional penalties for national security violations.",
      },
      MY: {
        issue: "What data protection obligations arise from collecting user analytics and email addresses in Malaysia?",
        rule: "Personal Data Protection Act 2010 (Act 709): Section 6: Consent required for processing. Section 40: Security safeguards required. Section 143: Breach notification not currently mandatory (under review).",
        application: "The company must: (1) obtain consent; (2) implement security measures; (3) provide access and correction rights; (4) maintain data accuracy; (5) comply with cross-border transfer restrictions.",
        conclusion: "Malaysia's PDPA is older and less comprehensive than regional peers. The absence of mandatory breach notification is a notable gap. Modernization is expected.",
        citation: "PDPA 2010, §§ 6, 11, 40",
        penalty: "Section 144: Fine up to MYR 300,000 and/or imprisonment up to 2 years.",
      },
    },
  },
  {
    id: "protect-ip",
    title: "Protecting Your Intellectual Property",
    description: "The company needs to protect its brand and software.",
    irac: {
      TH: {
        issue: "How can a technology startup protect its brand and software in Thailand?",
        rule: "Trademark Act B.E. 2534 (1991): Registration required for trademark protection. Copyright Act B.E. 2537 (1994): Software protected as literary work automatically upon creation.",
        application: "The company should: (1) register trademark with DIP (Department of Intellectual Property) - takes 12-18 months; (2) copyright software automatically (no registration needed but deposit recommended); (3) consider patent for novel algorithms - takes 3-5 years; (4) use NDAs and IP assignment agreements with employees.",
        conclusion: "Thailand provides strong copyright protection for software but trademark registration is slow. Patent protection is available but lengthy.",
        citation: "Trademark Act B.E. 2534, §§ 13, 44; Copyright Act B.E. 2537, §§ 6, 17",
        penalty: "Trademark Act §103: Imprisonment up to 4 years and/or fine up to THB 400,000 for infringement. Copyright Act §69: Imprisonment up to 3 years and/or fine up to THB 600,000.",
      },
      SG: {
        issue: "How can a technology startup protect its brand and software in Singapore?",
        rule: "Trade Marks Act (Cap. 332): Registration required. Copyright Act (Cap. 63): Software protected as literary work. Patents Act (Cap. 221): Patent protection available.",
        application: "The company should: (1) register trademark via IPOS - takes 6-12 months; (2) copyright software automatically; (3) consider patent for novel technology - takes 2-4 years; (4) IP rights are well-enforced by courts.",
        conclusion: "Singapore has the most efficient IP registration and enforcement in ASEAN. IPOS processes trademarks faster than any regional peer.",
        citation: "Trade Marks Act, §§ 7, 11; Copyright Act, §§ 7, 130; Patents Act, §§ 13, 15",
        penalty: "Trade Marks Act §48: Fines up to SGD 100,000 and/or imprisonment up to 5 years. Copyright Act §140: Fines up to SGD 20,000 per work.",
      },
      ID: {
        issue: "How can a technology startup protect its brand and software in Indonesia?",
        rule: "Law No. 15/2001 on Marks: Registration required. Law No. 28/2004 on Copyright: Software protected as creation. Law No. 13/2016 on Patents: Patent protection available.",
        application: "The company should: (1) register trademark with DGIP (Directorate General of Intellectual Property) - takes 12-24 months; (2) copyright software automatically; (3) consider patent for novel algorithms; (4) no unified IP court - disputes handled by commercial courts.",
        conclusion: "Indonesia's IP framework is functional but slow. Enforcement has improved but remains inconsistent across regions.",
        citation: "Law No. 15/2001, §§ 4, 21; Law No. 28/2004, §§ 12, 40",
        penalty: "Law No. 15/2001, Art. 83: Imprisonment up to 5 years and/or fine up to IDR 2 billion.",
      },
      PH: {
        issue: "How can a technology startup protect its brand and software in Philippines?",
        rule: "Intellectual Property Code (RA 8293): Comprehensive IP framework. Registration required for trademarks. Copyright protection automatic.",
        application: "The company should: (1) register trademark with IPOPHL - takes 12-18 months; (2) copyright software automatically; (3) consider patent for novel technology - IPOPHL handles registration; (4) IP mediation and arbitration available.",
        conclusion: "The Philippines has a comprehensive IP framework aligned with international standards. IPOPHL provides efficient registration services.",
        citation: "RA 8293, §§ 121-128 (Trademarks), §§ 172-176 (Copyright), §§ 21-25 (Patents)",
        penalty: "RA 8293, §§ 156, 217, 242: Imprisonment of 3-6 years and fines of PHP 150,000-500,000.",
      },
      VN: {
        issue: "How can a technology startup protect its brand and software in Vietnam?",
        rule: "Intellectual Property Law No. 50/2005/QH11 (amended 2019): Trademark registration required. Copyright protection automatic for software.",
        application: "The company should: (1) register trademark with NOIP (National Office of Intellectual Property) - takes 12-18 months; (2) copyright software automatically; (3) consider patent for novel algorithms; (4) IP enforcement through courts and customs.",
        conclusion: "Vietnam's IP framework has improved significantly with CPTPP and EVFTA commitments. Enforcement is becoming more effective.",
        citation: "IP Law No. 50/2005, §§ 72-87 (Trademarks), §§ 14-18 (Copyright)",
        penalty: "IP Law, Art. 200: Administrative fines up to VND 500 million. Criminal penalties for commercial-scale infringement.",
      },
      MY: {
        issue: "How can a technology startup protect its brand and software in Malaysia?",
        rule: "Trade Marks Act 1976: Registration required. Copyright Act 1987: Software protected as literary work. Patents Act 1983: Patent protection available.",
        application: "The company should: (1) register trademark with MyIPO - takes 12-18 months; (2) copyright software automatically; (3) consider patent for novel technology; (4) IP courts handle infringement cases.",
        conclusion: "Malaysia has a well-structured IP system. MyIPO provides efficient registration. IP enforcement through specialized courts.",
        citation: "Trade Marks Act 1976, §§ 14, 54; Copyright Act 1987, §§ 7, 40",
        penalty: "Trade Marks Act 1976, §116: Fine up to MYR 500,000 and/or imprisonment up to 5 years.",
      },
    },
  },
];

export function getScenarioById(id: string): LegalScenario | undefined {
  return legalScenarios.find((s) => s.id === id);
}
