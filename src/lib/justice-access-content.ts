export const INDIAN_STATES_AND_UTS = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh",
  "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry",
  "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
  "West Bengal",
] as const;

export const INCIDENT_CATEGORIES = [
  "Domestic violence",
  "Physical assault",
  "Sexual harassment",
  "Threats and intimidation",
  "Theft and robbery",
  "Cybercrime",
  "Missing person",
  "Other incident",
] as const;

export const SOS_QUICK_MESSAGES = [
  "I need help.",
  "I cannot speak right now.",
  "Please contact emergency services.",
  "I need someone to come to my location.",
  "I am not safe.",
  "Please contact my emergency contact.",
] as const;

export const OFFICIAL_JUSTICE_LINKS = {
  nalsa: "https://nalsa.gov.in/",
  nalsaFaq: "https://nalsa.gov.in/faqs/",
  nalsaLegalAid: "https://nalsa.gov.in/legal-aid/",
  lsms: "https://scourtapp.nic.in/LSMS_New/",
  digitalPolice: "https://digitalpolice.gov.in/DigitalPolice/portal",
  cyberCrime: "https://www.cybercrime.gov.in/",
  constitution: "https://www.indiacode.nic.in/bitstream/123456789/16124/1/the_constitution_of_india.pdf",
  bnss: "https://www.indiacode.nic.in/bitstream/123456789/20340/1/bnss%2C_2023.pdf",
  legalServicesAct: "https://upload.indiacode.nic.in/showfile?actid=AC_DH_62_1290_00001_00001_1562745383931&filename=the_legal_service_authorities_act%2C_1987.pdf&type=actfile",
  arneshKumar: "https://webapi.sci.gov.in/jonew/judis/41736.pdf",
  shafinJahan: "https://api.sci.gov.in/supremecourt/2017/19702/19702_2017_Judgement_08-Mar-2018.pdf",
  puttaswamy: "https://www.api.sci.gov.in/supremecourt/2012/35071/35071_2012_Judgement_24-Aug-2017.pdf",
  supremeCourtJudgments: "https://www.sci.gov.in/landmark-judgment-summaries/",
  emergency112: "https://112.gov.in/",
} as const;

export interface RightsScenario {
  id: string;
  title: string;
  summary: string;
  whatItMeans: string;
  rights: string[];
  nextSteps: string[];
  urgent: string;
  sources: { label: string; href: string }[];
}

export const RIGHTS_SCENARIOS: RightsScenario[] = [
  {
    id: "public-stop",
    title: "Police stop me in a public place",
    summary: "A stop or question alone does not tell you whether you are under arrest.",
    whatItMeans: "A brief question, a lawful direction, a requirement to attend as a witness, detention, and arrest are different situations. Ask calmly whether you are free to leave. If not, ask what legal basis applies.",
    rights: [
      "Do not obstruct a lawful direction. You can ask the officer to explain the reason for the stop.",
      "A witness attendance request under BNSS section 179 is made by a written order and has statutory limits for specified people.",
      "If you are not free to leave or are arrested, contact a trusted person and ask for a lawyer.",
    ],
    nextSteps: ["Stay calm and keep your hands visible.", "Ask whether the interaction is voluntary and whether you may leave.", "If safe, note the time, place, police station, and officer details afterward."],
    urgent: "If you feel in immediate danger, move toward a safer public place if possible and call 112.",
    sources: [
      { label: "BNSS sections 172 and 179 (official text)", href: OFFICIAL_JUSTICE_LINKS.bnss },
      { label: "Constitution of India (official text)", href: OFFICIAL_JUSTICE_LINKS.constitution },
    ],
  },
  {
    id: "hotel-couple",
    title: "Police question a couple staying together in a hotel",
    summary: "Being questioned does not by itself establish an offence or mean an arrest has happened.",
    whatItMeans: "Adults have constitutional interests in personal liberty, privacy, and choosing relationships. The legal position still depends on facts such as age, consent, a specific complaint, a lawful investigation, or a court order; this page cannot decide those facts.",
    rights: [
      "You may calmly ask whether you are free to leave and the reason for any direction or restraint.",
      "Do not assume that a hotel stay alone makes a person an accused, or that privacy prevents every lawful inquiry.",
      "If police say you are detained or arrested, ask for the legal basis and contact a lawyer or legal aid.",
    ],
    nextSteps: ["Avoid confrontation; ask for the officer's name and police station if safe.", "If both people are adults and safe, each can speak for themselves and seek counsel independently.", "Share private details only when needed and through an appropriate lawful process."],
    urgent: "If there is coercion, violence, or immediate danger, call 112 or move to a safe public place if possible.",
    sources: [
      { label: "Justice K.S. Puttaswamy v. Union of India (Supreme Court)", href: OFFICIAL_JUSTICE_LINKS.puttaswamy },
      { label: "Shafin Jahan v. Asokan K.M. (Supreme Court)", href: OFFICIAL_JUSTICE_LINKS.shafinJahan },
    ],
  },
  {
    id: "parents-call",
    title: "Police ask me to call my parents",
    summary: "A request to call family is not automatically a summons, detention, or arrest.",
    whatItMeans: "Ask whether the call is voluntary or part of a formal legal direction. BNSS section 179 concerns written orders requiring attendance of witnesses and sets limits for specified persons. If a person is arrested, BNSS section 48 requires information about the arrest and place of custody to be given to a nominated relative, friend, or other person.",
    rights: [
      "You can ask why the call is being requested and whether you are free to leave.",
      "A person who has been arrested may nominate someone to be informed; this safeguard does not make every family call compulsory.",
      "Different safeguards may apply to children and other vulnerable people. Seek help from a trusted adult or lawyer.",
    ],
    nextSteps: ["Ask for a written notice if police require you to attend as a witness.", "If you choose to call someone, use a person you trust.", "If you are not free to leave, ask whether you are detained or arrested and request legal help."],
    urgent: "For immediate danger, call 112. For free legal aid, call NALSA at 15100.",
    sources: [
      { label: "BNSS sections 36, 48 and 179 (official text)", href: OFFICIAL_JUSTICE_LINKS.bnss },
      { label: "Constitution of India, Article 22 (official text)", href: OFFICIAL_JUSTICE_LINKS.constitution },
    ],
  },
  {
    id: "threats",
    title: "An officer threatens or intimidates me",
    summary: "Prioritise physical safety. You do not need to challenge an officer in the moment to seek help later.",
    whatItMeans: "Threats, force, or pressure can raise serious legal and safety concerns. The right route depends on what happened and whether there is immediate risk. This guide does not make a finding about any person or incident.",
    rights: [
      "The Constitution protects life and personal liberty, and prohibits being compelled to testify against yourself as an accused person.",
      "If you are arrested, ask for the grounds, a lawyer, and for a nominated person to be informed.",
      "You may seek advice from a lawyer, legal aid authority, or an appropriate senior police or judicial authority when safe.",
    ],
    nextSteps: ["Leave for a safe place if you can do so safely; call 112 if there is immediate danger.", "When safe, write down what happened, when, where, and any witnesses; preserve messages or documents without putting yourself at risk.", "Contact a lawyer or NALSA 15100 for guidance about a complaint route."],
    urgent: "If you are currently at risk, call 112 or ask a trusted person nearby to call. Do not delay urgent medical care.",
    sources: [
      { label: "Constitution of India, Articles 20 and 21 (official text)", href: OFFICIAL_JUSTICE_LINKS.constitution },
      { label: "Arnesh Kumar v. State of Bihar (Supreme Court)", href: OFFICIAL_JUSTICE_LINKS.arneshKumar },
      { label: "BNSS sections 36–38 and 47–48 (official text)", href: OFFICIAL_JUSTICE_LINKS.bnss },
    ],
  },
  {
    id: "station",
    title: "I have been taken to a police station",
    summary: "Being at a station voluntarily and being held there are not the same thing.",
    whatItMeans: "You may be at a station to provide information, attend under a notice, or because you are detained or arrested. Ask directly and calmly whether you are free to leave. The facts and the legal basis matter; a station visit alone does not prove arrest.",
    rights: [
      "If police require your attendance as a witness, BNSS section 179 provides for a written order and limits who may be required to attend at a place other than their residence.",
      "If you are arrested, grounds must be communicated and you may consult a lawyer of your choice.",
      "If you are under 18, ask for a parent, guardian, or appropriate child-protection support; child-specific law applies.",
    ],
    nextSteps: ["Ask: ‘Am I free to leave? If not, am I detained or arrested, and on what legal basis?’", "Ask to contact a trusted person and a lawyer; call 15100 if you need legal aid.", "Do not sign blank pages. Read any document and ask for an explanation or translation before signing."],
    urgent: "If you fear immediate harm, clearly ask for urgent medical help and for your nominated person or lawyer to be contacted. Call 112 if you can safely do so.",
    sources: [
      { label: "BNSS sections 38, 47, 48, 58 and 179 (official text)", href: OFFICIAL_JUSTICE_LINKS.bnss },
      { label: "Constitution of India, Article 22 (official text)", href: OFFICIAL_JUSTICE_LINKS.constitution },
      { label: "NALSA legal aid helpline information", href: OFFICIAL_JUSTICE_LINKS.nalsaFaq },
    ],
  },
  {
    id: "arrest",
    title: "I am detained or arrested",
    summary: "Questioning, being asked to attend, detention, and arrest have different legal consequences.",
    whatItMeans: "If you are not free to leave, ask the officer to state the legal basis. An arrest triggers specific constitutional and BNSS safeguards. The exact rules can vary with the law involved, the circumstances, and court orders.",
    rights: [
      "On arrest, ask to be told the grounds; the Constitution also protects the right to consult and be defended by a lawyer.",
      "You may meet an advocate of your choice during interrogation (BNSS section 38), though not throughout the entire interrogation.",
      "Police must inform a person you nominate about the arrest and place of custody (BNSS section 48).",
      "An arrested person must be produced before a Magistrate within 24 hours, excluding necessary journey time; further custody requires lawful authority (Constitution Article 22(2), BNSS section 58).",
    ],
    nextSteps: ["Ask for the grounds of arrest and the arrest memo; tell police whom to inform.", "Ask to contact a lawyer. If you cannot afford one, call NALSA 15100 or ask for legal aid at the court/police station.", "Tell the officer and Magistrate about injury, illness, medication, disability, or interpretation needs."],
    urgent: "If anyone is in immediate danger or needs urgent medical care, ask for emergency help and call 112 where possible.",
    sources: [
      { label: "Constitution of India, Articles 20 and 22 (official text)", href: OFFICIAL_JUSTICE_LINKS.constitution },
      { label: "BNSS sections 35–38, 47–48, 56–58 (official text)", href: OFFICIAL_JUSTICE_LINKS.bnss },
      { label: "Arnesh Kumar v. State of Bihar (Supreme Court)", href: OFFICIAL_JUSTICE_LINKS.arneshKumar },
    ],
  },
  {
    id: "statement",
    title: "I am asked to give a statement",
    summary: "Find out whether you are a witness, complainant, or accused, and what document is being recorded.",
    whatItMeans: "Police can examine people acquainted with case facts under BNSS section 180. BNSS section 181 governs statements made to police during investigation and restricts their use/signature. A statement, complaint, FIR, and confession are different documents with different legal effects.",
    rights: [
      "Ask who is recording the statement, in what capacity, and whether you may read it in a language you understand.",
      "Do not sign a blank or inaccurate document. Ask that errors be corrected and seek legal advice if unsure.",
      "Article 20(3) protects an accused person from being compelled to be a witness against themselves; it is not a blanket rule for every person asked questions.",
    ],
    nextSteps: ["Read the full document before signing anything and request a copy where legally available.", "Ask for an interpreter or accessible communication if needed.", "If you are accused or feel pressured, pause to request a lawyer or legal aid."],
    urgent: "If you are being threatened or cannot safely leave, ask if you are under arrest and for a lawyer or nominated person to be contacted.",
    sources: [
      { label: "BNSS sections 180–183 (official text)", href: OFFICIAL_JUSTICE_LINKS.bnss },
      { label: "Constitution of India, Article 20(3) (official text)", href: OFFICIAL_JUSTICE_LINKS.constitution },
      { label: "Bharatiya Sakshya Adhiniyam and other Acts on India Code", href: "https://www.indiacode.nic.in/" },
    ],
  },
  {
    id: "lawyer",
    title: "I need a lawyer or legal representation",
    summary: "You can ask for a lawyer; free legal aid may be available through the legal services authorities.",
    whatItMeans: "The Constitution protects an arrested person's right to consult and be defended by a legal practitioner of their choice. BNSS section 38 specifically provides a right for an arrested person to meet an advocate of choice during interrogation, though not throughout it. Eligibility for free legal services is determined by the competent authority under the Legal Services Authorities Act.",
    rights: [
      "Ask for an advocate of your choice or contact a trusted person who can help you reach one.",
      "If you cannot afford a lawyer, call NALSA's toll-free legal aid helpline at 15100.",
      "You may ask the relevant DLSA, SLSA, High Court Legal Services Committee, or other competent institution about applying for aid.",
    ],
    nextSteps: ["Call 15100 and explain the district, type of matter, and any urgent court or police deadline.", "Use TRANA's existing Find a Legal Professional tool if you want a private consultation; fees are agreed directly with the advocate.", "Keep notices, case numbers, and hearing dates available when seeking help."],
    urgent: "If you are in custody, say clearly that you want to contact a lawyer and nominate a person to be informed.",
    sources: [
      { label: "Constitution of India, Article 22 (official text)", href: OFFICIAL_JUSTICE_LINKS.constitution },
      { label: "BNSS section 38 (official text)", href: OFFICIAL_JUSTICE_LINKS.bnss },
      { label: "Legal Services Authorities Act, 1987 (official text)", href: OFFICIAL_JUSTICE_LINKS.legalServicesAct },
      { label: "NALSA FAQ and helpline", href: OFFICIAL_JUSTICE_LINKS.nalsaFaq },
    ],
  },
];

export const QUICK_ASSIST_MESSAGES = [
  "I need help.",
  "I cannot speak right now.",
  "Please contact emergency services.",
  "I need someone to come to my location.",
  "I am not safe.",
  "Please contact my emergency contact.",
] as const;

export const VICTIM_SUPPORT_RESOURCES = [
  { label: "Emergency response", detail: "Call 112 if there is immediate danger.", href: "tel:112", action: "Call 112", kind: "emergency" },
  { label: "Women’s helpline", detail: "The National Cyber Crime Reporting Portal lists 181 as the women’s helpline; local availability can vary.", href: "tel:181", action: "Call 181", kind: "phone" },
  { label: "Cybercrime reporting", detail: "Use the Government of India portal for cybercrime; for financial cyber fraud, call 1930 promptly.", href: "https://www.cybercrime.gov.in/", action: "Open cybercrime portal", kind: "external" },
  { label: "Free legal aid", detail: "Call NALSA 15100 or find the appropriate State/District Legal Services Authority.", href: "tel:15100", action: "Call 15100", kind: "phone" },
] as const;
