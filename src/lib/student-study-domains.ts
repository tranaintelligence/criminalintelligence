import { API_URL } from "./trana-backend";
import {
  MCQQuestion,
  DailyQuestion,
  JudgmentOfTheDay,
  SEED_STUDY_MCQS,
  SEED_DAILY_QUESTION,
  SEED_JUDGMENT_OF_THE_DAY,
} from "./student-legal-library";

export type LawDomainId =
  | "criminal-law"
  | "constitutional-law"
  | "civil-law"
  | "administrative-law"
  | "jurisprudence"
  | "law-structures"
  | "family-law"
  | "property-real-estate"
  | "labour-employment"
  | "ip-law"
  | "tax-law"
  | "banking-finance-ibc"
  | "cyber-data-privacy"
  | "media-entertainment"
  | "health-medical"
  | "international-law";

export type LawDomainGroup =
  | "core_public"
  | "personal_work"
  | "commercial_fiscal"
  | "tech_global";

export type DomainAccent =
  | "amber"
  | "purple"
  | "sky"
  | "indigo"
  | "fuchsia"
  | "emerald"
  | "rose"
  | "teal"
  | "violet"
  | "cyan"
  | "pink";

export interface LawDomainMeta {
  id: LawDomainId;
  title: string;
  short_label: string;
  group: LawDomainGroup;
  group_label: string;
  accent: DomainAccent;
  statutes: string[];
  tagline: string;
  mcq_count?: number;
  concept_count?: number;
  guide_count?: number;
}

export interface DomainConceptDetail {
  key: string;
  act_code: string;
  section_number: string;
  heading: string;
  bare_act_text: string;
  simple_explanation: string;
  ingredients: string[];
  punishment: string;
}

export interface DomainStructureTier {
  tier: string;
  forum: string;
  jurisdiction: string;
  appeal_to: string;
}

export interface DomainRevisionGuide {
  badge: string;
  accent: DomainAccent;
  title: string;
  summary: string;
  structure_tiers?: DomainStructureTier[];
  cards: Array<{ heading: string; body: string }>;
  exam_tip: string;
}

export interface DomainStudyBundle {
  domain: LawDomainMeta;
  mcqs: MCQQuestion[];
  daily_question: DailyQuestion | null;
  judgment: JudgmentOfTheDay | null;
  concepts: DomainConceptDetail[];
  revision_guides: DomainRevisionGuide[];
}

export interface DomainProgressEntry {
  bestScore: number;
  totalQuestions: number;
  lastPracticedAt: string;
}

export const DOMAIN_GROUP_META: Array<{
  id: LawDomainGroup;
  label: string;
  subtitle: string;
}> = [
  {
    id: "core_public",
    label: "Core Public, Procedural & Structural Law",
    subtitle: "Penal codes, constitutionalism, civil remedies, administrative control, jurisprudence, and judicial/ADR hierarchy.",
  },
  {
    id: "personal_work",
    label: "Personal, Property & Workplace Law",
    subtitle: "Matrimonial and succession law, real estate & RERA conveyancing, labour codes, and workplace safeguards.",
  },
  {
    id: "commercial_fiscal",
    label: "Commercial, Fiscal & Intellectual Property Law",
    subtitle: "Patents, trademarks & copyright, direct/GST taxation, insolvency (IBC), banking, and secured recovery.",
  },
  {
    id: "tech_global",
    label: "Technology, Media, Health & International Law",
    subtitle: "Digital privacy (DPDP Act), media & defamation, medical ethics/negligence, and public international law.",
  },
];

export const STUDY_DOMAINS: LawDomainMeta[] = [
  {
    id: "criminal-law",
    title: "Criminal Law",
    short_label: "Criminal Law",
    group: "core_public",
    group_label: "Core Public & Structural",
    accent: "amber",
    statutes: ["BNS 2023", "BNSS 2023", "BSA 2023", "POCSO", "NDPS"],
    tagline: "Substantive penal offences, bail & arrest safeguards, electronic evidence, and special criminal acts.",
    mcq_count: 9,
    concept_count: 10,
    guide_count: 4,
  },
  {
    id: "constitutional-law",
    title: "Constitutional Law",
    short_label: "Constitutional",
    group: "core_public",
    group_label: "Core Public & Structural",
    accent: "purple",
    statutes: ["Constitution of India", "Arts. 14, 19, 21, 32, 226", "Basic Structure"],
    tagline: "Fundamental Rights, writ remedies, federalism, emergency powers, and judicial review.",
    mcq_count: 3,
    concept_count: 3,
    guide_count: 2,
  },
  {
    id: "civil-law",
    title: "Civil Law",
    short_label: "Civil Law",
    group: "core_public",
    group_label: "Core Public & Structural",
    accent: "sky",
    statutes: ["CPC 1908", "Contract Act 1872", "Specific Relief Act 1963", "Torts"],
    tagline: "Civil jurisdiction, res judicata, temporary injunctions, contract damages, and tortious liability.",
    mcq_count: 3,
    concept_count: 2,
    guide_count: 2,
  },
  {
    id: "administrative-law",
    title: "Administrative Law",
    short_label: "Administrative",
    group: "core_public",
    group_label: "Core Public & Structural",
    accent: "indigo",
    statutes: ["Natural Justice", "Delegated Legislation", "Judicial Review", "Lokpal"],
    tagline: "Audi alteram partem, rule against bias, Wednesbury reasonableness, proportionality, and tribunals.",
    mcq_count: 3,
    concept_count: 1,
    guide_count: 1,
  },
  {
    id: "jurisprudence",
    title: "Jurisprudence",
    short_label: "Jurisprudence",
    group: "core_public",
    group_label: "Core Public & Structural",
    accent: "fuchsia",
    statutes: ["Legal Positivism", "Natural Law", "Hohfeldian Grid", "Stare Decisis"],
    tagline: "Schools of legal thought, Hart & Kelsen, jural correlatives, ownership, possession, and precedent.",
    mcq_count: 3,
    concept_count: 1,
    guide_count: 1,
  },
  {
    id: "law-structures",
    title: "Various Law Structures",
    short_label: "Law Structures",
    group: "core_public",
    group_label: "Core Public & Structural",
    accent: "emerald",
    statutes: ["Court Hierarchy", "NCLT / NGT / CAT", "Arbitration & Mediation Act 2023"],
    tagline: "Unified Indian judicial tiers, specialized tribunals, ADR multi-door justice, and norm hierarchy.",
    mcq_count: 3,
    concept_count: 2,
    guide_count: 2,
  },
  {
    id: "family-law",
    title: "Family Law",
    short_label: "Family Law",
    group: "personal_work",
    group_label: "Personal, Property & Workplace",
    accent: "rose",
    statutes: ["HMA 1955", "HSA 1956", "Special Marriage Act", "BNSS Sec. 144"],
    tagline: "Marriage, divorce, coparcenary succession, adoption, guardianship, and secular maintenance rights.",
    mcq_count: 3,
    concept_count: 1,
    guide_count: 1,
  },
  {
    id: "property-real-estate",
    title: "Property & Real Estate Law",
    short_label: "Property & RERA",
    group: "personal_work",
    group_label: "Personal, Property & Workplace",
    accent: "amber",
    statutes: ["TPA 1882", "RERA 2016", "Easements Act 1882", "Registration Act"],
    tagline: "Vested vs. contingent interests, lis pendens, mortgages, leases, and RERA allottee protections.",
    mcq_count: 3,
    concept_count: 1,
    guide_count: 1,
  },
  {
    id: "labour-employment",
    title: "Labour & Employment Law",
    short_label: "Labour Law",
    group: "personal_work",
    group_label: "Personal, Property & Workplace",
    accent: "teal",
    statutes: ["4 Labour Codes", "POSH Act 2013", "Industrial Disputes", "Gratuity"],
    tagline: "Wages definition, industrial relations, retrenchment safeguards, gig social security, and POSH IC.",
    mcq_count: 3,
    concept_count: 1,
    guide_count: 1,
  },
  {
    id: "ip-law",
    title: "Intellectual Property (IP) Law",
    short_label: "IP Law",
    group: "commercial_fiscal",
    group_label: "Commercial, Fiscal & IP",
    accent: "violet",
    statutes: ["Patents Act 1970", "Trade Marks Act 1999", "Copyright Act 1957", "GI Act"],
    tagline: "Patentability & Sec. 3(d), trademark infringement vs. passing off, fair dealing, and designs.",
    mcq_count: 3,
    concept_count: 1,
    guide_count: 1,
  },
  {
    id: "tax-law",
    title: "Tax Law",
    short_label: "Tax Law",
    group: "commercial_fiscal",
    group_label: "Commercial, Fiscal & IP",
    accent: "emerald",
    statutes: ["Income Tax Act 1961", "CGST / IGST 2017", "Art. 265 & 279A", "GAAR"],
    tagline: "Constitutional taxing power, direct vs. indirect tax, GST supply & ITC, and tax avoidance.",
    mcq_count: 3,
    concept_count: 1,
    guide_count: 1,
  },
  {
    id: "banking-finance-ibc",
    title: "Banking, Finance & Bankruptcy Law",
    short_label: "Banking & IBC",
    group: "commercial_fiscal",
    group_label: "Commercial, Fiscal & IP",
    accent: "sky",
    statutes: ["IBC 2016", "SARFAESI Act 2002", "NI Act Sec. 138", "FEMA 1999"],
    tagline: "CIRP moratorium & CoC commercial wisdom, Sec. 53 waterfall, asset enforcement, and Sec. 138.",
    mcq_count: 3,
    concept_count: 1,
    guide_count: 1,
  },
  {
    id: "cyber-data-privacy",
    title: "Cyber & Data Privacy Law",
    short_label: "Cyber & Privacy",
    group: "tech_global",
    group_label: "Tech, Media, Health & Global",
    accent: "cyan",
    statutes: ["DPDP Act 2023", "IT Act 2000", "Art. 21 Privacy", "CERT-In"],
    tagline: "Data fiduciary duties, consent managers, DPBI penalties, intermediary safe harbour, and cybercrime.",
    mcq_count: 3,
    concept_count: 1,
    guide_count: 1,
  },
  {
    id: "media-entertainment",
    title: "Media & Entertainment Law",
    short_label: "Media Law",
    group: "tech_global",
    group_label: "Tech, Media, Health & Global",
    accent: "pink",
    statutes: ["Art. 19(1)(a)/(2)", "IT Rules 2021", "Cinematograph Act", "BNS Sec. 356"],
    tagline: "Press freedom & prior restraint, OTT ethics codes, criminal defamation, and publicity rights.",
    mcq_count: 3,
    concept_count: 1,
    guide_count: 1,
  },
  {
    id: "health-medical",
    title: "Health & Medical Law",
    short_label: "Health Law",
    group: "tech_global",
    group_label: "Tech, Media, Health & Global",
    accent: "teal",
    statutes: ["MTP Act", "Mental Healthcare Act 2017", "THOA 1994", "Consumer Act"],
    tagline: "Medical negligence standards, informed consent, reproductive autonomy, organ transplant, and bioethics.",
    mcq_count: 3,
    concept_count: 1,
    guide_count: 1,
  },
  {
    id: "international-law",
    title: "International Law",
    short_label: "International",
    group: "tech_global",
    group_label: "Tech, Media, Health & Global",
    accent: "indigo",
    statutes: ["ICJ Statute Art. 38", "VCLT 1969", "UNCLOS", "UN Charter"],
    tagline: "Sources & custom, treaty law, maritime zones, diplomatic immunity, state responsibility, and IHL.",
    mcq_count: 3,
    concept_count: 1,
    guide_count: 1,
  },
];

// Client-side seed bundle fallback for offline / Render cold-start resilience
const CLIENT_DOMAIN_BUNDLES: Partial<Record<LawDomainId, Omit<DomainStudyBundle, "domain">>> = {
  "constitutional-law": {
    mcqs: [
      {
        id: "mcq-const-1",
        act: "Constitution of India",
        topic: "Basic Structure Doctrine",
        question: "In Kesavananda Bharati v. State of Kerala (1973), what decisive constitutional limit did a 13-judge Supreme Court bench place upon Parliament's amending power under Article 368?",
        options: [
          "Parliament cannot amend any provision contained in Part III under any circumstances",
          "Parliament may amend any part of the Constitution including Fundamental Rights, provided it does not alter or destroy the Basic Structure",
          "Every constitutional amendment requires a national referendum ratified by citizens",
          "Only Articles dealing with state boundaries require ratification by all States",
        ],
        correct_index: 1,
        explanation: "By a 7:6 majority, the Supreme Court held that while Article 368 empowers Parliament to amend Fundamental Rights, this constituent power does not extend to abrogating or altering the 'Basic Structure' or essential identity of the Constitution.",
        reference_section: "Article 368 • Kesavananda Bharati (1973)",
      },
      {
        id: "mcq-const-2",
        act: "Fundamental Rights",
        topic: "Right to Privacy & Proportionality",
        question: "Under K.S. Puttaswamy v. Union of India (2017), which three-fold constitutional threshold must any State intrusion into Article 21 privacy satisfy?",
        options: [
          "Legality (existence of a law), Legitimate State Aim, and Proportionality between means and object",
          "Prior cabinet approval, gazette publication, and consent of the Speaker",
          "Proof of financial loss, criminal intent, and High Court sanction",
          "Only conformity with Directive Principles under Part IV",
        ],
        correct_index: 0,
        explanation: "A 9-judge bench unanimously affirmed the Right to Privacy as intrinsic to Article 21 and Part III. Any restraint must satisfy Legality, Legitimate State Aim, and Proportionality.",
        reference_section: "Article 21 • Justice K.S. Puttaswamy (2017)",
      },
      {
        id: "mcq-const-3",
        act: "Writ Jurisdiction",
        topic: "Article 32 vs Article 226",
        question: "Why is the writ jurisdiction of a High Court under Article 226 considered wider in subject-matter scope than that of the Supreme Court under Article 32?",
        options: [
          "High Courts can issue writs only for criminal cases whereas Article 32 applies to civil suits",
          "Article 226 empowers High Courts to issue writs for Fundamental Rights as well as 'for any other purpose' (ordinary statutory/legal rights), whereas Article 32 is confined to Part III enforcement",
          "Article 226 orders cannot be appealed to the Supreme Court",
          "High Courts can strike down Parliamentary statutes without notice to the Attorney General",
        ],
        correct_index: 1,
        explanation: "Article 32 enforces Part III Fundamental Rights solely, whereas Article 226 authorizes High Courts to issue writs for Fundamental Rights AND 'for any other purpose' (ordinary legal/statutory rights).",
        reference_section: "Articles 32 & 226 • Constitution of India",
      },
    ],
    daily_question: {
      id: "dlq-const-1",
      date: "2026-12-04",
      topic: "Article 19(1)(a) & Proportionality Review",
      scenario: "A State government issues a blanket executive order suspending all mobile internet services across an entire metropolitan district for 60 days without publishing the order or recording periodic review findings, citing vague apprehension of public criticism of a municipal bill. A group of law students and journalists challenge the ban under Article 226. Will the challenge succeed?",
      options: [
        "No, internet access is purely a statutory privilege that can be suspended secretly at any time.",
        "Yes; following Anuradha Bhasin v. Union of India (2020), freedom of speech and trade via the internet is protected under Article 19(1)(a)/(g), requiring published reasoned orders, periodic review, and strict proportionality.",
        "No, unless Parliament first passes a constitutional amendment under Article 368.",
        "Yes, but only the National Human Rights Commission may hear internet suspension challenges.",
      ],
      correct_index: 1,
      explanation: "In Anuradha Bhasin v. Union of India (2020), the Supreme Court held that speech and trade over the internet enjoy constitutional protection under Article 19(1)(a) and 19(1)(g). Indefinite, unpublished, or disproportionate blanket shutdowns fail constitutional scrutiny.",
      applicable_section: "Constitution Arts. 19(1)(a), 19(2) & Proportionality",
      related_act: "Constitution of India",
    },
    judgment: {
      id: "jotd-const-1",
      case_name: "Maneka Gandhi v. Union of India",
      bench: "Supreme Court of India (7-Judge Constitution Bench)",
      citation: "AIR 1978 SC 597",
      date: "1978",
      summary: "The petitioner's passport was impounded in public interest under Section 10(3)(c) of the Passports Act without communicating reasons or granting a hearing.",
      legal_significance: "Integrated Articles 14, 19, and 21 into the 'Golden Triangle': 'procedure established by law' under Article 21 must be fair, just, and reasonable—introducing substantive due process into Indian constitutionalism.",
      linked_sections: ["Constitution Art. 14", "Constitution Art. 19", "Constitution Art. 21"],
    },
    concepts: [
      {
        key: "art-14",
        act_code: "CONSTITUTION",
        section_number: "Article 14",
        heading: "Equality before law and Equal Protection + Manifest Arbitrariness",
        bare_act_text: "Article 14: The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.",
        simple_explanation: "Combines British 'equality before law' with US 'equal protection', expanded in E.P. Royappa & Shayara Bano to strike down manifestly arbitrary laws or executive actions.",
        ingredients: [
          "Reasonable Classification: Intelligible differentia + rational nexus to statutory object.",
          "Arbitrariness Test: Irrational, capricious, or disproportionate State action fails Art. 14.",
          "Available to all persons (citizens, non-citizens, and corporations).",
        ],
        punishment: "Laws or administrative orders violating Art. 14 are void under Article 13 and quashed under Arts. 32 / 226.",
      },
      {
        key: "art-21",
        act_code: "CONSTITUTION",
        section_number: "Article 21",
        heading: "Protection of Life and Personal Liberty",
        bare_act_text: "Article 21: No person shall be deprived of his life or personal liberty except according to procedure established by law.",
        simple_explanation: "Heart of Part III after Maneka Gandhi (1978): encompasses dignity, privacy (Puttaswamy), speedy trial, legal aid, livelihood, and clean environment.",
        ingredients: [
          "Fair, just, and reasonable procedure—never arbitrary or oppressive.",
          "Golden Triangle nexus linking Arts. 14, 19, and 21.",
          "Non-derogable even during Proclamation of Emergency (44th Amendment).",
        ],
        punishment: "Habeas Corpus release, bail safeguard, and public-law compensation.",
      },
    ],
    revision_guides: [
      {
        badge: "Revision Module 1 • Part III & Judicial Review",
        accent: "purple",
        title: "Fundamental Rights Matrix, Golden Triangle & Basic Structure",
        summary: "Articles 12-35 enforceability, Art. 14 Arbitrariness vs Classification, and Kesavananda Basic Structure limits.",
        cards: [
          { heading: "1. Article 12 ('Other Authorities')", body: "Ajay Hasia & Pradeep Kumar Biswas tests: financial, functional, and administrative pervasive State control brings bodies within Art. 12." },
          { heading: "2. Article 13 & Judicial Review", body: "Eclipse doctrine (pre-constitutional laws) and void ab initio / severability (post-constitutional laws) enforce Part III supremacy." },
          { heading: "3. Golden Triangle (Arts. 14, 19, 21)", body: "Maneka Gandhi (1978) fused Articles 14, 19, and 21 so laws restricting liberty must pass all three tests simultaneously." },
          { heading: "4. Basic Structure Ceiling", body: "Kesavananda (1973) & I.R. Coelho (2007): Parliament cannot abrogate essential features even via Ninth Schedule immunity." },
        ],
        exam_tip: "Connect Articles 14, 19, and 21 with Puttaswamy proportionality prongs in 15-mark constitutional essays.",
      },
    ],
  },
  "law-structures": {
    mcqs: [
      {
        id: "mcq-struct-1",
        act: "Tribunal Architecture",
        topic: "Article 226/227 Review Over Tribunals",
        question: "Following L. Chandra Kumar v. Union of India (1997), how do High Courts relate to Tribunals established under Articles 323A and 323B?",
        options: [
          "Tribunals bypass High Court review completely",
          "Power of judicial review of High Courts under Articles 226/227 forms part of the Basic Structure; Tribunal orders remain subject to scrutiny by a Division Bench of the High Court",
          "Only District Judges can review Tribunal decisions",
          "Tribunals are prohibited from adjudicating statutory vires",
        ],
        correct_index: 1,
        explanation: "L. Chandra Kumar held that High Court writ jurisdiction under Arts. 226/227 is part of the Basic Structure; Tribunals act as supplemental courts of first instance subject to Division Bench High Court review.",
        reference_section: "L. Chandra Kumar (1997) • Arts. 226, 323A/B",
      },
      {
        id: "mcq-struct-2",
        act: "Mediation Act 2023",
        topic: "ADR Enforcement Structure",
        question: "Under the Mediation Act, 2023, how is a mediated settlement agreement (other than excluded categories) treated for enforcement purposes?",
        options: [
          "It has zero binding effect unless re-litigated from scratch as an ordinary suit",
          "It is final, binding, and enforceable in the same manner as if it were a judgment or decree passed by a court",
          "It binds only advocates, not parties",
          "It requires confirmation by the Law Ministry",
        ],
        correct_index: 1,
        explanation: "Section 27 of the Mediation Act, 2023 vests an authenticated mediated settlement agreement with the binding force and enforceability of a civil court decree.",
        reference_section: "Mediation Act 2023 Section 27",
      },
      {
        id: "mcq-struct-3",
        act: "BNSS Judicial Hierarchy",
        topic: "Criminal Court Structure Reform",
        question: "Under Section 6 of the BNSS, 2023, which historical magisterial designation was abolished across India to bring uniformity to the criminal court structure?",
        options: [
          "Chief Judicial Magistrate",
          "Judicial Magistrate of First Class",
          "Metropolitan Magistrate (and Assistant Sessions Judge)",
          "Court of Session",
        ],
        correct_index: 2,
        explanation: "BNSS 2023 omitted 'Metropolitan Areas', 'Metropolitan Magistrates', and 'Assistant Sessions Judges' to standardize District & Sessions and Judicial Magistrate hierarchies across India.",
        reference_section: "BNSS 2023 Section 6",
      },
    ],
    daily_question: {
      id: "dlq-struct-1",
      date: "2026-12-04",
      topic: "Institutional Jurisdiction & Appellate Path",
      scenario: "A company is aggrieved by an NCLT order initiating insolvency proceedings and also alleges a fundamental violation of natural justice. What is the statutory appellate forum vs. constitutional writ forum?",
      options: [
        "Civil Judge (Junior Division) handles all NCLT appeals.",
        "Statutory appeal on merits lies to NCLAT under Sec. 61 IBC (and then Supreme Court under Sec. 62); constitutional review for jurisdictional/natural justice defects lies before the High Court under Arts. 226/227.",
        "Direct revision lies before a Judicial Magistrate First Class.",
        "Only an arbitrator appointed by the Chamber of Commerce may review NCLT orders.",
      ],
      correct_index: 1,
      explanation: "India separates statutory appellate ladders (NCLT → NCLAT → Supreme Court) from constitutional supervisory review (High Courts under Arts. 226/227).",
      applicable_section: "IBC Secs. 61-62 • Constitution Arts. 226/227",
      related_act: "Indian Judicial & Tribunal Structure",
    },
    judgment: {
      id: "jotd-struct-1",
      case_name: "Madras Bar Association v. Union of India",
      bench: "Supreme Court of India (Constitution / Division Benches)",
      citation: "(2014) 10 SCC 1 / (2021) 7 SCC 369",
      date: "2014 / 2021",
      summary: "Landmark challenges examining tenure security, judicial member composition, and executive control over specialized tribunals.",
      legal_significance: "Held that specialized tribunals substituting court jurisdiction must uphold judicial independence, security of tenure, and institutional parity with courts.",
      linked_sections: ["Separation of Powers", "Arts. 226/323B", "Tribunal Independence"],
    },
    concepts: [
      {
        key: "court-hierarchy",
        act_code: "STRUCTURES",
        section_number: "Court Hierarchy",
        heading: "Unified Three-Tier Judicial Architecture & Special Courts",
        bare_act_text: "Article 124 (Supreme Court) → Article 214 (High Courts) → Articles 233-235 (District & Sessions Judges / Civil Judges / Judicial Magistrates under BNSS 2023).",
        simple_explanation: "India operates a single unified judicial pyramid enforcing both Union and State laws, supplemented by specialized statutory tribunals and multi-door ADR forums.",
        ingredients: [
          "Apex Tier: Supreme Court of India (Arts. 32, 131, 132-136, 141, 142, 143).",
          "State Tier: 25 High Courts (Arts. 226, 227 superintendence, Original & Appellate jurisdictions).",
          "District Tier: District & Sessions Courts → Civil Judges & Judicial Magistrates (Metros standardized under BNSS 2023).",
        ],
        punishment: "Article 141 binds all courts nationwide to Supreme Court declarations of law.",
      },
    ],
    revision_guides: [
      {
        badge: "Structural Matrix 1 • Unified Courts & BNSS 2023 Changes",
        accent: "emerald",
        title: "Indian Judicial Hierarchy, Original vs Appellate Routes & Special Courts",
        summary: "End-to-end structural map from Magistrate & Civil Courts through District/Sessions & High Courts to the Supreme Court.",
        structure_tiers: [
          { tier: "Apex Court", forum: "Supreme Court of India (Art. 124)", jurisdiction: "Art. 131 Federal Original • Art. 32 FR Writs • Arts. 132-136 Appeals/SLP • Art. 143 Advisory", appeal_to: "Final (Review / Curative)" },
          { tier: "State Apex", forum: "25 High Courts (Arts. 214, 226, 227)", jurisdiction: "Writs (FR & Legal Rights) • Superintendence over District Courts & Tribunals • Original Civil", appeal_to: "Supreme Court (Art. 132-136)" },
          { tier: "District Civil", forum: "District Judge → Civil Judge (Sr. & Jr. Div.)", jurisdiction: "Commercial Courts, Family Courts, Title/Money Suits, MACT, Execution", appeal_to: "High Court / District Judge" },
          { tier: "District Criminal", forum: "Sessions Judge → CJM → JMFC / JMSC (BNSS)", jurisdiction: "Sessions tries ≥7 yrs/Murder; JMFC ≤3 yrs (Metropolitan Magistrates omitted by BNSS)", appeal_to: "Sessions / High Court" },
          { tier: "Special Courts", forum: "POCSO, NDPS, SC/ST, CBI, PMLA, JJ Boards", jurisdiction: "Dedicated statutory trials with special evidentiary rules & bail thresholds", appeal_to: "High Court Special Division" },
        ],
        cards: [
          { heading: "1. Norm Hierarchy (Constitutional Supremacy)", body: "Constitution (Basic Structure) → Parliamentary/State Acts → Delegated Rules/Notifications → Municipal Bye-laws & Saved Customs." },
          { heading: "2. Tribunals & ADR Multi-Door Justice", body: "NCLT/NCLAT, NGT, CAT, SAT, Consumer Commissions (DCDRC/SCDRC/NCDRC) + Arbitration Act 1996, Mediation Act 2023 & Lok Adalats." },
        ],
        exam_tip: "Pair L. Chandra Kumar (HC Art. 226/227 review) with BNSS Sec. 6 streamlining of Metropolitan Magistrates.",
      },
    ],
  },
};

const STORAGE_PROGRESS_KEY = "trana_study_domain_progress_v1";

export function getDomainProgressMap(): Record<string, DomainProgressEntry> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_PROGRESS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function recordDomainQuizResult(
  domainId: string,
  score: number,
  totalQuestions: number
): Record<string, DomainProgressEntry> {
  const current = getDomainProgressMap();
  const prev = current[domainId];
  const updated: Record<string, DomainProgressEntry> = {
    ...current,
    [domainId]: {
      bestScore: prev ? Math.max(prev.bestScore, score) : score,
      totalQuestions,
      lastPracticedAt: new Date().toISOString(),
    },
  };
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(updated));
    } catch {}
  }
  return updated;
}

function buildClientFallbackBundle(domainId: LawDomainId): DomainStudyBundle {
  const meta =
    STUDY_DOMAINS.find((d) => d.id === domainId) || STUDY_DOMAINS[0]!;

  if (domainId === "criminal-law") {
    return {
      domain: meta,
      mcqs: SEED_STUDY_MCQS,
      daily_question: SEED_DAILY_QUESTION,
      judgment: SEED_JUDGMENT_OF_THE_DAY,
      concepts: [],
      revision_guides: [],
    };
  }

  const seeded = CLIENT_DOMAIN_BUNDLES[domainId];
  if (seeded) {
    return { domain: meta, ...seeded };
  }

  // Deterministic lightweight fallback if API is offline/cold-starting for other domains
  return {
    domain: meta,
    mcqs: [
      {
        id: `fallback-${domainId}-1`,
        act: meta.statutes[0] || meta.title,
        topic: `${meta.title} Foundations`,
        question: `Which foundational instruments and statutory regimes primarily govern ${meta.title} in India?`,
        options: [
          `${meta.statutes.join(", ")}`,
          "Only municipal traffic circulars",
          "Unratified draft bills without statutory force",
          "Colonial admiralty rules exclusively",
        ],
        correct_index: 0,
        explanation: `${meta.title} centres upon ${meta.statutes.join(", ")}. Connect live backend API to load the full domain MCQ question bank.`,
        reference_section: meta.statutes[0] || meta.title,
      },
    ],
    daily_question: {
      id: `dlq-${domainId}-fallback`,
      date: "2026-12-04",
      topic: `${meta.title} Practice Problem`,
      scenario: `Examine how ${meta.statutes.join(", ")} govern rights, obligations, and remedies within ${meta.title}. Connect to the TRANA backend API for the complete daily factum scenario.`,
      options: [
        `Apply governing principles of ${meta.statutes[0] || meta.title} along with binding Supreme Court precedent.`,
        "Ignore statutory preconditions completely.",
        "Invoke criminal remand without jurisdiction.",
        "None of the above.",
      ],
      correct_index: 0,
      explanation: `${meta.tagline}`,
      applicable_section: meta.statutes[0] || meta.title,
      related_act: meta.title,
    },
    judgment: {
      id: `jotd-${domainId}-fallback`,
      case_name: `${meta.title} — Constitutional & Statutory Precedent`,
      bench: "Supreme Court of India",
      citation: "Landmark Authority",
      date: "Leading Ruling",
      summary: meta.tagline,
      legal_significance: `Establishes core doctrinal standards governing ${meta.statutes.join(", ")}.`,
      linked_sections: meta.statutes,
    },
    concepts: [
      {
        key: `${domainId}-core`,
        act_code: meta.short_label.toUpperCase(),
        section_number: meta.statutes[0] || meta.title,
        heading: `Core Framework of ${meta.title}`,
        bare_act_text: `${meta.title}: Primary statutes and doctrines — ${meta.statutes.join(" • ")}.`,
        simple_explanation: meta.tagline,
        ingredients: [
          `Primary Sources: ${meta.statutes.join(", ")}.`,
          "Jurisdictional Forum: Competent Civil / Writ / Specialized Statutory Authority.",
          "Remedial Standard: Statutory compliance tested against constitutional fairness.",
        ],
        punishment: "Remedies & consequences follow the governing special legislation.",
      },
    ],
    revision_guides: [
      {
        badge: `Revision Module 1 • ${meta.title}`,
        accent: meta.accent,
        title: `${meta.title}: Core Statutes & High-Yield Exam Principles`,
        summary: meta.tagline,
        cards: meta.statutes.map((st, idx) => ({
          heading: `${idx + 1}. ${st}`,
          body: `Key statutory framework, definitions, jurisdictional limits, and Supreme Court interpretation under ${st}.`,
        })),
        exam_tip: `Cite core authorities under ${meta.statutes[0] || meta.title} and verify backend API sync for complete domain notes.`,
      },
    ],
  };
}

export async function fetchStudyDomains(): Promise<LawDomainMeta[]> {
  try {
    const res = await fetch(`${API_URL}/api/study/domains`);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.domains) && data.domains.length >= 16) {
        return data.domains;
      }
    }
  } catch (err) {
    console.warn("Using offline Study Domains directory:", err);
  }
  return STUDY_DOMAINS;
}

export async function fetchDomainStudyBundle(
  domainId: LawDomainId
): Promise<DomainStudyBundle> {
  try {
    const res = await fetch(`${API_URL}/api/study/domains/${encodeURIComponent(domainId)}`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.domain) {
        return data as DomainStudyBundle;
      }
    }
  } catch (err) {
    console.warn(`Using client fallback study bundle for ${domainId}:`, err);
  }
  return buildClientFallbackBundle(domainId);
}

export async function fetchDomainConceptDetail(
  domainId: LawDomainId,
  conceptKey: string
): Promise<DomainConceptDetail | null> {
  try {
    const res = await fetch(
      `${API_URL}/api/study/concept/${encodeURIComponent(domainId)}/${encodeURIComponent(conceptKey)}`
    );
    if (res.ok) {
      const data = await res.json();
      if (data?.concept) return data.concept;
    }
  } catch (err) {
    console.warn(`Using fallback concept detail for ${domainId}/${conceptKey}:`, err);
  }
  const fallback = buildClientFallbackBundle(domainId);
  const norm = conceptKey.toLowerCase().trim();
  const matched = fallback.concepts.find(
    (c) =>
      c.key.toLowerCase() === norm ||
      c.section_number.toLowerCase().includes(norm) ||
      c.heading.toLowerCase().includes(norm)
  );
  if (matched) return matched;
  return {
    key: norm,
    act_code: domainId.toUpperCase(),
    section_number: conceptKey,
    heading: `${conceptKey} — ${fallback.domain.title} Concept Analysis`,
    bare_act_text: `Reference doctrine/statute for "${conceptKey}" under ${fallback.domain.title} (${fallback.domain.statutes.join(", ")}).`,
    simple_explanation: `${fallback.domain.tagline} Connect to live backend API for expanded concept commentary.`,
    ingredients: [
      `Statutory Basis: ${conceptKey} within ${fallback.domain.title}.`,
      "Judicial Test: Constitutional & appellate court standard applied to facts.",
      "Procedural Safeguards: Applicable notice, limitation, or exception requirements.",
    ],
    punishment: "Remedies & legal consequences depend on the governing statute or writ relief.",
  };
}
