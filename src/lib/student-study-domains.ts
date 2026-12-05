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

export interface DomainSourceRef {
  label: string;
  url: string;
}

export interface DomainJudgmentExtended extends JudgmentOfTheDay {
  exam_application?: string;
  source_label?: string;
  source_url?: string;
}

export interface DomainProblemExtended extends DailyQuestion {
  hint?: string;
  source_label?: string;
  source_url?: string;
}

export interface DomainMCQExtended extends MCQQuestion {
  source_label?: string;
  source_url?: string;
}

export interface LibraryVolumeProvision {
  ref: string;
  title: string;
  text: string;
}

export interface LibraryVolume {
  id: string;
  short_name: string;
  full_name: string;
  year: number;
  status: string;
  official_url: string;
  summary: string;
  key_provisions: LibraryVolumeProvision[];
}

export interface LibraryDomainFolder {
  domain_id: LawDomainId;
  folder_title: string;
  accent: DomainAccent;
  description: string;
  source_label: string;
  source_url: string;
  volumes: LibraryVolume[];
}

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
  sources?: DomainSourceRef[];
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
  source_label?: string;
  source_url?: string;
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
  sources?: DomainSourceRef[];
}

export interface DomainStudyBundle {
  domain: LawDomainMeta;
  sources?: DomainSourceRef[];
  mcqs: DomainMCQExtended[];
  daily_question: DomainProblemExtended | null;
  daily_questions?: DomainProblemExtended[];
  judgment: DomainJudgmentExtended | null;
  judgments?: DomainJudgmentExtended[];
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

export const DOMAIN_SOURCES_FALLBACK: Record<LawDomainId, DomainSourceRef[]> = {
  "criminal-law": [
    { label: "India Code — Bharatiya Nyaya Sanhita (BNS), 2023", url: "https://www.indiacode.nic.in/handle/123456789/21808" },
    { label: "India Code — Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023", url: "https://www.indiacode.nic.in/handle/123456789/21809" },
    { label: "India Code — Bharatiya Sakshya Adhiniyam (BSA), 2023", url: "https://www.indiacode.nic.in/handle/123456789/21810" },
    { label: "Arnesh Kumar v. State of Bihar ((2014) 8 SCC 273) — SC Arrest Safeguards", url: "https://indiankanoon.org/doc/2982624/" },
  ],
  "constitutional-law": [
    { label: "Legislative Dept. — Constitution of India (Official Text)", url: "https://legislative.gov.in/constitution-of-india/" },
    { label: "Kesavananda Bharati v. State of Kerala (1973) — Basic Structure Ruling", url: "https://indiankanoon.org/doc/257876/" },
    { label: "Maneka Gandhi v. Union of India (1978) — Art. 21 Golden Triangle", url: "https://indiankanoon.org/doc/1766147/" },
  ],
  "civil-law": [
    { label: "India Code — Code of Civil Procedure, 1908", url: "https://www.indiacode.nic.in/handle/123456789/2191" },
    { label: "India Code — Indian Contract Act, 1872", url: "https://www.indiacode.nic.in/handle/123456789/2182" },
    { label: "India Code — Specific Relief Act, 1963 (Amended 2018)", url: "https://www.indiacode.nic.in/handle/123456789/1601" },
  ],
  "administrative-law": [
    { label: "India Code — Lokpal and Lokayuktas Act, 2013", url: "https://www.indiacode.nic.in/handle/123456789/2130" },
    { label: "A.K. Kraipak v. Union of India ((1969) 2 SCC 262) — Natural Justice", url: "https://indiankanoon.org/doc/639803/" },
  ],
  "jurisprudence": [
    { label: "Minerva Mills Ltd. v. Union of India ((1980) 3 SCC 625) — Constitutional Principles", url: "https://indiankanoon.org/doc/1939993/" },
    { label: "Bengal Immunity Co. Ltd. v. State of Bihar (AIR 1955 SC 661) — Art. 141 Stare Decisis", url: "https://indiankanoon.org/doc/1305415/" },
  ],
  "law-structures": [
    { label: "India Code — The Mediation Act, 2023", url: "https://www.indiacode.nic.in/handle/123456789/2157" },
    { label: "India Code — Arbitration and Conciliation Act, 1996", url: "https://www.indiacode.nic.in/handle/123456789/1978" },
    { label: "India Code — Legal Services Authorities Act, 1987 (Lok Adalat)", url: "https://www.indiacode.nic.in/handle/123456789/1908" },
  ],
  "family-law": [
    { label: "India Code — Hindu Marriage Act, 1955", url: "https://www.indiacode.nic.in/handle/123456789/1592" },
    { label: "India Code — Hindu Succession Act, 1956 (2005 Amendment)", url: "https://www.indiacode.nic.in/handle/123456789/1630" },
    { label: "Vineeta Sharma v. Rakesh Sharma ((2020) 9 SCC 1) — Coparcenary Ruling", url: "https://indiankanoon.org/doc/67965481/" },
  ],
  "property-real-estate": [
    { label: "India Code — Transfer of Property Act, 1882", url: "https://www.indiacode.nic.in/handle/123456789/2338" },
    { label: "India Code — Real Estate (Regulation & Development) Act, 2016 (RERA)", url: "https://www.indiacode.nic.in/handle/123456789/2159" },
  ],
  "labour-employment": [
    { label: "Ministry of Labour & Employment — Four Labour Codes Compendium", url: "https://www.labour.gov.in/labour-codes" },
    { label: "India Code — Industrial Relations Code, 2020", url: "https://www.indiacode.nic.in/handle/123456789/15982" },
    { label: "India Code — POSH Act, 2013 (Sexual Harassment at Workplace)", url: "https://www.indiacode.nic.in/handle/123456789/2104" },
  ],
  "ip-law": [
    { label: "India Code — The Patents Act, 1970", url: "https://www.indiacode.nic.in/handle/123456789/1392" },
    { label: "India Code — Trade Marks Act, 1999", url: "https://www.indiacode.nic.in/handle/123456789/1993" },
    { label: "India Code — The Copyright Act, 1957", url: "https://www.indiacode.nic.in/handle/123456789/1363" },
  ],
  "tax-law": [
    { label: "India Code — Income-tax Act, 1961", url: "https://www.indiacode.nic.in/handle/123456789/2435" },
    { label: "India Code — Central Goods and Services Tax (CGST) Act, 2017", url: "https://www.indiacode.nic.in/handle/123456789/15689" },
  ],
  "banking-finance-ibc": [
    { label: "IBBI Legal Framework — Insolvency & Bankruptcy Code, 2016", url: "https://ibbi.gov.in/legal-framework/act" },
    { label: "India Code — SARFAESI Act, 2002", url: "https://www.indiacode.nic.in/handle/123456789/2006" },
    { label: "India Code — Negotiable Instruments Act, 1881 (Sec. 138)", url: "https://www.indiacode.nic.in/handle/123456789/2134" },
  ],
  "cyber-data-privacy": [
    { label: "MeitY — Digital Personal Data Protection (DPDP) Act, 2023", url: "https://www.meity.gov.in/content/digital-personal-data-protection-act-2023" },
    { label: "India Code — Information Technology Act, 2000", url: "https://www.indiacode.nic.in/handle/123456789/1999" },
  ],
  "media-entertainment": [
    { label: "India Code — Cinematograph Act, 1952", url: "https://www.indiacode.nic.in/handle/123456789/1553" },
    { label: "India Code — Contempt of Courts Act, 1971", url: "https://www.indiacode.nic.in/handle/123456789/1628" },
    { label: "Shreya Singhal v. Union of India ((2015) 5 SCC 1) — Online Speech", url: "https://indiankanoon.org/doc/110813504/" },
  ],
  "health-medical": [
    { label: "India Code — Mental Healthcare Act, 2017", url: "https://www.indiacode.nic.in/handle/123456789/2249" },
    { label: "India Code — Medical Termination of Pregnancy Act, 1971 (PDF)", url: "https://www.indiacode.nic.in/bitstream/123456789/6832/1/mtp-act-1971.pdf" },
    { label: "Common Cause v. Union of India ((2018) 5 SCC 1) — Passive Euthanasia", url: "https://indiankanoon.org/doc/184449972/" },
  ],
  "international-law": [
    { label: "International Court of Justice — Official Statute of the ICJ", url: "https://www.icj-cij.org/statute" },
    { label: "UN Treaty Series — Vienna Convention on the Law of Treaties (1969)", url: "https://legal.un.org/ilc/texts/instruments/english/conventions/1_1_1969.pdf" },
  ],
};

export const SEED_LIBRARY_DOMAIN_FOLDERS: LibraryDomainFolder[] = [
  {
    domain_id: "constitutional-law",
    folder_title: "Constitutional Law",
    accent: "purple",
    description: "Supreme constitutional charter, Fundamental Rights, Directive Principles, Federalism & Emergency provisions.",
    source_label: "Legislative Dept., Ministry of Law & Justice",
    source_url: "https://legislative.gov.in/constitution-of-india/",
    volumes: [
      {
        id: "const-1950",
        short_name: "Constitution of India",
        full_name: "The Constitution of India, 1950",
        year: 1950,
        status: "Supreme Law",
        official_url: "https://legislative.gov.in/constitution-of-india/",
        summary: "Supreme grundnorm establishing Fundamental Rights (Part III), DPSPs (Part IV), Judiciary, Federal Lists & Art. 368.",
        key_provisions: [
          { ref: "Article 14", title: "Equality before law", text: "The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India." },
          { ref: "Article 21", title: "Protection of life and personal liberty", text: "No person shall be deprived of his life or personal liberty except according to procedure established by law (fair, just, and reasonable under Maneka Gandhi)." },
          { ref: "Arts. 32 & 226", title: "Constitutional Writ Remedies", text: "Empowers Supreme Court and High Courts to issue Habeas Corpus, Mandamus, Prohibition, Quo Warranto, and Certiorari." },
        ],
      },
    ],
  },
  {
    domain_id: "civil-law",
    folder_title: "Civil Law",
    accent: "sky",
    description: "Code of Civil Procedure 1908, Indian Contract Act 1872, Specific Relief Act 1963 & Torts.",
    source_label: "India Code — Code of Civil Procedure, 1908",
    source_url: "https://www.indiacode.nic.in/handle/123456789/2191",
    volumes: [
      {
        id: "cpc-1908",
        short_name: "CPC 1908",
        full_name: "Code of Civil Procedure, 1908",
        year: 1908,
        status: "In Force",
        official_url: "https://www.indiacode.nic.in/handle/123456789/2191",
        summary: "Governs civil court jurisdiction (Sec. 9), Res Judicata (Sec. 11), temporary injunctions (Order XXXIX) & execution.",
        key_provisions: [
          { ref: "Section 11", title: "Res Judicata", text: "Bars re-litigation of matters directly and substantially decided finally by a competent former court." },
          { ref: "Order XXXIX Rules 1-2", title: "Temporary Injunctions", text: "Requires prima facie case, balance of convenience, and irreparable injury not compensable in money." },
        ],
      },
      {
        id: "ica-1872",
        short_name: "Contract Act 1872",
        full_name: "Indian Contract Act, 1872",
        year: 1872,
        status: "In Force",
        official_url: "https://www.indiacode.nic.in/handle/123456789/2182",
        summary: "Defines valid agreements, free consent, frustration (Sec. 56), and compensatory damages (Secs. 73-74).",
        key_provisions: [
          { ref: "Section 56", title: "Frustration of Contract", text: "Discharges contractual obligations when supervening impossibility destroys the foundation of performance." },
          { ref: "Section 73", title: "Damages for Breach", text: "Covers natural and contemplated losses excluding remote/indirect damages." },
        ],
      },
    ],
  },
  {
    domain_id: "administrative-law",
    folder_title: "Administrative Law",
    accent: "indigo",
    description: "Natural justice, delegated legislation limits, Ombudsman/Lokpal & judicial review.",
    source_label: "India Code — Lokpal and Lokayuktas Act, 2013",
    source_url: "https://www.indiacode.nic.in/handle/123456789/2130",
    volumes: [
      {
        id: "lokpal-2013",
        short_name: "Lokpal Act 2013",
        full_name: "Lokpal and Lokayuktas Act, 2013",
        year: 2013,
        status: "In Force",
        official_url: "https://www.indiacode.nic.in/handle/123456789/2130",
        summary: "Anti-corruption Ombudsman accountability paired with Audi Alteram Partem & Bias safeguards.",
        key_provisions: [
          { ref: "Audi Alteram Partem", title: "Fair Hearing & Reasoned Orders", text: "Mandatory prior notice, disclosure, hearing & speaking orders before civil consequences." },
        ],
      },
    ],
  },
  {
    domain_id: "jurisprudence",
    folder_title: "Jurisprudence",
    accent: "fuchsia",
    description: "Analytical Positivism, Natural Law, Hohfeldian Jural Relations & Precedent Theory.",
    source_label: "Supreme Court Art. 141 — Minerva Mills & Bengal Immunity",
    source_url: "https://indiankanoon.org/doc/1939993/",
    volumes: [
      {
        id: "juris-canon",
        short_name: "Jurisprudence Canons",
        full_name: "Analytical & Constitutional Jurisprudence Compendium",
        year: 1950,
        status: "Academic Canon",
        official_url: "https://indiankanoon.org/doc/1305415/",
        summary: "Hart's Rule of Recognition, Kelsen's Grundnorm, Pound's Social Engineering & Hohfeldian Jural Grid.",
        key_provisions: [
          { ref: "Hohfeld Grid", title: "Jural Correlatives", text: "Right ↔ Duty | Privilege ↔ No-right | Power ↔ Liability | Immunity ↔ Disability." },
        ],
      },
    ],
  },
  {
    domain_id: "law-structures",
    folder_title: "Various Law Structures",
    accent: "emerald",
    description: "Unified Judicial Hierarchy, Statutory Tribunals, Mediation Act 2023 & Arbitration Act 1996.",
    source_label: "India Code — Legal Services Authorities Act, 1987",
    source_url: "https://www.indiacode.nic.in/handle/123456789/1908",
    volumes: [
      {
        id: "mediation-2023",
        short_name: "Mediation Act 2023",
        full_name: "The Mediation Act, 2023 & Arbitration Act, 1996",
        year: 2023,
        status: "In Force",
        official_url: "https://www.indiacode.nic.in/handle/123456789/2157",
        summary: "Institutional, court-annexed & online mediation granting decree status to settlements (Sec. 27) alongside ADR awards.",
        key_provisions: [
          { ref: "Mediation Sec. 27", title: "Decree-Equivalent Enforcement", text: "Authenticated mediated settlement agreements enforce as binding civil court decrees." },
        ],
      },
    ],
  },
  {
    domain_id: "family-law",
    folder_title: "Family Law",
    accent: "rose",
    description: "Hindu Marriage Act 1955, Hindu Succession Act 1956, Special Marriage Act & Maintenance.",
    source_label: "India Code — Hindu Marriage Act, 1955",
    source_url: "https://www.indiacode.nic.in/handle/123456789/1592",
    volumes: [
      {
        id: "hma-hsa",
        short_name: "HMA 1955 & HSA 1956",
        full_name: "Hindu Marriage Act, 1955 & Hindu Succession Act, 1956",
        year: 1955,
        status: "In Force",
        official_url: "https://www.indiacode.nic.in/handle/123456789/1630",
        summary: "Matrimonial remedies, mutual consent, equal daughter coparcenary by birth (Sec. 6 HSA) & absolute estate (Sec. 14).",
        key_provisions: [
          { ref: "HSA Sec. 6", title: "Daughter Coparcenary", text: "Equal birthright coparcenary share irrespective of father's survival on 9.9.2005 (Vineeta Sharma)." },
        ],
      },
    ],
  },
  {
    domain_id: "property-real-estate",
    folder_title: "Property & Real Estate Law",
    accent: "amber",
    description: "Transfer of Property Act 1882, RERA 2016, Registration Act & Easements.",
    source_label: "India Code — Transfer of Property Act, 1882",
    source_url: "https://www.indiacode.nic.in/handle/123456789/2338",
    volumes: [
      {
        id: "tpa-rera",
        short_name: "TPA 1882 & RERA 2016",
        full_name: "Transfer of Property Act, 1882 & RERA Act, 2016",
        year: 1882,
        status: "In Force",
        official_url: "https://www.indiacode.nic.in/handle/123456789/2159",
        summary: "Lis Pendens (Sec. 52), Mortgages & Redemption (Sec. 60), 70% Escrow Mandate & RERA allottee refund/interest rights.",
        key_provisions: [
          { ref: "TPA Sec. 52", title: "Lis Pendens", text: "Pendente lite property transfers remain subservient to ultimate court decree." },
        ],
      },
    ],
  },
  {
    domain_id: "labour-employment",
    folder_title: "Labour & Employment Law",
    accent: "teal",
    description: "Four Consolidated Labour Codes, POSH Act 2013 & Workplace Social Security.",
    source_label: "Ministry of Labour — Four Labour Codes Compendium",
    source_url: "https://www.labour.gov.in/labour-codes",
    volumes: [
      {
        id: "labour-codes",
        short_name: "4 Labour Codes & POSH",
        full_name: "Consolidated Labour Codes & POSH Act, 2013",
        year: 2020,
        status: "Enacted",
        official_url: "https://www.indiacode.nic.in/handle/123456789/2104",
        summary: "Uniform 50% Wage rule, 300-worker Standing Orders threshold, gig worker recognition & mandatory POSH Internal Committees.",
        key_provisions: [
          { ref: "POSH Sec. 4", title: "Internal Committee", text: "Mandatory for every workplace with 10 or more employees across physical & virtual settings." },
        ],
      },
    ],
  },
  {
    domain_id: "ip-law",
    folder_title: "Intellectual Property (IP) Law",
    accent: "violet",
    description: "Patents Act 1970, Trade Marks Act 1999, Copyright Act 1957 & GI Protection.",
    source_label: "India Code — Patents Act 1970, TM 1999 & Copyright 1957",
    source_url: "https://www.indiacode.nic.in/handle/123456789/1392",
    volumes: [
      {
        id: "ip-statutes",
        short_name: "Patents, TM & Copyright",
        full_name: "Patents Act 1970, Trade Marks Act 1999 & Copyright Act 1957",
        year: 1970,
        status: "In Force",
        official_url: "https://www.indiacode.nic.in/handle/123456789/1993",
        summary: "Sec. 3(d) therapeutic efficacy threshold, Compulsory Licensing (Sec. 84), Passing Off vs Infringement & Fair Dealing.",
        key_provisions: [
          { ref: "Patents Sec. 3(d)", title: "Anti-Evergreening Rule", text: "Derivatives of known medicines require enhanced therapeutic efficacy (Novartis AG)." },
        ],
      },
    ],
  },
  {
    domain_id: "tax-law",
    folder_title: "Tax Law",
    accent: "emerald",
    description: "Income Tax Act 1961, CGST/IGST Acts 2017, GAAR & Constitutional Fiscal Federalism.",
    source_label: "India Code — Income-tax Act 1961 & CGST Act 2017",
    source_url: "https://www.indiacode.nic.in/handle/123456789/2435",
    volumes: [
      {
        id: "tax-statutes",
        short_name: "Income Tax & GST Acts",
        full_name: "Income-tax Act, 1961 & CGST / IGST Acts, 2017",
        year: 1961,
        status: "In Force",
        official_url: "https://www.indiacode.nic.in/handle/123456789/15689",
        summary: "Art. 265 no tax without statute, Art. 246A GST competence, Sec. 148A reassessment hearings & Input Tax Credit.",
        key_provisions: [
          { ref: "Art. 265 & 246A", title: "Constitutional Tax Base", text: "Taxation demands legislative authority; GST operates via cooperative federalism (Mohit Minerals)." },
        ],
      },
    ],
  },
  {
    domain_id: "banking-finance-ibc",
    folder_title: "Banking, Finance & Bankruptcy Law",
    accent: "sky",
    description: "Insolvency & Bankruptcy Code 2016, SARFAESI Act 2002 & Negotiable Instruments Act.",
    source_label: "IBBI Legal Framework — IBC 2016",
    source_url: "https://ibbi.gov.in/legal-framework/act",
    volumes: [
      {
        id: "ibc-sarfaesi",
        short_name: "IBC 2016 & SARFAESI",
        full_name: "Insolvency & Bankruptcy Code 2016 & SARFAESI Act 2002",
        year: 2016,
        status: "In Force",
        official_url: "https://www.indiacode.nic.in/handle/123456789/2006",
        summary: "Sec. 14 Moratorium, CoC commercial wisdom, Clean Slate approval (Sec. 31), Sec. 53 Waterfall & SARFAESI DRT enforcement.",
        key_provisions: [
          { ref: "IBC Sec. 14 & 53", title: "Moratorium & Waterfall", text: "Protects corporate debtor value during CIRP and ranks creditor liquidation payouts." },
        ],
      },
    ],
  },
  {
    domain_id: "cyber-data-privacy",
    folder_title: "Cyber & Data Privacy Law",
    accent: "cyan",
    description: "DPDP Act 2023, Information Technology Act 2000 Sec. 79 Safe Harbour & Privacy Rights.",
    source_label: "MeitY — DPDP Act 2023",
    source_url: "https://www.meity.gov.in/content/digital-personal-data-protection-act-2023",
    volumes: [
      {
        id: "dpdp-2023",
        short_name: "DPDP Act 2023",
        full_name: "Digital Personal Data Protection Act, 2023 & IT Act Sec. 79",
        year: 2023,
        status: "Enacted",
        official_url: "https://www.indiacode.nic.in/handle/123456789/1999",
        summary: "Consent standards (Sec. 6), Child safety (Sec. 9), DPBI ₹250 Cr penalties & Shreya Singhal safe harbour framework.",
        key_provisions: [
          { ref: "DPDP Sec. 6 & 9", title: "Consent & Child Safety", text: "Requires unambiguous affirmative consent and prohibits targeted behavioural profiling of children." },
        ],
      },
    ],
  },
  {
    domain_id: "media-entertainment",
    folder_title: "Media & Entertainment Law",
    accent: "pink",
    description: "Art. 19(1)(a)/(2), IT Digital Media Ethics Rules 2021, BNS Sec. 356 & Contempt Act.",
    source_label: "India Code — Cinematograph Act & Contempt Act",
    source_url: "https://www.indiacode.nic.in/handle/123456789/1553",
    volumes: [
      {
        id: "media-rules",
        short_name: "IT Rules 2021 & Media",
        full_name: "IT Digital Media Ethics Rules 2021 & Cinematograph Act",
        year: 2021,
        status: "In Force",
        official_url: "https://www.indiacode.nic.in/handle/123456789/1628",
        summary: "Prior restraint bar, 3-tier OTT grievance architecture, John Doe anti-piracy orders & BNS 356 defamation.",
        key_provisions: [
          { ref: "IT Rules Part III", title: "OTT Ethics Tiers", text: "Publisher Grievance Officer → Retired-Judge Self-Regulatory Body → MIB Oversight." },
        ],
      },
    ],
  },
  {
    domain_id: "health-medical",
    folder_title: "Health & Medical Law",
    accent: "teal",
    description: "MTP Act (2021), Mental Healthcare Act 2017, THOA 1994 & Clinical Negligence Standards.",
    source_label: "India Code — Mental Healthcare Act 2017 & MTP Act",
    source_url: "https://www.indiacode.nic.in/handle/123456789/2249",
    volumes: [
      {
        id: "health-statutes",
        short_name: "MTP & Mental Health",
        full_name: "MTP Act (2021) & Mental Healthcare Act, 2017",
        year: 2017,
        status: "In Force",
        official_url: "https://www.indiacode.nic.in/bitstream/123456789/6832/1/mtp-act-1971.pdf",
        summary: "Informed consent (Samira Kohli), Living Wills (Common Cause), equal 24-week MTP access & emergency stabilization duty.",
        key_provisions: [
          { ref: "Mental Health Sec. 115", title: "Care Over Criminalization", text: "Presumes severe stress in suicide attempts to guarantee clinical care instead of prosecution." },
        ],
      },
    ],
  },
  {
    domain_id: "international-law",
    folder_title: "International Law",
    accent: "indigo",
    description: "ICJ Statute Art. 38, Vienna Convention on Law of Treaties (VCLT 1969), UNCLOS & VCDR.",
    source_label: "UN Treaty Collection — VCLT 1969",
    source_url: "https://legal.un.org/ilc/texts/instruments/english/conventions/1_1_1969.pdf",
    volumes: [
      {
        id: "intl-treaties",
        short_name: "ICJ, VCLT & UNCLOS",
        full_name: "ICJ Statute, VCLT 1969 & UNCLOS 1982",
        year: 1969,
        status: "International Treaties",
        official_url: "https://www.icj-cij.org/statute",
        summary: "Formal sources, Jus Cogens (Art. 53 VCLT), Diplomatic Inviolability & Maritime Jurisdictional Zones.",
        key_provisions: [
          { ref: "ICJ Art. 38 & VCLT 53", title: "Sources & Jus Cogens", text: "Treaties, State Practice + Opinio Juris custom, and non-derogable peremptory norms." },
        ],
      },
    ],
  },
];

const STORAGE_REVISION_MASTERED_KEY = "trana_study_revision_mastered_v1";

export function getRevisionMasteredMap(): Record<string, string[]> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_REVISION_MASTERED_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function toggleRevisionMastered(
  domainId: string,
  cardKey: string
): Record<string, string[]> {
  const current = getRevisionMasteredMap();
  const list = new Set(current[domainId] || []);
  if (list.has(cardKey)) {
    list.delete(cardKey);
  } else {
    list.add(cardKey);
  }
  const updated = { ...current, [domainId]: Array.from(list) };
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_REVISION_MASTERED_KEY, JSON.stringify(updated));
    } catch {}
  }
  return updated;
}

export async function fetchLibraryDomainFolders(): Promise<LibraryDomainFolder[]> {
  try {
    const res = await fetch(`${API_URL}/api/legal/library/folders`);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.folders) && data.folders.length >= 10) {
        return (data.folders as LibraryDomainFolder[]).map((folder) => {
          const seedFolder = SEED_LIBRARY_DOMAIN_FOLDERS.find((f) => f.domain_id === folder.domain_id);
          const safeFolderSrc =
            isGenericRootUrl(folder.source_url) && seedFolder
              ? { label: seedFolder.source_label, url: seedFolder.source_url }
              : { label: folder.source_label, url: folder.source_url };
          return {
            ...folder,
            source_label: safeFolderSrc.label,
            source_url: safeFolderSrc.url,
            volumes: (folder.volumes || []).map((vol) => {
              if (!isGenericRootUrl(vol.official_url)) return vol;
              const resolved = resolveTopicSource(
                `${vol.full_name} ${vol.short_name}`,
                folder.domain_id
              );
              return { ...vol, official_url: resolved.url };
            }),
          };
        });
      }
    }
  } catch (err) {
    console.warn("Using offline Legal Library domain folders:", err);
  }
  return SEED_LIBRARY_DOMAIN_FOLDERS;
}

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

const TOPIC_SOURCE_RULES: Array<[string, string, string]> = [
  ["bnss", "India Code — Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023", "https://www.indiacode.nic.in/handle/123456789/21809"],
  ["bharatiya nagarik", "India Code — Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023", "https://www.indiacode.nic.in/handle/123456789/21809"],
  ["bsa", "India Code — Bharatiya Sakshya Adhiniyam (BSA), 2023", "https://www.indiacode.nic.in/handle/123456789/21810"],
  ["bharatiya sakshya", "India Code — Bharatiya Sakshya Adhiniyam (BSA), 2023", "https://www.indiacode.nic.in/handle/123456789/21810"],
  ["bns", "India Code — Bharatiya Nyaya Sanhita (BNS), 2023", "https://www.indiacode.nic.in/handle/123456789/21808"],
  ["bharatiya nyaya", "India Code — Bharatiya Nyaya Sanhita (BNS), 2023", "https://www.indiacode.nic.in/handle/123456789/21808"],
  ["ipc", "India Code — Indian Penal Code, 1860", "https://www.indiacode.nic.in/handle/123456789/2263"],
  ["crpc", "India Code — Code of Criminal Procedure, 1973", "https://www.indiacode.nic.in/handle/123456789/1611"],
  ["pocso", "India Code — POCSO Act, 2012", "https://www.indiacode.nic.in/handle/123456789/2079"],
  ["ndps", "India Code — NDPS Act, 1985", "https://www.indiacode.nic.in/handle/123456789/1792"],
  ["constitution", "Legislative Dept. — Constitution of India", "https://legislative.gov.in/constitution-of-india/"],
  ["fundamental rights", "Legislative Dept. — Constitution of India", "https://legislative.gov.in/constitution-of-india/"],
  ["writ jurisdiction", "Legislative Dept. — Constitution of India (Arts. 32 & 226)", "https://legislative.gov.in/constitution-of-india/"],
  ["art. ", "Legislative Dept. — Constitution of India", "https://legislative.gov.in/constitution-of-india/"],
  ["article ", "Legislative Dept. — Constitution of India", "https://legislative.gov.in/constitution-of-india/"],
  ["cpc", "India Code — Code of Civil Procedure, 1908", "https://www.indiacode.nic.in/handle/123456789/2191"],
  ["contract", "India Code — Indian Contract Act, 1872", "https://www.indiacode.nic.in/handle/123456789/2182"],
  ["specific relief", "India Code — Specific Relief Act, 1963", "https://www.indiacode.nic.in/handle/123456789/1601"],
  ["torts", "M.C. Mehta v. Union of India — Absolute Liability", "https://indiankanoon.org/doc/1486949/"],
  ["lokpal", "India Code — Lokpal and Lokayuktas Act, 2013", "https://www.indiacode.nic.in/handle/123456789/2130"],
  ["natural justice", "A.K. Kraipak v. Union of India — Natural Justice", "https://indiankanoon.org/doc/639803/"],
  ["judicial review", "Kesavananda Bharati v. State of Kerala (1973)", "https://indiankanoon.org/doc/257876/"],
  ["delegated legislation", "Legislative Dept. — Constitution of India", "https://legislative.gov.in/constitution-of-india/"],
  ["hohfeld", "Minerva Mills Ltd. v. Union of India — Jurisprudence", "https://indiankanoon.org/doc/1939993/"],
  ["positivism", "Minerva Mills Ltd. v. Union of India — Jurisprudence", "https://indiankanoon.org/doc/1939993/"],
  ["pure theory", "Minerva Mills Ltd. v. Union of India — Jurisprudence", "https://indiankanoon.org/doc/1939993/"],
  ["stare decisis", "Bengal Immunity Co. Ltd. v. State of Bihar — Art. 141", "https://indiankanoon.org/doc/1305415/"],
  ["mediation", "India Code — The Mediation Act, 2023", "https://www.indiacode.nic.in/handle/123456789/2157"],
  ["arbitration", "India Code — Arbitration & Conciliation Act, 1996", "https://www.indiacode.nic.in/handle/123456789/1978"],
  ["lok adalat", "India Code — Legal Services Authorities Act, 1987", "https://www.indiacode.nic.in/handle/123456789/1908"],
  ["legal services", "India Code — Legal Services Authorities Act, 1987", "https://www.indiacode.nic.in/handle/123456789/1908"],
  ["tribunal", "L. Chandra Kumar v. Union of India — Tribunals & Art. 226", "https://indiankanoon.org/doc/1152518/"],
  ["hindu succession", "India Code — Hindu Succession Act, 1956", "https://www.indiacode.nic.in/handle/123456789/1630"],
  ["hsa", "India Code — Hindu Succession Act, 1956", "https://www.indiacode.nic.in/handle/123456789/1630"],
  ["special marriage", "India Code — Special Marriage Act, 1954", "https://www.indiacode.nic.in/handle/123456789/1387"],
  ["hindu marriage", "India Code — Hindu Marriage Act, 1955", "https://www.indiacode.nic.in/handle/123456789/1592"],
  ["maintenance", "India Code — Hindu Marriage Act, 1955", "https://www.indiacode.nic.in/handle/123456789/1592"],
  ["rera", "India Code — RERA Act, 2016", "https://www.indiacode.nic.in/handle/123456789/2159"],
  ["transfer of property", "India Code — Transfer of Property Act, 1882", "https://www.indiacode.nic.in/handle/123456789/2338"],
  ["tpa", "India Code — Transfer of Property Act, 1882", "https://www.indiacode.nic.in/handle/123456789/2338"],
  ["code on wages", "India Code — Code on Wages, 2019", "https://www.indiacode.nic.in/handle/123456789/13631"],
  ["industrial relations", "India Code — Industrial Relations Code, 2020", "https://www.indiacode.nic.in/handle/123456789/15982"],
  ["posh", "India Code — POSH Act, 2013", "https://www.indiacode.nic.in/handle/123456789/2104"],
  ["patent", "India Code — The Patents Act, 1970", "https://www.indiacode.nic.in/handle/123456789/1392"],
  ["trade mark", "India Code — Trade Marks Act, 1999", "https://www.indiacode.nic.in/handle/123456789/1993"],
  ["copyright", "India Code — The Copyright Act, 1957", "https://www.indiacode.nic.in/handle/123456789/1363"],
  ["gst", "India Code — Central Goods & Services Tax Act, 2017", "https://www.indiacode.nic.in/handle/123456789/15689"],
  ["income tax", "India Code — Income-tax Act, 1961", "https://www.indiacode.nic.in/handle/123456789/2435"],
  ["tax", "India Code — Income-tax Act, 1961", "https://www.indiacode.nic.in/handle/123456789/2435"],
  ["sarfaesi", "India Code — SARFAESI Act, 2002", "https://www.indiacode.nic.in/handle/123456789/2006"],
  ["ni act", "India Code — Negotiable Instruments Act, 1881", "https://www.indiacode.nic.in/handle/123456789/2134"],
  ["ibc", "IBBI Legal Framework — IBC, 2016", "https://ibbi.gov.in/legal-framework/act"],
  ["dpdp", "MeitY — DPDP Act, 2023", "https://www.meity.gov.in/content/digital-personal-data-protection-act-2023"],
  ["it act", "India Code — Information Technology Act, 2000", "https://www.indiacode.nic.in/handle/123456789/1999"],
  ["contempt", "India Code — Contempt of Courts Act, 1971", "https://www.indiacode.nic.in/handle/123456789/1628"],
  ["defamation", "Subramanian Swamy v. Union of India — Defamation", "https://indiankanoon.org/doc/95255479/"],
  ["press freedom", "R. Rajagopal v. State of Tamil Nadu — Press Freedom", "https://indiankanoon.org/doc/501107/"],
  ["broadcast", "India Code — Cinematograph Act, 1952", "https://www.indiacode.nic.in/handle/123456789/1553"],
  ["mtp", "India Code — Medical Termination of Pregnancy Act, 1971 (PDF)", "https://www.indiacode.nic.in/bitstream/123456789/6832/1/mtp-act-1971.pdf"],
  ["mental healthcare", "India Code — Mental Healthcare Act, 2017", "https://www.indiacode.nic.in/handle/123456789/2249"],
  ["medical negligence", "Jacob Mathew v. State of Punjab — Medical Negligence", "https://indiankanoon.org/doc/871062/"],
  ["vclt", "UN Treaty Series — Vienna Convention on Law of Treaties (1969)", "https://legal.un.org/ilc/texts/instruments/english/conventions/1_1_1969.pdf"],
  ["vcdr", "UN Treaty Series — Vienna Convention on Diplomatic Relations (1961)", "https://legal.un.org/ilc/texts/instruments/english/conventions/9_1_1961.pdf"],
  ["unclos", "UN Division for Ocean Affairs — UNCLOS 1982 (PDF)", "https://www.un.org/depts/los/convention_agreements/texts/unclos/unclos_e.pdf"],
  ["icj", "International Court of Justice — Official Statute", "https://www.icj-cij.org/statute"],
];

export function resolveTopicSource(
  topicText: string | undefined | null,
  domainId: LawDomainId,
  domainSources?: DomainSourceRef[]
): DomainSourceRef {
  const norm = (topicText || "").toLowerCase();
  for (const [needle, label, url] of TOPIC_SOURCE_RULES) {
    if (norm.includes(needle)) {
      return { label, url };
    }
  }
  const fallbackList = domainSources && domainSources.length > 0 ? domainSources : DOMAIN_SOURCES_FALLBACK[domainId];
  return (
    fallbackList?.[0] || {
      label: "India Code — Bharatiya Nyaya Sanhita (BNS), 2023",
      url: "https://www.indiacode.nic.in/handle/123456789/21808",
    }
  );
}

function isGenericRootUrl(url?: string | null): boolean {
  if (!url) return true;
  try {
    const parsed = new URL(url);
    const h = parsed.hostname.toLowerCase();
    const p = parsed.pathname;
    if (h.includes("indiacode.nic.in") && (p === "/" || p === "")) return true;
    if (h.includes("sci.gov.in") && /^\/?(judgments\/?)?$/.test(p)) return true;
    if (h.includes("indiankanoon.org") && (p === "/" || p === "" || p.startsWith("/search"))) return true;
    if (h.includes("ibbi.gov.in") && (p === "/" || p === "")) return true;
    if (h.includes("meity.gov.in") && (p === "/" || p === "")) return true;
    if (h.includes("labour.gov.in") && (p === "/" || p === "")) return true;
    if (h.includes("mohfw.gov.in") && (p === "/" || p === "")) return true;
    if (h.includes("ipindia.gov.in") && (p === "/" || p === "")) return true;
    if (h.includes("incometaxindia.gov.in") && (p === "/" || p === "")) return true;
    if (h.includes("cbic.gov.in") && (p === "/" || p === "")) return true;
    if (h.includes("rbi.org.in") && (p === "/" || p === "")) return true;
    if (h.includes("mib.gov.in") && (p === "/" || p === "")) return true;
    if (h.includes("doj.gov.in") && (p === "/" || p === "")) return true;
    if (h.includes("nalsa.gov.in") && (p === "/" || p === "")) return true;
    if (h.includes("mohua.gov.in") && (p === "/" || p === "")) return true;
    if (h.includes("wcd.gov.in") && (p === "/" || p === "")) return true;
    if (h.includes("treaties.un.org") && (p === "/" || p === "")) return true;
    if (h.includes("icj-cij.org") && (p === "/" || p === "")) return true;
    return false;
  } catch {
    return true;
  }
}

function buildClientFallbackBundle(domainId: LawDomainId): DomainStudyBundle {
  const metaBase =
    STUDY_DOMAINS.find((d) => d.id === domainId) || STUDY_DOMAINS[0]!;
  const sources = DOMAIN_SOURCES_FALLBACK[domainId] || [];
  const meta: LawDomainMeta = { ...metaBase, sources };
  const primarySrc = sources[0] || {
    label: "India Code — Bharatiya Nyaya Sanhita (BNS), 2023",
    url: "https://www.indiacode.nic.in/handle/123456789/21808",
  };

  if (domainId === "criminal-law") {
    const crimJudgments: DomainJudgmentExtended[] = [
      {
        ...SEED_JUDGMENT_OF_THE_DAY,
        exam_application: "Cite directly for BNSS Section 479 one-third undertrial detention relief and Article 21 liberty.",
        source_label: "Supreme Court of India / Indian Kanoon (SMW (Crl) 4/2021)",
        source_url: "https://indiankanoon.org/doc/195024227/",
      },
      {
        id: "jotd-crim-arnesh-fb",
        case_name: "Arnesh Kumar v. State of Bihar",
        bench: "Supreme Court of India",
        citation: "(2014) 8 SCC 273",
        date: "2014",
        summary: "Addressed mechanical arrests in ≤7 year offences, establishing a mandatory checklist and notice before arrest.",
        legal_significance: "Codified into Section 35(3) BNSS 2023 requiring Notice of Appearance instead of automatic arrest.",
        exam_application: "Cite alongside Section 35 BNSS in arrest and remand challenges.",
        linked_sections: ["BNSS Sec. 35(3)", "CrPC Sec. 41A", "Constitution Art. 21"],
        source_label: "Supreme Court of India / Indian Kanoon",
        source_url: "https://indiankanoon.org/doc/2982624/",
      },
      {
        id: "jotd-crim-antil-fb",
        case_name: "Satender Kumar Antil v. CBI",
        bench: "Supreme Court of India (Kaul & Sundresh, JJ.)",
        citation: "(2022) 10 SCC 51",
        date: "2022",
        summary: "Structured bail guidelines into Categories A-D to prevent routine post-chargesheet custody.",
        legal_significance: "Mandates appearance/bail compliance where accused cooperated with investigation in Category A offences.",
        exam_application: "Essential authority for bail strategy and undertrial liberty.",
        linked_sections: ["BNSS Sec. 35", "BNSS Sec. 479", "BNSS Sec. 480"],
        source_label: "Supreme Court of India / Indian Kanoon",
        source_url: "https://indiankanoon.org/doc/157241280/",
      },
    ];
    const dq1Src = resolveTopicSource(
      `${SEED_DAILY_QUESTION.related_act} ${SEED_DAILY_QUESTION.applicable_section}`,
      domainId,
      sources
    );
    const dq1: DomainProblemExtended = {
      ...SEED_DAILY_QUESTION,
      hint: "Examine Section 479(1) Proviso 1 BNSS threshold for first-time offenders.",
      source_label: dq1Src.label,
      source_url: dq1Src.url,
    };
    return {
      domain: meta,
      sources,
      mcqs: SEED_STUDY_MCQS.map((m) => {
        const mSrc = resolveTopicSource(`${m.act} ${m.reference_section} ${m.topic}`, domainId, sources);
        return {
          ...m,
          source_label: mSrc.label,
          source_url: mSrc.url,
        };
      }),
      daily_question: dq1,
      daily_questions: [dq1],
      judgment: crimJudgments[0]!,
      judgments: crimJudgments,
      concepts: [],
      revision_guides: [],
    };
  }

  const seeded = CLIENT_DOMAIN_BUNDLES[domainId];
  if (seeded) {
    const dqList = (
      seeded.daily_questions ||
      (seeded.daily_question ? [seeded.daily_question] : [])
    ).map((q) => {
      const qSrc = resolveTopicSource(
        `${q.related_act} ${q.applicable_section} ${q.topic}`,
        domainId,
        sources
      );
      return {
        ...q,
        source_label: !isGenericRootUrl(q.source_url) && q.source_label ? q.source_label : qSrc.label,
        source_url: !isGenericRootUrl(q.source_url) ? q.source_url : qSrc.url,
      };
    });
    const jList = (
      seeded.judgments ||
      (seeded.judgment ? [seeded.judgment] : [])
    ).map((j) => {
      const jSrc = resolveTopicSource(
        `${j.case_name} ${j.linked_sections.join(" ")}`,
        domainId,
        sources
      );
      return {
        ...j,
        source_label: !isGenericRootUrl(j.source_url) && j.source_label ? j.source_label : jSrc.label,
        source_url: !isGenericRootUrl(j.source_url) ? j.source_url : jSrc.url,
      };
    });
    return {
      domain: meta,
      sources,
      ...seeded,
      mcqs: seeded.mcqs.map((m) => {
        const mSrc = resolveTopicSource(`${m.act} ${m.reference_section} ${m.topic}`, domainId, sources);
        return { ...m, source_label: mSrc.label, source_url: mSrc.url };
      }),
      concepts: seeded.concepts.map((c) => {
        const cSrc = resolveTopicSource(`${c.act_code} ${c.section_number} ${c.heading}`, domainId, sources);
        return { ...c, source_label: cSrc.label, source_url: cSrc.url };
      }),
      daily_questions: dqList,
      judgments: jList,
      revision_guides: seeded.revision_guides.map((g) => ({ ...g, sources })),
    };
  }

  const fallbackDq: DomainProblemExtended = {
    id: `dlq-${domainId}-fallback`,
    date: "2026-12-04",
    topic: `${meta.title} Practice Problem`,
    hint: `Check primary statute rules under ${meta.statutes[0] || meta.title}.`,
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
    source_label: primarySrc.label,
    source_url: primarySrc.url,
  };

  const fallbackJ: DomainJudgmentExtended = {
    id: `jotd-${domainId}-fallback`,
    case_name: `${meta.title} — Constitutional & Statutory Precedent`,
    bench: "Supreme Court of India",
    citation: "Landmark Authority",
    date: "Leading Ruling",
    summary: meta.tagline,
    legal_significance: `Establishes core doctrinal standards governing ${meta.statutes.join(", ")}.`,
    exam_application: `Cite alongside ${meta.statutes[0] || meta.title} when answering analytical questions.`,
    linked_sections: meta.statutes,
    source_label: primarySrc.label,
    source_url: primarySrc.url,
  };

  return {
    domain: meta,
    sources,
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
        source_label: primarySrc.label,
        source_url: primarySrc.url,
      },
    ],
    daily_question: fallbackDq,
    daily_questions: [fallbackDq],
    judgment: fallbackJ,
    judgments: [fallbackJ],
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
        source_label: primarySrc.label,
        source_url: primarySrc.url,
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
        sources,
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
        return (data.domains as LawDomainMeta[]).map((d) => {
          const fallbackSources = DOMAIN_SOURCES_FALLBACK[d.id] || [];
          const validApiSources = (d.sources || []).filter((s) => !isGenericRootUrl(s.url));
          return {
            ...d,
            sources: validApiSources.length > 0 ? validApiSources : fallbackSources,
          };
        });
      }
    }
  } catch (err) {
    console.warn("Using offline Study Domains directory:", err);
  }
  return STUDY_DOMAINS.map((d) => ({
    ...d,
    sources: DOMAIN_SOURCES_FALLBACK[d.id] || [],
  }));
}

export async function fetchDomainStudyBundle(
  domainId: LawDomainId
): Promise<DomainStudyBundle> {
  try {
    const res = await fetch(`${API_URL}/api/study/domains/${encodeURIComponent(domainId)}`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.domain) {
        const raw = data as DomainStudyBundle;
        const fallbackSources = DOMAIN_SOURCES_FALLBACK[domainId] || [];
        const validSources = (raw.sources || []).filter((s) => !isGenericRootUrl(s.url));
        const safeSources = validSources.length > 0 ? validSources : fallbackSources;
        return {
          ...raw,
          domain: { ...raw.domain, sources: safeSources },
          sources: safeSources,
          mcqs: (raw.mcqs || []).map((m) => {
            if (!isGenericRootUrl(m.source_url)) return m;
            const s = resolveTopicSource(`${m.act} ${m.reference_section} ${m.topic}`, domainId, safeSources);
            return { ...m, source_label: s.label, source_url: s.url };
          }),
          concepts: (raw.concepts || []).map((c) => {
            if (!isGenericRootUrl(c.source_url)) return c;
            const s = resolveTopicSource(`${c.act_code} ${c.section_number} ${c.heading}`, domainId, safeSources);
            return { ...c, source_label: s.label, source_url: s.url };
          }),
          daily_question: raw.daily_question && isGenericRootUrl(raw.daily_question.source_url)
            ? {
                ...raw.daily_question,
                ...(() => {
                  const s = resolveTopicSource(
                    `${raw.daily_question.related_act} ${raw.daily_question.applicable_section} ${raw.daily_question.topic}`,
                    domainId,
                    safeSources
                  );
                  return { source_label: s.label, source_url: s.url };
                })(),
              }
            : raw.daily_question,
          daily_questions: (raw.daily_questions || []).map((q) => {
            if (!isGenericRootUrl(q.source_url)) return q;
            const s = resolveTopicSource(`${q.related_act} ${q.applicable_section} ${q.topic}`, domainId, safeSources);
            return { ...q, source_label: s.label, source_url: s.url };
          }),
          judgments: (raw.judgments || []).map((j) => {
            if (!isGenericRootUrl(j.source_url)) return j;
            const s = resolveTopicSource(`${j.case_name} ${j.linked_sections.join(" ")}`, domainId, safeSources);
            return { ...j, source_label: s.label, source_url: s.url };
          }),
          revision_guides: (raw.revision_guides || []).map((g) => ({
            ...g,
            sources: (g.sources || []).filter((gs) => !isGenericRootUrl(gs.url)).length > 0
              ? (g.sources || []).filter((gs) => !isGenericRootUrl(gs.url))
              : safeSources,
          })),
        };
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
  const safeSources = DOMAIN_SOURCES_FALLBACK[domainId] || [];
  try {
    const res = await fetch(
      `${API_URL}/api/study/concept/${encodeURIComponent(domainId)}/${encodeURIComponent(conceptKey)}`
    );
    if (res.ok) {
      const data = await res.json();
      if (data?.concept) {
        const c = data.concept as DomainConceptDetail;
        if (!isGenericRootUrl(c.source_url)) return c;
        const resolved = resolveTopicSource(`${c.act_code} ${c.section_number} ${c.heading}`, domainId, safeSources);
        return { ...c, source_label: resolved.label, source_url: resolved.url };
      }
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
  const resolved = resolveTopicSource(conceptKey, domainId, safeSources);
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
    source_label: resolved.label,
    source_url: resolved.url,
  };
}
