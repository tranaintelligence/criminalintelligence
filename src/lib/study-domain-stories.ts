import type { LawDomainId } from "./student-study-domains";
import {
  getChapterIllustrations,
  type StoryIllustrationExample,
} from "./study-story-illustrations";

export type { StoryIllustrationExample };

export type StoryTheme =
  | "criminal_action"
  | "constitutional_writ"
  | "civil_contract"
  | "admin_bench"
  | "cyber_cloud"
  | "family_home"
  | "commerce_tax"
  | "global_treaty"
  | "reputation_speech";

export interface StorySceneFrame {
  id: number;
  chapterStage: string;
  headline: string;
  narrativeText: string;
  memoryHook: string;
  screenCaption: string;
  actorLeft: string;
  actorRight: string;
  speechLeft: string;
  speechRight: string;
  actionBadge: string;
  propLabel: string;
}

export interface RecallCheckpoint {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  memoryFormula: string;
}

export interface StorySyllabusChapter {
  id: string;
  number: number;
  title: string;
  statutesCovered: string;
  theme: StoryTheme;
  castLine: string;
  scenes: [StorySceneFrame, StorySceneFrame, StorySceneFrame];
  illustrations: StoryIllustrationExample[];
  recall: RecallCheckpoint;
}

export interface DomainStoryCourse {
  domainId: LawDomainId;
  courseTitle: string;
  overview: string;
  chapters: StorySyllabusChapter[];
}

function makeChapter(
  id: string,
  number: number,
  title: string,
  statutesCovered: string,
  theme: StoryTheme,
  castLine: string,
  s1: [string, string, string, string, string, string, string, string],
  s2: [string, string, string, string, string, string, string, string],
  s3: [string, string, string, string, string, string, string, string],
  recall: RecallCheckpoint
): StorySyllabusChapter {
  return {
    id,
    number,
    title,
    statutesCovered,
    theme,
    castLine,
    scenes: [
      {
        id: 0,
        chapterStage: "1. Story Hook",
        headline: s1[0],
        narrativeText: s1[1],
        memoryHook: s1[2],
        screenCaption: s1[1],
        actorLeft: s1[3],
        actorRight: s1[4],
        speechLeft: s1[5],
        speechRight: s1[6],
        actionBadge: "Scene 1 • Setup",
        propLabel: s1[7],
      },
      {
        id: 1,
        chapterStage: "2. Law in Action",
        headline: s2[0],
        narrativeText: s2[1],
        memoryHook: s2[2],
        screenCaption: s2[1],
        actorLeft: s2[3],
        actorRight: s2[4],
        speechLeft: s2[5],
        speechRight: s2[6],
        actionBadge: "Scene 2 • Legal Turning Point",
        propLabel: s2[7],
      },
      {
        id: 2,
        chapterStage: "3. Recall Rule",
        headline: s3[0],
        narrativeText: s3[1],
        memoryHook: s3[2],
        screenCaption: s3[1],
        actorLeft: s3[3],
        actorRight: s3[4],
        speechLeft: s3[5],
        speechRight: s3[6],
        actionBadge: "Scene 3 • Doctrine & Trick",
        propLabel: s3[7],
      },
    ],
    illustrations: getChapterIllustrations(id, title, statutesCovered),
    recall,
  };
}

// ═════════════════════════════════════════════════════════════════════════════
// ALL 16 LEGAL DOMAINS — COMPLETE ANIMATED STORY CURRICULUM
// ═════════════════════════════════════════════════════════════════════════════

const BASE_STORY_COURSES: Partial<Record<LawDomainId, DomainStoryCourse>> = {
  "criminal-law": {
    domainId: "criminal-law",
    courseTitle: "Complete Criminal Law Story Mastery (BNS • BNSS • BSA)",
    overview:
      "Master foundations of mens rea, homicide distinctions, property offences, arrest & bail safeguards, and digital proof across 4 interactive animated chapters.",
    chapters: [
      makeChapter(
        "crim-1",
        1,
        "Mens Rea, Mistake & General Exceptions",
        "BNS §§14–44 (Ch. III)",
        "criminal_action",
        "Cast: Constable Arjun & Officer Rao",
        [
          "Ordering a Mistaken Arrest Under Superior's Lawful Warrant",
          "Officer Rao shows Arjun a seemingly genuine signed Magistrate warrant and orders him to arrest Z. Arjun obeys in good faith without knowing the warrant is forged.",
          "Rule Hint: Actus non facit reum nisi mens sit rea (act + guilty mind).",
          "Officer Rao",
          "Constable Arjun",
          "Execute this signed court warrant on Z immediately!",
          "Sir, I believe in good faith it is a genuine order!",
          "Arrest Order",
        ],
        [
          "Mistake of Fact Excuses — Mistake of Law Never Excuses!",
          "When Z sues Arjun for wrongful confinement, Arjun proves he acted under genuine Mistake of Fact believing he was bound by law (BNS §14 / IPC §76).",
          "Statutory Anchor: BNS §14 covers Mistake of Fact ('bound by law'); Ignorance of Law (Ignorantia juris) is NO excuse!",
          "Arjun",
          "Judge",
          "I checked the stamp in good faith—it looked genuine!",
          "Did you act on a mistake of fact or a mistake of law?",
          "Good Faith Check",
        ],
        [
          "Complete Shield Under General Exceptions (BNS Ch. III)",
          "Because Arjun made an honest Mistake of Fact believing himself legally bound (and NOT a mistake about what the law says), BNS §14 acquits him cleanly!",
          "Memory Trick: Mistake of FACT = Protected (§14/17 BNS); Mistake of LAW = Guilt stands!",
          "Court Bench",
          "Arjun",
          "Honest mistake of fact under due care proved.",
          "Acquitted under BNS §14!",
          "BNS Ch. III Shield",
        ],
        {
          question:
            "A soldier fires upon a mob by order of his superior officer in conformity with military commands, believing in good faith the order is lawful. Which principle shields him under BNS Chapter III?",
          options: [
            "Ignorance of law excuses honest soldiers",
            "BNS Section 14 (Mistake of fact in good faith believing oneself bound by law)",
            "Privilege against self-incrimination",
            "Compounding of offences by consent",
          ],
          correctIndex: 1,
          explanation:
            "BNS Section 14 (former IPC Section 76) protects a person who does an act bound by law or believing in good faith by reason of a mistake of fact (not law) that they are bound by law.",
          memoryFormula: "Ch. III BNS = Fact Excuses (§14), Law Never Excuses + Necessity (§19) + Private Defence (§34–44)",
        }
      ),
      makeChapter(
        "crim-2",
        2,
        "Body Offences: Culpable Homicide vs. Murder",
        "BNS §§100, 101, 103, 105, 106",
        "criminal_action",
        "Cast: Assailant (A) & Victim (Z)",
        [
          "Two Very Different Strikes End in Fatality",
          "Scene A: Dev waits in ambush and drives a dagger directly into Ravi's heart. Scene B: After Ravi violently strikes Dev's elderly father first, Dev grabs a loose stick in sudden shock and strikes once.",
          "Spectrum Test: §100 (Genus Culpable Homicide) -> §101 (Aggravated Murder) vs §105 (Reduced Homicide).",
          "Ambush (Scene A)",
          "Sudden Fight (Scene B)",
          "Targeted heart ambush after waiting 2 hours!",
          "Lost self-control upon sudden grave provocation!",
          "Intent Spectrum",
        ],
        [
          "Applying the 4 Murder Clauses & 5 Exceptions",
          "In Scene A, driving a dagger into the chest satisfies Virsa Singh Clause 3 (intended injury sufficient in ordinary course of nature to cause death). In Scene B, Exception 1 (Grave & Sudden Provocation) activates!",
          "2023 Upgrade: BNS §103(2) adds Mob Lynching (5+ persons on caste/race/sex/language grounds); §106(2) adds strict Hit & Run without reporting!",
          "Clause 3 Test",
          "Exception 1",
          "Intended chest injury ordinarily causes death = Murder!",
          "Sudden provocation drops it to §105!",
          "Virsa Singh",
        ],
        [
          "Graduated Punishments From Negligence to Murder",
          "Scene A triggers Murder §103 (Death / Life); Scene B drops to Culpable Homicide §105; negligent driving without intent triggers §106(1) (5 yrs) or §106(2) Hit-and-Run (10 yrs).",
          "Memory Trick: Intent + Ordinarily Fatal = §103; Sudden Exception = §105; Rash Carelessness = §106!",
          "Sessions Bench",
          "Sentence Tier",
          "Intentional ambush = §103 Murder.",
          "Provoked = §105 | Negligent = §106!",
          "Homicide Ladder",
        ],
        {
          question:
            "A driver accidentally strikes a pedestrian due to rash speeding (no intention to kill) and immediately speeds away without informing police or a Magistrate. Which BNS provision applies post-1 July 2024?",
          options: [
            "BNS Section 103(1) (Murder)",
            "BNS Section 105 (Culpable homicide not amounting to murder)",
            "BNS Section 106(2) (Causing death by rash/negligent driving and escaping without reporting)",
            "BNS Section 115 (Voluntarily causing hurt)",
          ],
          correctIndex: 2,
          explanation:
            "BNS Section 106(2) imposes enhanced punishment (up to 10 years + fine) when a driver causes death by rash and negligent driving not amounting to culpable homicide and escapes without reporting to a police officer or Magistrate soon after the incident.",
          memoryFormula: "§101/103 Murder (Intent) > §105 Culpable Homicide (Exception) > §106(1) Negligence (5y) / §106(2) Hit-and-Run (10y)",
        }
      ),
      makeChapter(
        "crim-3",
        3,
        "Property Trio: Theft vs. Breach of Trust vs. Cheating",
        "BNS §§303, 308, 309, 316, 318",
        "commerce_tax",
        "Cast: Actor (Kabir) & Owner (Meera)",
        [
          "Three Ways Meera Can Lose Her ₹40,000 Watch",
          "Compare: (1) Kabir quietly pockets Meera's watch off her desk without asking; (2) Meera hands it for repair and Kabir sells it; (3) Kabir trades fake brass for her watch.",
          "Core Diagnostic Question: How did Kabir FIRST acquire possession of the watch?",
          "Kabir",
          "Meera's Watch",
          "Case 1: No consent | Case 2: Repaired | Case 3: Lied!",
          "Look closely at Consent at Moment Zero!",
          "Consent Test",
        ],
        [
          "Matching Consent at Moment Zero to the Right Section",
          "No Consent at all = Theft (§303). Lawful honest consent/entrustment first, dishonest selling later = Criminal Breach of Trust (§316). Consent tricked by deceit from Moment Zero = Cheating (§318)!",
          "Bonus Rules: Theft <₹5,000 by 1st-timer who restores property gets Community Service (§303(2)); Breach of Trust raised to 5 yrs (§316(2)).",
          "Consent Diagnostic",
          "BNS Section",
          "Zero consent -> §303 | Honest first -> §316",
          "Deceived at start -> §318!",
          "3-Way Matrix",
        ],
        [
          "Instant Property Classification Trick for Exams",
          "Also contrast: Fear of FUTURE harm = Extortion (§308); Fear of INSTANT hurt = Robbery (§309); 5+ Robbers = Dacoity (§310); Snatching = New §304 BNS!",
          "Memory Trick: Zero Consent = Theft; Entrusted = CBT; Tricked = Cheating; Instant Fear = Robbery!",
          "Bench Summary",
          "Exam Mastery",
          "Check consent + timing of dishonesty!",
          "All 6 property offences clear!",
          "Property Map",
        ],
        {
          question:
            "Ritu leaves her gold bracelet with a goldsmith to resize it. Two days later, the goldsmith dishonestly sells the bracelet to clear his gambling debt. What offence has he committed?",
          options: [
            "Theft under BNS Section 303",
            "Criminal Breach of Trust under BNS Section 316",
            "Cheating under BNS Section 318",
            "Extortion under BNS Section 308",
          ],
          correctIndex: 1,
          explanation:
            "Because Ritu lawfully and voluntarily entrusted the bracelet to the goldsmith (honest possession at the start) and he later dishonestly converted/sold it in violation of that trust, it is Criminal Breach of Trust under BNS §316 (former IPC §405/406).",
          memoryFormula: "No Consent = §303 Theft | Honest Entrustment First = §316 CBT | Lie First = §318 Cheating",
        }
      ),
      makeChapter(
        "crim-4",
        4,
        "Procedure & Proof: Zero FIR, §35 Notice, §479 Bail & BSA §63",
        "BNSS §§35, 173, 187, 479 & BSA §§57, 63",
        "criminal_action",
        "Cast: Traveller, Officer Rao & Trial Judge",
        [
          "From Night Train Theft to Courtroom Digital Evidence",
          "When Priya's bag is stolen across borders, she files a Zero FIR at the next station (BNSS §173). Next day, police serve Aman a §35 Notice instead of blindly arresting him for a ≤7-year charge.",
          "Citizen Shields: Zero FIR (§173), e-FIR (signed in 3 days), Notice of Appearance (§35).",
          "Officer Rao",
          "Priya / Aman",
          "Zero FIR logged at once; §35 Notice served!",
          "No territorial refusal & no arbitrary arrest!",
          "BNSS Shield",
        ],
        [
          "Custody, 1/3rd Undertrial Bail & Digital Admissibility",
          "Police remand stays capped at 15 days total across first 40/60 days (§187). Meanwhile, Ravi (a 1st-time undertrial detained for 1/3rd of his max 1-yr term) wins personal bond release under BNSS §479! In court, CCTV USB clips require a BSA §63(4) Hash Certificate (whereas original smartphones enter as Primary Evidence under BSA §57!).",
          "High-Yield Updates: 1/3rd first-timer undertrial bail (§479); Original device = Primary (§57) vs USB Copy = §63 Certificate!",
          "Jailer / Counsel",
          "Trial Court",
          "Ravi served 1/3rd! USB needs §63(4) Hash!",
          "Bond granted & CCTV verified!",
          "§479 + §63 BSA",
        ],
        [
          "Complete Procedural Timeline Locked In",
          "Remember the 1 July 2024 cutoff under BNS §358 / BNSS §531: pre-cutoff events continue under IPC/CrPC/IEA (except beneficial bail relief extended by SC).",
          "Memory Trick: 35=Notice, 173=Zero FIR, 187=15d Remand in 40/60d, 479=1/3rd Bail, 63 BSA=Hash Cert!",
          "Mastery Check",
          "2023 Trinity",
          "FIR -> Arrest -> Bail -> Evidence!",
          "Full BNS/BNSS/BSA pipeline mastered!",
          "Trial Pipeline",
        ],
        {
          question:
            "A first-time offender (never previously convicted) faces trial for an offence carrying 3 years maximum imprisonment and has stayed in jail as an undertrial for 12 months. Under BNSS Section 479, what applies?",
          options: [
            "He must wait 18 months (1/2 of maximum sentence) before seeking statutory release",
            "He is entitled to release on personal bond now because he completed 1/3rd (12 of 36 months)",
            "Jail Superintendent cannot file a bail plea on his behalf",
            "Bail is barred because the trial already started",
          ],
          correctIndex: 1,
          explanation:
            "Proviso 1 to BNSS Section 479(1) entitles a first-time undertrial offender to mandatory release on bond after undergoing detention for 1/3rd of the maximum period of imprisonment, and §479(3) directs the Jail Superintendent to move the Court.",
          memoryFormula: "BNSS Numbers: 35 (Notice) -> 173 (Zero FIR) -> 187 (Remand) -> 479 (1/3rd Bond) -> BSA 63 (USB Cert)",
        }
      ),
    ],
  },

  "constitutional-law": {
    domainId: "constitutional-law",
    courseTitle: "Constitutional Law Story Mastery (Art. 14–32 • Federalism • Basic Structure)",
    overview:
      "Learn how the Basic Structure doctrine, Golden Triangle (Arts. 14, 19, 21), Five Constitutional Writs, and Centre-State legislative supremacy work through animated landmark stories.",
    chapters: [
      makeChapter(
        "const-1",
        1,
        "Basic Structure Doctrine & Amendment Limits",
        "Constitution Art. 368 • Kesavananda Bharati (1973)",
        "constitutional_writ",
        "Cast: Parliament Counsel vs. Constitutional Bench",
        [
          "Can Parliament Rewrite the Constitution Without Any Limit?",
          "In 1973, Parliament asserts unlimited amending power under Article 368—claiming even fundamental rights, judicial review, or democracy could be erased via constitutional amendments.",
          "Conflict: Parliamentary Sovereignty vs. Constitutional Supremacy.",
          "State Counsel",
          "13-Judge Bench",
          "Article 368 lets us amend ANY Article cleanly!",
          "Can an 'amendment' destroy the Constitution's soul?",
          "Art. 368 Clash",
        ],
        [
          "The 7–6 Kesavananda Bharati Turning Point",
          "The 13-Judge Supreme Court rules: Yes, Parliament can amend any part including Fundamental Rights—HOWEVER, the word 'amend' cannot alter or destroy the Constitution's 'Basic Structure'!",
          "Pillars of Basic Structure: Supremacy of Constitution, Rule of Law, Judicial Review, Federalism, Secularism, Free & Fair Elections.",
          "Bench Ratio",
          "Basic Features",
          "You may renovate the house—not demolish its foundation!",
          "Judicial Review & Federalism protected!",
          "Basic Structure",
        ],
        [
          "Permanent Constitutional Shield (Minerva Mills 1980)",
          "Even Article 368(4)-(5) attempting to block judicial review over amendments was struck down in Minerva Mills—cementing Judicial Review as unamendable.",
          "Memory Trick: Amend YES, Destroy NO! Kesavananda (1973) created it; Minerva Mills (1980) barred Parliament from erasing judicial review.",
          "Supreme Court",
          "Constitution",
          "Limited amending power IS itself basic structure!",
          "Constitutional core preserved!",
          "Kesavananda Shield",
        ],
        {
          question:
            "Suppose Parliament passes a Constitutional Amendment under Article 368 declaring that High Courts and the Supreme Court can never review any future constitutional amendment on any ground. Under Minerva Mills & Kesavananda Bharati, what happens?",
          options: [
            "Valid, because Article 368 grants constituent power free from judicial review",
            "Valid once ratified by half the State Legislatures",
            "Void, because Judicial Review is an unamendable Basic Structure feature and Parliament cannot expand limited power into unlimited power",
            "Valid only during a Financial Emergency",
          ],
          correctIndex: 2,
          explanation:
            "In Kesavananda Bharati (1973) and Minerva Mills (1980), the Supreme Court held that limited amending power and judicial review belong to the Basic Structure, which cannot be abrogated under Article 368.",
          memoryFormula: "Art. 368 = Renovate Allowed, Demolish Forbidden (Kesavananda 1973 + Minerva Mills 1980)",
        }
      ),
      makeChapter(
        "const-2",
        2,
        "The Golden Triangle: Articles 14, 19 & 21",
        "Constitution Arts. 14, 19, 21 • Maneka Gandhi (1978)",
        "constitutional_writ",
        "Cast: Citizen Traveler (Maneka) & Passport Officer",
        [
          "Airport Passport Impounded With Zero Reasons",
          "Maneka prepares to fly abroad. Without prior notice or any written reasons, the Passport Authority impounds her passport citing 'public interest' under the Passport Act.",
          "Old Gopalan Fallacy (1950): Courts once treated Arts. 14, 19, 21 as watertight silos—any written 'law' sufficed!",
          "Passport Officer",
          "Maneka (Citizen)",
          "Section 10(3) says we can impound—no hearing needed!",
          "Can arbitrary silence snatch my freedom to travel?!",
          "Passport Seized",
        ],
        [
          "Linking Articles 14, 19 & 21 Into One Golden Triangle",
          "The Supreme Court overrules Gopalan! To deprive 'personal liberty' under Article 21, any 'procedure established by law' MUST pass Art. 14 (non-arbitrary), Art. 19 (reasonable), and Art. 21 (fair, just & reasonable)!",
          "Triple Test of Article 21: Not enough that Parliament passed a statute—the procedure MUST be 'right, just and fair', never fanciful or arbitrary.",
          "Art. 14 + 19 + 21",
          "Due Process",
          "All three rights interlock—procedure must be FAIR!",
          "Notice & post-decisional hearing mandatory!",
          "Golden Triangle",
        ],
        [
          "Privacy, Dignity & Proportionality Expansion",
          "This unlocked implied rights inside Art. 21: Right to Privacy (Puttaswamy 2017 tested via Legality + Legitimate Aim + Proportionality), Livelihood, Legal Aid, and Dignity.",
          "Memory Trick: Gopalan = Silos (Dead) | Maneka Gandhi = Golden Triangle (14+19+21 = Fair, Just & Reasonable Law).",
          "Supreme Court",
          "Art. 21 Heart",
          "Law + Procedure MUST be just, fair & reasonable!",
          "Liberty & Privacy protected!",
          "Maneka Rule",
        ],
        {
          question:
            "A statute allows authorities to freeze a citizen's digital identity strictly by internal executive circular without notice, legitimate state aim, or proportionality safeguards. Under Maneka Gandhi & Puttaswamy (2017), why does it fail Article 21?",
          options: [
            "Because Article 21 never protects foreign travel or privacy",
            "Because any curtailment of life/personal liberty/privacy must satisfy the Golden Triangle: backed by enacted law, legitimate aim, proportionality, and a fair, just, reasonable procedure",
            "Only State Legislatures can restrict personal liberty",
            "Citizens can only invoke Article 32 after 5 years",
          ],
          correctIndex: 1,
          explanation:
            "Post-Maneka Gandhi (1978) and K.S. Puttaswamy (2017), restricting Article 21 liberty/privacy requires enacted statute (not mere circular), legitimate state aim, proportionality, and non-arbitrary Art. 14/19 fairness.",
          memoryFormula: "Golden Triangle = Art. 14 (Non-Arbitrary) + Art. 19 (Reasonable) + Art. 21 (Fair/Just/Proportional)",
        }
      ),
      makeChapter(
        "const-3",
        3,
        "The Five Constitutional Writs (Art. 32 & 226)",
        "Constitution Arts. 32, 226",
        "constitutional_writ",
        "Cast: Petitioner & Constitutional Court Bench",
        [
          "Five Emergencies Reaching High Court & Supreme Court",
          "Picture 5 citizens arriving together: (1) Illegally locked friend, (2) Refused passport renewal clerk, (3) Lower Tribunal exceeding jurisdiction, (4) Unlawful lower order already passed, (5) Unqualified person holding public office.",
          "Forum Fact: SC Art. 32 covers Fundamental Rights ONLY; HC Art. 226 covers Fundamental Rights + ANY other legal right!",
          "5 Citizens",
          "Constitutional Bench",
          "Each of us has a different public injury!",
          "Pick the exact writ from our 5-tool kit!",
          "5 Writs Box",
        ],
        [
          "Matching Each Injury to Its Exact Writ Tool",
          "(1) Produce the detained body = Habeas Corpus. (2) Command public officer to do legal duty = Mandamus. (3) Halt pending Tribunal before overstepping = Prohibition. (4) Quash illegal order already passed = Certiorari. (5) Challenge unlawful public office holder = Quo Warranto.",
          "Classic Distinction: Prohibition STOPS an ongoing excess ('Prevention'); Certiorari QUASHES a finished bad order ('Cure').",
          "Habeas / Mandamus",
          "Prohibition / Certiorari",
          "Body = Habeas | Duty = Mandamus | Office = Quo Warranto",
          "Stop early = Prohibition | Quash past = Certiorari!",
          "Writs Decoder",
        ],
        [
          "Why Art. 226 Is Wider Than Art. 32",
          "Art. 32 is itself a Fundamental Right (Dr. Ambedkar's 'Heart & Soul'), yet High Court Art. 226 is WIDER in scope because it enforces ordinary statutory rights too—though discretionary!",
          "Memory Trick: HC (226) = Wider Subjects; SC (32) = Fundamental Right Itself!",
          "Writs Toolkit",
          "Justice Delivered",
          "Wrong body/duty/court/office matched cleanly!",
          "Art. 32 (FR) & Art. 226 (FR + Legal Rights)!",
          "Ambedkar's Heart",
        ],
        {
          question:
            "A statutory Licensing Authority finishes an inquiry violating natural justice and passes an illegal order revoking a citizen's trade licence. Which writ primarily QUASHES that completed unlawful order?",
          options: [
            "Habeas Corpus",
            "Quo Warranto",
            "Certiorari",
            "Mandamus alone",
          ],
          correctIndex: 2,
          explanation:
            "Certiorari is issued to quash a completed judicial or quasi-judicial order passed without jurisdiction, with error apparent on record, or in breach of natural justice (whereas Prohibition stops an ongoing proceeding before order).",
          memoryFormula: "Prohibition = Stop Ongoing | Certiorari = Quash Finished | Quo Warranto = Unqualified Office | Habeas = Body | Mandamus = Duty",
        }
      ),
      makeChapter(
        "const-4",
        4,
        "Federalism, Legislative Lists & Repugnancy (Art. 254)",
        "Constitution Art. 246, 254 • Seventh Schedule",
        "admin_bench",
        "Cast: Union Parliament & State Assembly",
        [
          "Both Centre and State Pass Laws Touching Education/Forests",
          "Seventh Schedule splits subjects into List I (Union), List II (State), and List III (Concurrent). A State passes an Act on a Concurrent topic that clashes with a Central Act on the exact same field!",
          "Conflict Resolver: Pith & Substance checks true nature first; Art. 254 resolves Concurrent List clashes!",
          "State Act (List III)",
          "Central Act (List III)",
          "Our State law suits local conditions!",
          "Wait—our Central law already occupies that Concurrent field!",
          "7th Schedule",
        ],
        [
          "Pith & Substance vs. Art. 254(2) Presidential Assent Trick!",
          "First apply Pith & Substance: if a State law merely touches a Union item incidentally, it stays valid. If BOTH legislate inside List III and conflict: Central law prevails UNLESS State reserved its bill & received Presidential Assent under Art. 254(2)!",
          "Super Proviso Trap: Even after Art. 254(2) makes a State law prevail locally, Parliament can STILL pass a later law amending/repealing that State law!",
          "Art. 254(1)",
          "Art. 254(2)",
          "Normally Union law prevails on conflict!",
          "Unless State got President's Assent (§254(2))!",
          "Repugnancy Rule",
        ],
        [
          "Co-operative Federalism Mastered (S.R. Bommai 1994)",
          "Union supremacy operates during emergencies or Article 254 repugnancy, while Art. 356 President's Rule remains strictly reviewable by Courts under S.R. Bommai.",
          "Memory Trick: List I=Union, II=State, III=Both -> Union Wins Art. 254(1), UNLESS President signs State Bill Art. 254(2)!",
          "Supreme Court",
          "Federal Balance",
          "Pith & Substance + Art. 254 resolves overlaps!",
          "Co-operative Federalism!",
          "Art. 254 Matrix",
        ],
        {
          question:
            "A State Legislature passes a law on a Concurrent List (List III) subject directly contradicting an existing Parliamentary statute. How can the State law validly prevail inside that State?",
          options: [
            "It can never prevail once Parliament has passed a law",
            "By receiving the Governor's signature alone",
            "By being reserved for and receiving the President's assent under Article 254(2) (subject to Parliament's later override power)",
            "By applying the Pith & Substance doctrine alone",
          ],
          correctIndex: 2,
          explanation:
            "Under Article 254(2), if a State law on a Concurrent List matter contains repugnant provisions, it prevails in that State if reserved for the President's consideration and assented to (though Parliament retains power under the proviso to enact a later overriding law).",
          memoryFormula: "List III Clash = Union Wins 254(1) -> Exception: President Assent to State Law 254(2)",
        }
      ),
    ],
  },

  "civil-law": {
    domainId: "civil-law",
    courseTitle: "Civil Law Story Mastery (CPC • Contracts • Torts • Specific Relief)",
    overview:
      "Grasp Res Judicata vs Res Sub Judice, Contract Formation & Frustration, Tortious Strict vs Absolute Liability, and Injunctions through animated stories & active recall.",
    chapters: [
      makeChapter(
        "civ-1",
        1,
        "Stop Endless Litigation: Res Sub Judice (§10) vs. Res Judicata (§11)",
        "CPC 1908 §§10, 11",
        "admin_bench",
        "Cast: Plaintiff (Ramesh) & Civil Court",
        [
          "Same Landlord Sues Tenant Twice Over Same Shop Lease",
          "Scenario 1: Ramesh files Suit #1 in Delhi Civil Court for unpaid rent, then next week files Suit #2 in Gurgaon while Suit #1 is STILL pending. Scenario 2: Suit #1 finishes with a final judgment, and Ramesh files Suit #2 again!",
          "Policy Goal: Prevent conflicting decrees (§10) and stop endless vexing twice for the same cause (§11).",
          "Plaintiff (Suit 2)",
          "Civil Judge",
          "Let me try my luck with a second court!",
          "Wait—is Suit 1 STILL pending or ALREADY decided?",
          "Two Suits Dock",
        ],
        [
          "Comparing §10 (Stay Trial) vs. §11 (Bar Entirely)",
          "If Suit 1 is STILL PENDING: CPC §10 (Res Sub Judice) STAYS the trial of later Suit 2 (note: Court can still grant urgent interim orders!). If Suit 1 is FINALLY DECIDED on merits between same parties: CPC §11 (Res Judicata) BARS Suit 2 completely!",
          "Explanation IV Trap: Even a legal defence/claim Ramesh MIGHT and OUGHT to have raised in Suit 1 is barred later (Constructive Res Judicata)!",
          "CPC §10 (Pending)",
          "CPC §11 (Decided)",
          "Suit 1 Pending -> Stay Suit 2 Trial!",
          "Suit 1 Decided -> Barred Forever (+ Constructive §11)!",
          "§10 vs §11",
        ],
        [
          "Notice the Exception: §10 Stays Trial, Not Institution!",
          "Also recall CPC §9: Civil Courts can try ALL suits of civil nature unless expressly or impliedly barred.",
          "Memory Trick: Sub Judice (§10) = Under Trial NOW -> Stay 2nd Trial! Judicata (§11) = Already Judged -> Dead & Barred!",
          "Civil Court",
          "Finality Rule",
          "One final decision per dispute & party!",
          "Interest reipublicae ut sit finis litium!",
          "CPC §10–11",
        ],
        {
          question:
            "Plaintiff loses a title suit on merits after full trial, having omitted to raise an alternative ownership ground she clearly knew at the time. A year later she files a fresh suit raising that omitted ground against the same defendant. What applies?",
          options: [
            "Res Sub Judice under CPC Section 10",
            "Constructive Res Judicata under CPC Section 11 Explanation IV",
            "Suit stays pending under Order VII Rule 11",
            "Limitation extends automatically",
          ],
          correctIndex: 1,
          explanation:
            "Explanation IV to CPC Section 11 deems any matter which might and ought to have been made ground of defence or attack in a former decided suit to have been directly and substantially in issue, barring a fresh suit.",
          memoryFormula: "§10 Pending = Stay Trial | §11 Decided = Permanent Bar | Expl IV = Might & Ought Omissions Barred!",
        }
      ),
      makeChapter(
        "civ-2",
        2,
        "Contract Essentials, Free Consent & Frustration (§56)",
        "Indian Contract Act 1872 §§10, 14–19, 56",
        "civil_contract",
        "Cast: Musician (Maya) & Hall Owner (Vikram)",
        [
          "Music Hall Burns Down Before Concert Date (Or Gets Tougher!)",
          "Maya contracts to sing at Vikram's hall next month for ₹1 Lakh. Consider two endings: (A) Accidental fire destroys the entire hall the night before! (B) Coal/transport costs spike 40%, making staging costlier!",
          "Binding Rule: Promise + Consideration + Free Consent + Lawful Object = Contract (§10 ICA).",
          "Maya (Singer)",
          "Vikram (Hall)",
          "I booked your hall specifically for Friday!",
          "Wait—fire destroyed the hall vs prices rose!",
          "Concert Deal",
        ],
        [
          "True Impossibility (§56) vs. Commercial Hardship (Satyabrata Ghose)",
          "When accidental fire destroys the hall, performance becomes objectively impossible without either party's fault -> Contract becomes VOID by Frustration (ICA §56)! However, mere price hike (40% cost increase) does NOT frustrate a contract!",
          "Also Check Free Consent (§14): Coercion (§15), Undue Influence (§16), Fraud (§17), Misrepresentation (§18) make contracts VOIDABLE; Bilateral Mistake of Fact (§20) makes it VOID!",
          "Destroyed Hall (§56)",
          "Price Hike (Not §56)",
          "Subject gone -> Contract VOID automatically!",
          "Costly/harder -> Still bound to perform!",
          "ICA §56",
        ],
        [
          "Restitution Under §65 When Contract Becomes Void",
          "Because the concert contract became void under §56, Vikram must restore any advance deposit received from Maya under Section 65 ICA (Restitution).",
          "Memory Trick: Impossibility (§56) = VOID + Restitution (§65); Mere Commercial Loss = Still Bound! Minority (Mohori Bibee) = Void Ab Initio!",
          "Contract Law",
          "Restitution §65",
          "Hall burnt -> Contract void + deposit returned!",
          "All §10–§65 rules connected!",
          "ICA Core",
        ],
        {
          question:
            "A trader contracts to supply imported timber from Port X to Buyer Y. Before shipment, a mild tariff hike raises the trader's freight expense by 25%, making the deal unprofitable. Can the trader walk away claiming Frustration under ICA Section 56?",
          options: [
            "Yes, any financial loss frustrates the contract automatically",
            "No, mere commercial hardship or increased expense does not constitute impossibility under Section 56 unless fundamental basis is destroyed",
            "Yes, if the trader sends a 3-day email",
            "Yes, under Section 20 Mistake of Fact",
          ],
          correctIndex: 1,
          explanation:
            "Under Satyabrata Ghose v. Mugneeram Bangur (SC), Section 56 covers physical or legal impossibility striking at the root of the contract—not mere commercial difficulty, expense, or onerousness.",
          memoryFormula: "§56 Frustration = Root Impossibility (Void + §65 Refund), NOT Higher Cost!",
        }
      ),
      makeChapter(
        "civ-3",
        3,
        "Tort Liability: Negligence vs. Strict vs. Absolute Liability",
        "Law of Torts • Rylands v. Fletcher • M.C. Mehta (1987)",
        "civil_contract",
        "Cast: Factory Owner & Neighbouring Citizens",
        [
          "Hazardous Oleum Gas Leaks From Industrial Plant Over City",
          "Compare: (A) Victorian reservoir floods neighbour's mine (`Rylands 1868`). (B) Modern chemical plant leaks toxic Oleum gas into dense Delhi neighbourhoods (`M.C. Mehta 1987`) and claims 'Sabotage by third party!'",
          "Negligence Needs: Duty of Care + Breach + Causation + Foreseeable Damage (Donoghue v. Stevenson).",
          "Factory Defence",
          "Affected Citizens",
          "We hired safety engineers—sabotage caused the leak!",
          "Toxic hazardous enterprise owes NO-EXCEPTION safety!",
          "Gas Cloud",
        ],
        [
          "India Invents 'Absolute Liability' Removing All 5 Rylands Exceptions!",
          "Under English Strict Liability (Rylands), defendants escape via Act of God, Plaintiff's Fault, or Third-Party Sabotage. In M.C. Mehta (Oleum Gas Leak), India's Supreme Court ruled hazardous enterprises carry ABSOLUTE Liability—NO EXCEPTIONS apply!",
          "Bonus Compensation Rule: Damages scale proportionally with the enterprise's size and paying capacity to deter disasters!",
          "Rylands (Strict)",
          "M.C. Mehta (Absolute)",
          "Allowed 5 escape defences (Act of God, Sabotage)!",
          "Hazardous Industry in India = ZERO Exceptions!",
          "Absolute Rule",
        ],
        [
          "Three Pillars of Civil Tort Remedies Locked In",
          "Also contrast Vicarious Liability (Master answers for Servant's tort done 'in course of employment') and Damnum Sine Injuria (Economic competition loss with no legal right broken = No suit!).",
          "Memory Trick: Injuria Sine Damnum (Right broken, even 0 money loss) = Actionable! Damnum Sine Injuria = No Legal Injury, No Suit!",
          "Supreme Court",
          "Tort Remedy",
          "Hazardous escape -> Absolute Liability (No Excuse)!",
          "Scale damages by capacity to pay!",
          "M.C. Mehta",
        ],
        {
          question:
            "A factory manufacturing hazardous chlorine gas suffers an accidental leak after an unexpected flood (Act of God), harming nearby residents. Can the company escape civil tort liability in India?",
          options: [
            "Yes, Act of God completely excuses the plant under Rylands v. Fletcher",
            "No, under M.C. Mehta's Absolute Liability rule, hazardous/inherently dangerous enterprises admit ZERO exceptions including Act of God or third-party sabotage",
            "Yes, if workers were insured",
            "Only if it was a private limited company",
          ],
          correctIndex: 1,
          explanation:
            "In M.C. Mehta v. Union of India (1987), the Supreme Court held that enterprises engaged in hazardous or inherently dangerous activity bear Absolute Liability for harm caused, with none of the Rylands v. Fletcher exceptions available.",
          memoryFormula: "Absolute Liability (India) = Strict Liability MINUS All Defences + Deeper-Pocket Damages",
        }
      ),
      makeChapter(
        "civ-4",
        4,
        "Specific Relief (2018 Amendment), Injunctions & Limitation",
        "Specific Relief Act 1963 (2018 Amdt.) • Limitation Act 1963",
        "admin_bench",
        "Cast: Home Buyer, Builder & Civil Judge",
        [
          "Builder Threatens to Resell Booked Flat & Demolish Access",
          "Home Buyer paid ₹40 Lakhs for a unique plot. Suddenly Builder tries reselling to a third party and blocks Buyer's sole driveway.",
          "Limitation Rule (§3 Limitation Act): Court MUST dismiss time-barred suits even if defendant forgets to plead limitation!",
          "Buyer",
          "Builder",
          "I want THIS plot & stop him from selling tomorrow!",
          "Take back your money with interest instead!",
          "Injunction Plea",
        ],
        [
          "After 2018 Amendment: Specific Performance Is Now the RULE!",
          "Before 2018, Specific Performance was discretionary ('maybe money damages suffice'). Post-2018 (§10 SRA), courts SHALL enforce Specific Performance as a rule (including Substituted Performance §20), and Infrastructure Projects cannot be lightly halted by injunctions (§20A)!",
          "Temporary Injunction Triple Test (Order 39 CPC): (1) Prima Facie Case, (2) Balance of Convenience, (3) Irreparable Injury!",
          "Pre-2018 SRA",
          "Post-2018 SRA",
          "Specific Relief used to be discretionary...",
          "Now Specific Performance is mandatory Rule (§10)!",
          "3-Factor Test",
        ],
        [
          "Section 5 Condonation Trap: Appeals/Apps YES, Suits NO!",
          "Crucial Limitation Exam Trap: Courts can condone 'sufficient cause' delay under §5 Limitation Act for APPEALS and APPLICATIONS—NEVER for filing an original Suit (check §§12–24 exclusions instead)!",
          "Memory Trick: §5 Condones Delay = Appeals/Apps ONLY, NEVER Original Suits! Temporary Injunction = Prima Facie + Balance + Irreparable Loss!",
          "Civil Bench",
          "Equity & Clock",
          "Order 39 + §10 SRA protects Buyer!",
          "Always watch §3 & §5 Limitation trap!",
          "Limitation Key",
        ],
        {
          question:
            "A plaintiff realizes her original breach-of-contract suit is 15 days past the 3-year limitation period due to brief illness, and files an application under Section 5 of the Limitation Act, 1963 to condone the delay in filing the Suit. Can the Court allow Section 5?",
          options: [
            "Yes, Section 5 applies equally to Suits, Appeals, and Execution",
            "No—Section 5 applies only to Appeals and Applications (other than Order XXI CPC), never to extending limitation for filing an original Suit",
            "Yes, if damages exceed ₹10 Lakhs",
            "Yes, if defendant fails to appear",
          ],
          correctIndex: 1,
          explanation:
            "Section 5 of the Limitation Act expressly covers 'any appeal or any application' (excluding Order XXI CPC execution applications)—it does NOT apply to original Suits.",
          memoryFormula: "§5 Condonation = Appeals/Apps YES, Original Suits NO | Order 39 Injunction = Prima Facie + Balance + Irreparable Harm",
        }
      ),
    ],
  },

  "administrative-law": {
    domainId: "administrative-law",
    courseTitle: "Administrative Law Story Mastery (Natural Justice • Delegated Legislation • Review)",
    overview:
      "Master ultra vires limits on delegated rules, Nemo Judex bias, Audi Alteram Partem hearings, reasoned orders, and proportionality review through live stories.",
    chapters: [
      makeChapter(
        "adm-1",
        1,
        "Delegated Legislation & Essential Legislative Function",
        "In Re Delhi Laws Act (1951) • Excessive Delegation",
        "admin_bench",
        "Cast: Parliament & Ministry Rule-Maker",
        [
          "Ministry Uses 'Removal of Difficulties' Clause to Rewrite Tax Rates",
          "Parliament passes a brief Act saying 'Ministry may make rules to implement this Act.' Soon, a Ministry bureaucrat issues a notification imposing a brand-new 15% tax not even mentioned in the Act!",
          "Boundary Rule: Parliament may delegate procedural details, NEVER 'Essential Legislative Functions' (policy + core tax liability)!",
          "Bureaucrat",
          "Constitutional Court",
          "The Act says we can make any 'necessary' rules!",
          "Did Parliament set policy standards—or abdicate its job?",
          "Tax Notification",
        ],
        [
          "Substantive Ultra Vires vs. Procedural Ultra Vires",
          "In Re Delhi Laws Act established that declaring legislative policy belongs solely to elected legislatures. Because the notification travelled outside the Parent Act's core scope (Substantive Ultra Vires), AND skipped mandatory 'pre-publication' consultation (Procedural Ultra Vires), it collapses!",
          "Two-Way Check: Delegated rules must pass BOTH the Parent Act limits AND Fundamental Rights (Arts. 14/19/21)!",
          "Substantive Check",
          "Procedural Check",
          "Does it exceed Parent Act policy? Ultra Vires!",
          "Did it skip mandatory 'Previous Publication'? Void!",
          "Ultra Vires",
        ],
        [
          "Henry VIII Clauses Strictly Curtailed",
          "Clauses allowing executives to tweak statutes for 'removing difficulties' must remain strictly narrow—never overriding essential legislative policy.",
          "Memory Trick: Delegate Details YES; Delegate Essential Policy/Tax/Crimes NO (In Re Delhi Laws)! Also test Mandatory Consultation!",
          "Bench Strike",
          "Executive Rule",
          "Rule exceeds parent Act & skips notice.",
          "Struck down as Ultra Vires!",
          "Delhi Laws Rule",
        ],
        {
          question:
            "A statute empowers a Municipal Board to frame rules 'for carrying out purposes of this Act, after previous publication inviting objections.' The Board imposes a steep penalty fee without ever publishing draft rules beforehand. What is the legal effect?",
          options: [
            "Valid, because administrative bodies decide urgency",
            "Void under Procedural Ultra Vires & Substantive Ultra Vires if unauthorized by parent statute",
            "Valid unless struck down by Parliament",
            "Only civil damages apply",
          ],
          correctIndex: 1,
          explanation:
            "Failure to comply with a mandatory statutory prerequisite like 'previous publication' renders subordinate legislation void for Procedural Ultra Vires (plus unauthorized fees fail Substantive Ultra Vires).",
          memoryFormula: "Delegated Legislation Checks = (1) Essential Policy Stays in Parliament + (2) Inside Parent Act + (3) Mandatory Procedure Met",
        }
      ),
      makeChapter(
        "adm-2",
        2,
        "Natural Justice Pillar 1: Nemo Judex in Causa Sua (Bias)",
        "A.K. Kraipak (1969) • Pecuniary, Personal & Departmental Bias",
        "admin_bench",
        "Cast: Selection Board Member (Candidate) & Rivals",
        [
          "Candidate Sits on the Same Selection Board Judging His Own Promotion!",
          "An acting officer applies for permanent IAS selection. Shockingly, he is ALSO appointed member of the Selection Board! Though he steps out only during his own 5-minute interview, he stays to score ALL his rival candidates!",
          "Rule: Justice must not only be done—it must manifestly and undoubtedly BE SEEN to be done!",
          "Board Candidate",
          "Rival Applicants",
          "I stepped out while my own name came up!",
          "You lowered our scores to boost your rank!",
          "Selection Score",
        ],
        [
          "Real Likelihood / Reasonable Suspicion of Bias Test (A.K. Kraipak)",
          "Even without proving actual corruption inside the member's heart, A.K. Kraipak (1969) ruled: the mere REASONABLE LIKELIHOOD of bias (participating when having personal interest) vitiates the entire selection list!",
          "3 Types of Bias: Pecuniary (even ₹1 direct financial stake automatically disqualifies!), Personal (friendship/enmity/judge-as-witness), Official/Departmental.",
          "Pecuniary Stake",
          "Reasonable Apprehension",
          "Direct ₹ stake = Automatic disqualification!",
          "Personal/Official = Reasonable Likelihood test!",
          "A.K. Kraipak",
        ],
        [
          "Blur Between Administrative & Quasi-Judicial Functions Erased",
          "Kraipak's second giant contribution: Fairness/Natural Justice applies even to administrative actions whenever civil consequences affect citizens (unless statute excludes by necessity)! Note rare exception: Doctrine of Necessity (only competent officer exists).",
          "Memory Trick: Nemo Judex = Nobody Judges Their Own Cause (Kraipak: Stepped out for self, stayed to grade rivals = VOID!).",
          "Supreme Court",
          "Fairness Shield",
          "Reasonable suspicion of bias destroys order.",
          "Entire Kraipak list quashed!",
          "Nemo Judex",
        ],
        {
          question:
            "A Discipline Committee Chair witnessed an employee's alleged misconduct personally and files the initial complaint. Can that same Chair preside over and decide the final dismissal order?",
          options: [
            "Yes, provided he records detailed reasons",
            "No—being both prosecutor/witness and adjudicator violates Nemo Judex in Causa Sua (personal bias)",
            "Yes, under Administrative Necessity even if another officer is available",
            "Only if the employee declines an advocate",
          ],
          correctIndex: 1,
          explanation:
            "Acting as both witness/complainant and judge creates a direct real likelihood of bias under Nemo Judex in Causa Sua, invalidating the disciplinary order (Doctrine of Necessity applies ONLY when no alternative body can lawfully act).",
          memoryFormula: "Natural Justice 1 = Nemo Judex (No One Judges Own Cause) -> Kraipak Real Likelihood Test",
        }
      ),
      makeChapter(
        "adm-3",
        3,
        "Natural Justice Pillar 2: Audi Alteram Partem & Reasoned Orders",
        "Maneka Gandhi (1978) • Mohinder Singh Gill • Speaking Orders",
        "admin_bench",
        "Cast: Suspended Contractor & Public Works Officer",
        [
          "Blacklisted From Government Tenders Overnight With a 2-Line Memo",
          "After 10 years of clean work, a contractor receives a sudden letter: 'Blacklisted indefinitely for unsatisfactory conduct. No reasons disclosed.' Zero Show-Cause Notice was ever sent!",
          "Blacklisting carries severe 'civil consequences' destroying business reputation & livelihood.",
          "Officer",
          "Contractor",
          "Blacklisting is our internal administrative call!",
          "Where is my Show-Cause Notice & Hearing?!",
          "Blacklisting Order",
        ],
        [
          "Notice + Fair Opportunity + Speaking Order (3rd Pillar)",
          "Under Erusian Equipment & Maneka Gandhi: No adverse civil consequence (like blacklisting) can strike without prior Show-Cause Notice, disclosure of adverse material, fair hearing, AND a Speaking Order giving reasons!",
          "Mohinder Singh Gill Rule: An order cannot be patched up later using fresh reasons invented in a Court affidavit—it must stand or fall on reasons recorded IN THE ORDER ITSELF!",
          "Mandatory Notice",
          "Speaking Order",
          "Prior Show-Cause + Material Disclosure!",
          "Reasons must appear INSIDE original order!",
          "Mohinder Gill Rule",
        ],
        [
          "Urgency Exception: Post-Decisional Hearing Only When Pre-Notice Would Defeat Purpose",
          "If impounding a passport or seizing rotten food demands split-second action, pre-decisional notice yields ONLY if prompt post-decisional hearing follows immediately.",
          "Memory Trick: Audi Alteram = Hear Both Sides + Notice + Reasons INSIDE the Order (Mohinder Singh Gill: No Affidavit Patching!).",
          "Court Bench",
          "Order Quashed",
          "No notice + silent order = Invalid!",
          "Blacklisting struck down!",
          "Audi Alteram",
        ],
        {
          question:
            "An authority cancels a trader's licence via an unreasoned one-line order ('Cancelled in public interest'). In High Court, the authority's lawyer files an affidavit inventing detailed misconduct grounds for the first time. Under Mohinder Singh Gill, how does the Court react?",
          options: [
            "Accepts the affidavit reasons cleanly",
            "Rejects the post-hoc affidavit reasons—public orders must be judged strictly by the reasons recorded on their face at the time they were made",
            "Treats silence as implied consent",
            "Transfers to Criminal Court",
          ],
          correctIndex: 1,
          explanation:
            "In Mohinder Singh Gill v. Chief Election Commissioner, the Supreme Court held that when a statutory functionary makes an order based on certain grounds, its validity must be judged by the reasons mentioned in the order itself and cannot be supplemented by fresh reasons in affidavits.",
          memoryFormula: "Audi Alteram = Notice + Hearing + Speaking Order | No Affidavit Patching (Mohinder Singh Gill)",
        }
      ),
      makeChapter(
        "adm-4",
        4,
        "Judicial Review: Wednesbury Unreasonableness & Proportionality",
        "Wednesbury Principle • Proportionality • Legitimate Expectation",
        "constitutional_writ",
        "Cast: Disproportionately Punished Clerk & Review Court",
        [
          "10-Minute Late Arrival Punished With Total Dismissal & Forfeited Pension!",
          "A model clerk with 25 spotless years arrives 10 minutes late once due to train flood. Disciplinary board orders outright dismissal + forfeiture of entire retirement pension!",
          "Review Limits: Courts under Art. 226 don't sit as normal appeals on every factual detail—so how do they strike down monstrous penalties?",
          "Board Penalty",
          "Review Court",
          "Rulebook allows dismissal for tardiness!",
          "Taking a sledgehammer to crack a tiny nut?!",
          "Disproportionate",
        ],
        [
          "From Wednesbury Shock Test to Modern Proportionality",
          "Old Wednesbury test asked: 'Is this decision so outrageously defiant of logic that no sensible person could ever arrive at it?' Today, especially where Fundamental Rights apply, Indian courts enforce the sharper 4-Step Proportionality Test (Least Restrictive Means)!",
          "Other Grounds: Illegality (misdirecting self on law / irrelevant considerations), Irrationality, Procedural Impropriety (GCHQ Trio).",
          "Wednesbury",
          "Proportionality",
          "Perverse / shocks judicial conscience?",
          "Is a milder proportionate penalty available?",
          "Sledgehammer Test",
        ],
        [
          "Legitimate Expectation & Promissory Estoppel Bonus",
          "Even without a formal contract, consistent past State promises/policies create enforceable procedural Legitimate Expectation unless overriding public interest justifies change cleanly.",
          "Memory Trick: Grounds of Review (GCHQ Trio) = Illegality, Irrationality (Wednesbury/Proportionality), Procedural Impropriety! Never use a sledgehammer to crack a nut!",
          "High Court",
          "Penalty Modified",
          "Total dismissal for 10 mins late fails Proportionality!",
          "Substitute proportionate warning/censure!",
          "Proportionality",
        ],
        {
          question:
            "A Licensing Officer revokes a 20-year-old restaurant's entire business licence permanently because one fire extinguisher tag was 2 days overdue, ignoring statutory options to issue a warning or fine. Which judicial review ground fits sharpest?",
          options: [
            "Excessive Delegation under Delhi Laws",
            "Quo Warranto",
            "Irrationality / Disproportionality (using a sledgehammer to crack a nut where less drastic measure suffices)",
            "Res Sub Judice",
          ],
          correctIndex: 2,
          explanation:
            "Permanent revocation for a trivial 2-day tag delay shocks proportionality / Wednesbury reasonableness, inviting judicial review under Irrationality / Disproportionality.",
          memoryFormula: "Judicial Review Trio = Illegality + Irrationality (Wednesbury -> Proportionality) + Procedural Impropriety",
        }
      ),
    ],
  },

  "jurisprudence": {
    domainId: "jurisprudence",
    courseTitle: "Jurisprudence Story Mastery (Positivism • Grundnorm • Hohfeld • Personality)",
    overview:
      "Decode Austin vs Hart vs Kelsen, Roscoe Pound's Social Engineering, Hohfeld's 8 Jural Correlatives/Opposites, and Possession/Corporate Personality through clear animated stories.",
    chapters: [
      makeChapter(
        "jur-1",
        1,
        "Natural Law vs. Legal Positivism (Austin, Hart & Kelsen)",
        "Austin • H.L.A. Hart • Hans Kelsen • Lon Fuller",
        "constitutional_writ",
        "Cast: Judge Natural vs. Baron Positivist",
        [
          "Grudge Informer Post-War: Is an Unjust Valid Statute Still 'Law'?",
          "A fallen dictatorship once passed an atrocious statute letting spouses turn each other in for secret political jokes. After liberation, a Court asks: 'Was that immoral statute valid LAW when enacted?'",
          "Great Divide: Natural Law (Morality governs validity: 'Unjust law is no law!') vs Positivism ('Law as it IS' ≠ 'Law as it OUGHT to be').",
          "Naturalist (Fuller)",
          "Positivist (Hart)",
          "Wicked rules lacking inner morality aren't 'Law'!",
          "Law is valid if passed via our Rule of Recognition!",
          "Morality Clash",
        ],
        [
          "Comparing Austin (Gunman) -> Hart (Primary+Secondary) -> Kelsen (Grundnorm)",
          "Austin defined law as 'Command of Sovereign backed by Sanction' (criticized: fails to explain powers like making Wills or binding the sovereign!). H.L.A. Hart upgraded it: Law = Union of Primary Rules (duties) + Secondary Rules (Rule of Recognition, Change, Adjudication)! Kelsen traced every norm upward to a single presupposed top 'Grundnorm' (e.g. 'Obey the Constitution!').",
          "Hart vs Austin Key Catch: Gunman says 'Hand over wallet or I shoot'—Hart noted that's 'being obliged', NOT having a legal obligation accepted via internal point of view!",
          "Austin vs Hart",
          "Kelsen Pyramid",
          "Austin = Sovereign Command | Hart = Recognition Rule",
          "Kelsen = Pure Theory Hierarchy -> Grundnorm!",
          "Positivist Trio",
        ],
        [
          "Fuller's 8 Desiderata (Inner Morality of Law)",
          "Lon Fuller countered: even procedural legality needs 8 rules (general, public, prospective, clear, consistent, possible, stable, congruent)—fail totally, and it isn't law!",
          "Memory Trick: Austin=Command+Sanction | Hart=Primary+Secondary (Rule of Recognition) | Kelsen=Grundnorm Hierarchy | Fuller=Inner Morality!",
          "Philosophers' Table",
          "Exam Clarity",
          "All 4 legal theories decoded cleanly!",
          "Hart-Fuller & Grundnorm mastered!",
          "Theory Triangle",
        ],
        {
          question:
            "According to H.L.A. Hart's 'The Concept of Law', why is John Austin's 'Command + Sanction' theory incomplete as an account of modern legal systems?",
          options: [
            "Austin denied that judges exist",
            "Command theory ignores power-conferring rules (like contracts/wills), the internal sense of obligation, and how laws continue seamlessly when a monarch dies",
            "Austin rejected international treaties only",
            "Hart believed only moral priests make laws",
          ],
          correctIndex: 1,
          explanation:
            "Hart critiqued Austin's command model for behaving like a gunman ('being obliged' vs having an 'obligation'), failing to explain power-conferring rules (wills/contracts), and lacking a Rule of Recognition explaining continuity.",
          memoryFormula: "Austin (Command) -> Hart (Primary + Secondary/Recognition Rules) -> Kelsen (Grundnorm) -> Fuller (Inner Morality)",
        }
      ),
      makeChapter(
        "jur-2",
        2,
        "Sociological Jurisprudence & Pound's Social Engineering",
        "Roscoe Pound • Eugen Ehrlich • American Legal Realism (Holmes)",
        "civil_contract",
        "Cast: Judge Engineer & City Competing Interests",
        [
          "Balancing Clean Night Air Against Factory Employment",
          "A steel factory provides 2,000 jobs in town, yet noisy night trucks keep 500 neighbours awake. Judge Pound realizes rigid mechanical deduction won't solve living social friction!",
          "Realist Maxim (Justice Holmes): 'The life of the law has NOT been logic; it has been EXPERIENCE!' Law = Prophecy of what Courts will do in fact.",
          "Factory Workers",
          "Judge Engineer",
          "Shutting the plant leaves 2,000 families hungry!",
          "Let's engineer minimal friction & maximum satisfaction!",
          "Social Balance",
        ],
        [
          "Roscoe Pound's Theory of Interests & Social Engineering",
          "Pound treated jurists like engineers building bridges with minimal waste: catalogue Individual Interests, Public Interests (State preservation), and Social Interests (General safety/health), then balance clashing claims on the SAME plane!",
          "Ehrlich Bonus: 'Living Law' operates inside everyday society's customs—often far ahead of formal statutes ('Law in Books' vs 'Law in Action').",
          "Law in Books",
          "Living Law",
          "Written Act ignores actual workplace custom...",
          "Social Engineering balances Real Action!",
          "Pound Matrix",
        ],
        [
          "Indian Supreme Court PILs Use Pure Social Engineering",
          "By ordering quiet-hours truck bans from 11 PM–6 AM instead of destroying 2,000 jobs, the Court optimizes maximum satisfaction with minimum friction!",
          "Memory Trick: Pound = Social Engineering (Balance Clashing Interests, Minimal Waste); Holmes/Realists = What Courts Actually Do In Fact!",
          "Court Solution",
          "City Thrives",
          "Both 2,000 jobs & night sleep preserved!",
          "Maximum good, minimal social friction!",
          "Social Harmony",
        ],
        {
          question:
            "Which jurist famously advocated that law functions as 'Social Engineering'—satisfying maximum human wants and balancing Individual, Public, and Social interests with minimum friction and waste?",
          options: [
            "John Austin",
            "Hans Kelsen",
            "Roscoe Pound",
            "Jeremy Bentham",
          ],
          correctIndex: 2,
          explanation:
            "Roscoe Pound (leader of the American Sociological School) compared law to Social Engineering: balancing competing individual, public, and social interests to achieve maximum satisfaction with minimum waste.",
          memoryFormula: "Pound = Social Engineering + Interests Inventory | Holmes = Realism ('Prophecies of what Courts do')",
        }
      ),
      makeChapter(
        "jur-3",
        3,
        "Hohfeld's 8 Fundamental Jural Concepts (Master Matrix)",
        "Wesley Newcomb Hohfeld (1913/1917)",
        "admin_bench",
        "Cast: Landowner (X) & Trespasser / Neighbour (Y)",
        [
          "Why Saying 'I Have a Right!' Causes Huge Confusion",
          "Lawyer says: 'X has a right to walk on his lawn; X has a right to sell it; X has a right not to be searched without warrant!' Hohfeld stops him: those are FOUR totally different concepts!",
          "Danger: Mixing 'Privilege/Liberty' with strict 'Claim-Right' leads courts into logical traps!",
          "Careless Pleader",
          "Prof. Hohfeld",
          "Every legal advantage is simply called a 'Right'!",
          "No! Split it into Claim-Right, Privilege, Power & Immunity!",
          "4 Real Concepts",
        ],
        [
          "The Two Unbreakable Rules: Vertical Correlatives & Diagonal Opposites!",
          "Square 1 (Primary Behaviour): Claim-Right <-> Duty (X owns car = Y has DUTY not to hit it). Liberty/Privilege <-> No-Right (X can look at Y's garden = Y has NO-RIGHT to stop X). Square 2 (Ability to Change Rules): Power <-> Liability (X can make a Will = heirs under Liability to inherit). Immunity <-> Disability (Diplomat immune = local police under Disability)!",
          "Opposite Rule (Diagonal): Right vs No-Right; Privilege vs Duty; Power vs Disability; Immunity vs Liability!",
          "Vertical Partner",
          "Diagonal Opposite",
          "Claim-Right <-> Duty | Privilege <-> No-Right",
          "Power <-> Liability | Immunity <-> Disability!",
          "Hohfeld Box",
        ],
        [
          "Every Bar/CLAT Exam Hohfeld Question Solved Instantly",
          "Check carefully: In Hohfeld's table, 'Liability' doesn't mean debt—it simply means your legal relations CAN be altered by someone's Power (even positively, like inheriting a gift)!",
          "Memory Trick: R-D, P-NR, Pw-Lb, Im-Ds (Correlatives)! Right opposite = No-Right; Privilege opposite = Duty!",
          "Hohfeld Grid",
          "100% Accuracy",
          "Every jural pair clicks into place!",
          "Correlative vs Opposite mastered!",
          "8-Concept Map",
        ],
        {
          question:
            "In Hohfeld's jural relations table, if Person A holds a legal 'Privilege' (Liberty) to walk across her own courtyard even though Neighbour B dislikes watching her, what is Neighbour B's exact Jural Correlative?",
          options: [
            "Duty",
            "Liability",
            "No-Right",
            "Disability",
          ],
          correctIndex: 2,
          explanation:
            "In Hohfeld's matrix, the exact Jural Correlative of Privilege (Liberty) is 'No-Right' (B has no claim-right to stop A). The Jural Opposite of Privilege is 'Duty'.",
          memoryFormula: "Correlatives: Right↔Duty | Privilege↔No-Right | Power↔Liability | Immunity↔Disability",
        }
      ),
      makeChapter(
        "jur-4",
        4,
        "Possession (Animus + Corpus), Ownership & Corporate Personality",
        "Salmond • Savigny • Salomon v. Salomon (1897)",
        "commerce_tax",
        "Cast: Finder, Owner & Corporate Company",
        [
          "Ring Dropped Inside a Shop: Customer vs. Shop Owner!",
          "A customer finds a gold ring lying on the public floor of a shop (`Bridges v. Hawkesworth`). Compare with a worker digging up a buried prehistoric boat under a landlord's pond (`Elwes v. Brigg Gas Co.`)!",
          "Salmond Test of Possession: Two Elements = Corpus Possessionis (physical control) + Animus Possidendi (intent to exclude others).",
          "Customer (Bridges)",
          "Shopkeeper / Landlord",
          "It lay in public shop area—you didn't even know it existed!",
          "Wait—was it buried inside MY private earth?!",
          "Finder's Dilemma",
        ],
        [
          "Notice the Key Difference: General Public Floor vs. Private Embedded Soil!",
          "Because the shopkeeper had NO animus over lost items dropped by strangers on a public floor, the Finder wins (`Bridges`)! Conversely, a landlord HAS clear intent to exclude over everything embedded inside his private land (`South Staffs Water` / `Elwes`)!",
          "Legal Personality Bonus (`Salomon v. Salomon` 1897): A registered company is a SEPARATE artificial juristic person from its shareholders—capable of suing, owning land, and facing insolvency independently (Pierced ONLY for fraud/sham!).",
          "Corpus + Animus",
          "Salomon Principle",
          "Public floor = No owner animus -> Finder holds prior right!",
          "Company = Separate Artificial Legal Person!",
          "Corporate Veil",
        ],
        [
          "Ownership (De Jure) vs. Possession (De Facto — Nine Points of Law)",
          "Remember also: Temple Idols & Unborn Child in womb (`Nasciturus`) carry recognized legal personality in Indian law!",
          "Memory Trick: Possession = Corpus + Animus; Ownership = Bundle of Use/Enjoy/Alienation/Destroy; Company = Separate Person (`Salomon` -> Pierced Only on Fraud).",
          "Jurisprudence Mastery",
          "Whole Subject Done",
          "Schools, Hohfeld, Possession & Persons clear!",
          "4/4 Jurisprudence mastered!",
          "Juristic Map",
        ],
        {
          question:
            "In the classic corporate personality case Salomon v. A. Salomon & Co. Ltd. (1897), what core principle did the House of Lords establish?",
          options: [
            "A sole promoter owning 99% of shares is personally liable for all company debts automatically",
            "Upon valid incorporation, a company becomes a distinct legal person separate from its shareholders and directors, unless pierced for fraud/sham",
            "Only human beings can own property in law",
            "Unsecured creditors always outrank debenture holders",
          ],
          correctIndex: 1,
          explanation:
            "Salomon v. Salomon established the Corporate Veil principle: an incorporated company holds an independent juristic personality separate from its members/promoters (lifted only for fraud, tax evasion, or sham facade).",
          memoryFormula: "Possession = Corpus + Animus | Corporate Personality = Salomon Separate Person (Lifted Only for Fraud)",
        }
      ),
    ],
  },

  "law-structures": {
    domainId: "law-structures",
    courseTitle: "Various Law Structures Mastery (Courts • Tribunals • Writs • ADR)",
    overview:
      "Navigate India's unified 3-tier court hierarchy post-BNSS 2023, specialized statutory tribunals, writ remedies, and Mediation Act 2023 / Arbitration ADR structures.",
    chapters: [
      makeChapter(
        "str-1",
        1,
        "India's Unified 3-Tier Courts & 2023 BNSS Simplification",
        "Constitution Art. 124, 214 • BNSS §6, §23 • CPC",
        "admin_bench",
        "Cast: Law Student & Court Hierarchy Architect",
        [
          "Climbing From Grassroots Trial Courts to the Supreme Court",
          "Wait—India does NOT split into separate 'Federal Courts' vs 'State Courts' like the USA! Instead, we have ONE Unified Pyramid handling both Central & State laws!",
          "BNSS 2023 Historic Reform: BNSS §6 OMITTED 'Metropolitan Magistrates' and 'Assistant Sessions Judges' across India!",
          "State Level",
          "Unified Pyramid",
          "Where do Mumbai/Delhi Metro Magistrates go now?",
          "BNSS §6 merged them into JMFC / CJM everywhere!",
          "3-Tier Pyramid",
        ],
        [
          "Civil Track vs. Criminal Track Inside District Headquarters",
          "At District Base: Civil side runs Civil Judge (Jr. Div.) -> Civil Judge (Sr. Div.) -> District Judge (Principal Civil Court). Criminal side runs JMFC -> Chief Judicial Magistrate (up to 7 yrs) -> Court of Session (Death/Life subject to HC confirmation of Death under BNSS §407)!",
          "Appellate Ladder: Civil/Session appeals move UP to High Court (25 HCs nationwide) -> Supreme Court (Art. 132/133/134/136 SLP).",
          "Civil Track",
          "Criminal Track",
          "Civil Jr/Sr Div -> District Judge -> HC -> SC!",
          "JMFC -> CJM -> Sessions Judge -> HC -> SC!",
          "Two Tracks",
        ],
        [
          "Magistrate Sentencing Ceilings Locked In (BNSS §23)",
          "Exam Numbers to Recall: JMFC = up to 3 yrs / ₹50,000 fine (+ newly Community Service!); CJM = up to 7 yrs; Court of Session = Any sentence authorized by law (Death needs HC confirmation!).",
          "Memory Trick: Unified India = 3 Tiers (Subordinate -> 25 HCs -> 1 SC). Metro Magistrates GONE in BNSS §6!",
          "Hierarchy Map",
          "BNSS §23 Powers",
          "JMFC (3y) -> CJM (7y) -> Sessions (Life/Death*).",
          "One Unified Indian Judicial Structure!",
          "BNSS §§6, 23",
        ],
        {
          question:
            "Which major structural change did Section 6 of the Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023 introduce to India's subordinate criminal court structure?",
          options: [
            "Created separate Federal Criminal Courts in every metropolitan city",
            "Omitted the category of 'Metropolitan Magistrates' and 'Assistant Sessions Judges', standardizing JMFC/CJM nationwide",
            "Abolished Judicial Magistrates of the Second Class",
            "Transferred criminal trials from High Courts to District Collectors",
          ],
          correctIndex: 1,
          explanation:
            "Section 6 of BNSS 2023 omits Metropolitan Magistrates (formerly CrPC §§16–19) and Assistant Sessions Judges, creating a uniform structure of Court of Session, JMFC/CJM, and JM Second Class across both metro and non-metro areas.",
          memoryFormula: "BNSS §6 = No Metro Magistrates | §23: JMFC (3y + ₹50k/Comm. Svc) -> CJM (7y) -> Sessions (Death needs HC nod)",
        }
      ),
      makeChapter(
        "str-2",
        2,
        "Specialized Statutory Tribunals & Appellate Channels",
        "Constitution Arts. 323A, 323B • NCLT • NGT • CAT • Consumer",
        "admin_bench",
        "Cast: Appellant & Specialized Tribunal Registry",
        [
          "When Cases Bypass Ordinary Civil Courts Into Expert Tribunals",
          "Imagine four urgent specialized disputes: (1) Central Govt clerk's illegal transfer; (2) Company ₹5 Crore loan default; (3) River pollution by factory; (4) Faulty smartphone refund.",
          "Constitutional Authority: Tribunals added via 42nd Amendment (Art. 323A Public Service; Art. 323B Other Subjects) for speedy expert adjudication.",
          "4 Specialized Disputes",
          "Tribunal Router",
          "Should all 4 clog ordinary Civil Courts?",
          "Route each to its Statutory Tribunal & Appellate Body!",
          "Tribunal Router",
        ],
        [
          "Mapping Every Major Tribunal -> First Appeal -> Supreme Court",
          "(1) Service -> CAT (first goes to HC Division Bench under `L. Chandra Kumar`!). (2) Company/IBC -> NCLT -> NCLAT -> SC. (3) Environment -> NGT (6-month disposal) -> SC. (4) Consumer (CPA 2019 Pecuniary Limits: District ≤₹50L, State ₹50L–₹2Cr, National >₹2Cr) -> SC!",
          "Critical L. Chandra Kumar Rule (1997): Tribunals are SUPPLEMENTARY to High Courts, NEVER substitutes! HC Art. 226/227 judicial review CANNOT be bypassed!",
          "Tribunal Ladder",
          "L. Chandra Kumar",
          "NCLT->NCLAT->SC | NGT->SC | Consumer: 50L / 2Cr!",
          "CAT appeals go to HC Division Bench first!",
          "Appellate Matrix",
        ],
        [
          "Remember CPA 2019 Paid-Consideration Threshold!",
          "Unlike old claims based on compensation demanded, Consumer Commissions (2019/2021 rules) calculate limits strictly by VALUE OF GOODS/SERVICES PAID as consideration (≤₹50L / ≤₹2Cr / >₹2Cr).",
          "Memory Trick: CAT->HC (Chandra Kumar) | NCLT->NCLAT->SC | NGT->SC | Consumer=Value PAID (50L / 2Cr)!",
          "Law Structures",
          "Routes Clear",
          "Every Tribunal & Appeal mapped cleanly!",
          "Zero wrong-forum dismissals!",
          "323A / 323B Map",
        ],
        {
          question:
            "A homebuyer pays ₹1.2 Crore as consideration for a delayed apartment and files a complaint under the Consumer Protection Act, 2019 (with updated pecuniary thresholds). Which Consumer Commission holds original jurisdiction?",
          options: [
            "District Consumer Commission (up to ₹50 Lakhs paid)",
            "State Consumer Disputes Redressal Commission (above ₹50 Lakhs up to ₹2 Crore paid)",
            "National Consumer Commission (above ₹2 Crore paid)",
            "National Green Tribunal",
          ],
          correctIndex: 1,
          explanation:
            "Under the 2021 notified pecuniary rules of Consumer Protection Act 2019, District Commission handles up to ₹50 Lakhs, State Commission handles above ₹50 Lakhs up to ₹2 Crore, and NCDRC handles above ₹2 Crore (measured by value of goods/services paid).",
          memoryFormula: "Consumer Paid Thresholds: District ≤₹50L | State ₹50L–₹2Cr | NCDRC >₹2Cr",
        }
      ),
      makeChapter(
        "str-3",
        3,
        "Constitutional Appeal Hierarchy & SLP (Arts. 131–141)",
        "Constitution Arts. 131, 132, 133, 136, 141, 143",
        "constitutional_writ",
        "Cast: Litigant & Supreme Court Registry",
        [
          "Multiple Doors Leading Into the Supreme Court",
          "Explore 4 ways matters reach the Supreme Court: (1) Two States quarrel over river water; (2) HC certifies substantial constitutional question; (3) Injustice in ANY tribunal/court judgment; (4) President seeks legal advice!",
          "Important Fact: SC sits NOT only as final appellate court—it also has Exclusive Original Jurisdiction & Discretionary SLP power!",
          "4 Applicants",
          "Supreme Court",
          "How do our very different petitions enter the SC?",
          "Match each to Arts. 131, 132–134, 136, or 143!",
          "SC Jurisdiction",
        ],
        [
          "Decoding Articles 131, 136, 141 & 143 Cleanly",
          "(1) Centre vs State / State vs State = Exclusive Original Art. 131. (2) HC Certificate appeals = Arts. 132–134. (3) Extra-ordinary Special Leave Petition (SLP) against ANY court/tribunal except military = Art. 136. (4) Presidential Reference (Advisory) = Art. 143!",
          "Binding Authority (Art. 141): Law declared by the Supreme Court binds ALL courts across India (while Art. 142 empowers 'Complete Justice'!).",
          "Art. 131 / 136",
          "Art. 141 / 143",
          "131=Federal Disputes | 136=SLP from anywhere!",
          "141=Precedent Binds All | 143=Presidential Advice!",
          "SC Powers Map",
        ],
        [
          "Curative Petition (Rupa Ashok Hurra 2002) Last Resort",
          "Even after Review (Art. 137) dismissal, an ultra-narrow Curative Petition exists ONLY for gross natural justice violation or judicial bias certified by a Senior Advocate!",
          "Memory Trick: 32=Writs | 131=Federal Original | 136=SLP | 141=Law of Land | 142=Complete Justice | 143=President Advice!",
          "SC Architecture",
          "Mastered",
          "Every SC constitutional gateway clear!",
          "Articles 131–143 mastered!",
          "SC Pillars",
        ],
        {
          question:
            "Two Indian States have a legal dispute with the Union Government regarding legal border rights over shared mineral territory. Which Article grants EXCLUSIVE ORIGINAL jurisdiction to the Supreme Court?",
          options: [
            "Article 32",
            "Article 131",
            "Article 136",
            "Article 226",
          ],
          correctIndex: 1,
          explanation:
            "Article 131 vests the Supreme Court with exclusive original jurisdiction in federal legal disputes between Centre and State(s) or between two or more States.",
          memoryFormula: "131=Centre-State Original | 136=Discretionary SLP | 141=Binding Law | 142=Complete Justice | 143=Advisory",
        }
      ),
      makeChapter(
        "str-4",
        4,
        "ADR Architecture: Arbitration (1996), Mediation Act (2023) & Lok Adalats",
        "Arbitration Act 1996 §§8, 9, 34 • Mediation Act 2023 §27 • LSA Act §21",
        "civil_contract",
        "Cast: Disputing Partners & ADR Neutrals",
        [
          "Solving Commercial & Civil Disputes Outside Crowded Courts",
          "Two businesses include an Arbitration Clause—yet one sues in Civil Court! Meanwhile, another family signs a mediated agreement under the Mediation Act 2023, and traffic claim parties settle at a Lok Adalat!",
          "ADR Goal: Party autonomy, speed, confidentiality, and enforceable settlements.",
          "Contracting Party",
          "Civil Court",
          "We agreed to Arbitrate, yet he filed a regular Suit!",
          "Let's check Arbitration §8, Mediation §27 & Lok Adalat §21!",
          "ADR Choices",
        ],
        [
          "Enforceability Power Across All 3 ADR Pillars",
          "(1) Arbitration (§8): Civil Court MUST refer parties to Arbitration if a valid clause exists; award equals Decree unless set aside strictly on narrow grounds (§34—no merits re-trial!). (2) Mediation Act 2023 (§27): Signed Mediated Settlement Agreement is FINAL, BINDING & ENFORCEABLE LIKE A COURT DECREE (challengeable ONLY on fraud/corruption/impersonation/non-mediatable!). (3) Lok Adalat (§21 LSA Act): Award = Civil Decree, ZERO COURT FEE, and NO APPEAL lies!",
          "Distinction Check: Arbitration = Binding Private Adjudication; Mediation = Facilitated Win-Win Consensus (Made Decree-Enforceable in 2023!).",
          "Arbitration / Mediation",
          "Lok Adalat Award",
          "Arb §8 Mandatory Refer | Mediation 2023 §27 = Decree!",
          "Lok Adalat = Final Decree + ZERO Appeal!",
          "2023 ADR Upgrade",
        ],
        [
          "Institutional ADR Completion Check",
          "Also recall CPC §89 empowering Civil Courts to refer suitable pending disputes across Arbitration, Conciliation, Judicial Settlement (Lok Adalat), or Mediation!",
          "Memory Trick: Arb §34 = Narrow Set Aside (No Re-Appeal) | Mediation 2023 §27 = Executable Decree | Lok Adalat §21 = No Appeal + Court Fee Refund!",
          "ADR Mastery",
          "4/4 Structures Done",
          "Courts -> Tribunals -> SC -> ADR mastered!",
          "Complete Law Structures syllabus cleared!",
          "ADR Matrix",
        ],
        {
          question:
            "Under Section 27 of the Mediation Act, 2023, once parties voluntarily sign a valid written Mediated Settlement Agreement (outside court-annexed exceptions), what is its legal enforceability?",
          options: [
            "Merely a non-binding moral promise requiring a fresh 3-year suit to prove",
            "Final, binding, and directly enforceable as a Judgment or Decree of a Court, challengeable only on strict grounds like fraud or corruption",
            "Automatically appealed to the District Judge within 7 days",
            "Invalid unless notarized by a High Court Judge",
          ],
          correctIndex: 1,
          explanation:
            "Section 27 of the Mediation Act, 2023 elevates a signed mediated settlement agreement to final, binding status enforceable in the same manner as a Court decree/judgment (Section 28 limits challenges to fraud, corruption, impersonation, or non-mediatable subject).",
          memoryFormula: "Mediation Act 2023 §27 = Signed Settlement Is Directly Enforceable as a Court Decree!",
        }
      ),
    ],
  },

  "family-law": {
    domainId: "family-law",
    courseTitle: "Family Law Story Mastery (Marriage • Maintenance • Coparcenary • Custody)",
    overview:
      "Master marriage & Art. 142 divorce, BNSS §144 maintenance rights, Vineeta Sharma daughter coparcenary birthright, and best-interests custody doctrine.",
    chapters: [
      makeChapter(
        "fam-1",
        1,
        "Marriage Validity, Cruelty & Art. 142 Irretrievable Breakdown",
        "HMA §§5, 13 • Shilpa Sailesh v. Varun Sreenivasan (2023)",
        "family_home",
        "Cast: Separated Spouses & Constitution Bench",
        [
          "Eight Years Apart With Dead Marriage — Yet Contested Divorce Stalls",
          "Married spouses live completely apart for 8 years with bitter litigation and zero chance of reconciliation, yet one refuses mutual consent just out of spite.",
          "Statutory Gap: HMA §13 relies on fault grounds (cruelty/desertion) or §13B mutual consent—no statutory 'irretrievable breakdown' clause!",
          "Petitioner Spouse",
          "Constitution Bench",
          "This marriage is completely dead—only paper remains!",
          "Can Supreme Court invoke Art. 142 Complete Justice?",
          "Broken Marriage",
        ],
        [
          "Shilpa Sailesh (2023): Art. 142 Can Dissolve Dead Marriages & Waive 6 Months",
          "5-Judge SC Bench held: Under Article 142, the Supreme Court can dissolve an irretrievably broken marriage directly AND waive the mandatory 6-month cooling-off wait under §13B HMA (following `Amardeep Singh`) when reconciliation is impossible!",
          "Cruelty Evolution (`Samar Ghosh`): Mental cruelty has no rigid checklist—courts weigh long continuous separation, false criminal cases, and complete emotional estrangement.",
          "HMA Fault / 13B",
          "Art. 142 Power",
          "Trial/HC need statutory fault or mutual consent...",
          "SC Art. 142 dissolves dead bonds for Complete Justice!",
          "Shilpa Sailesh",
        ],
        [
          "Note Void vs. Voidable Marriages Under HMA §§11–12",
          "Bigamy/prohibited degrees = Void ab initio (§11); Impotency/fraud/unsoundness at wedding = Voidable (§12). Legitimacy of children stays protected under §16 HMA!",
          "Memory Trick: SC Art. 142 = Complete Justice Breakdown + Waive 6-Month §13B Cooling Off! Children of void marriage still inherit parents' property (§16)!",
          "SC Bench",
          "Order Granted",
          "Complete deadness proved cleanly.",
          "Divorce & fair alimony ordered!",
          "Art. 142 Relief",
        ],
        {
          question:
            "In Shilpa Sailesh v. Varun Sreenivasan (2023), what did the Supreme Court Constitution Bench affirm regarding irretrievable breakdown of marriage?",
          options: [
            "Only District Judges can dissolve marriages on irretrievable breakdown",
            "The Supreme Court may invoke Article 142 ('complete justice') to dissolve an irretrievably broken marriage even over one spouse's objection, and waive the 6-month cooling period",
            "The 6-month cooling period under §13B can never be waived",
            "Irretrievable breakdown requires minimum 20 years separation",
          ],
          correctIndex: 1,
          explanation:
            "In Shilpa Sailesh (2023), a 5-Judge Bench held that the Supreme Court can exercise Article 142 to grant divorce on irretrievable breakdown of marriage and waive the §13B(2) 6-month cooling period.",
          memoryFormula: "Shilpa Sailesh (2023) = SC Art. 142 Dissolves Dead Marriage + Waives 6-Month §13B Wait",
        }
      ),
      makeChapter(
        "fam-2",
        2,
        "Maintenance Across Religions: BNSS §144 (CrPC §125) & Rajnesh Rules",
        "BNSS §144 • CrPC §125 • Rajnesh v. Neha (2020)",
        "family_home",
        "Cast: Claimant Wife/Parents & Family Court",
        [
          "Securing Food & Shelter Without Waiting Years Across Statutes",
          "Imagine a divorced Muslim woman (`Mohd. Ahmed Khan / Shamima Farooqui`), an estranged Hindu spouse, AND elderly abandoned parents each applying for monthly maintenance—while respondent hides income across 3 overlapping cases!",
          "Secular Core: BNSS §144 (formerly CrPC §125) provides speedy summary maintenance to neglected wives, minor/disabled children, AND dependent parents irrespective of religion!",
          "Claimants",
          "Respondent",
          "We need swift monthly support for survival!",
          "I filed income tax claiming zero salary!",
          "Maintenance Claim",
        ],
        [
          "Rajnesh v. Neha Unified Rules: Mandatory Affidavits + Date of Application!",
          "To stop hiding assets or paying duplicate awards across HMA §24, DV Act §20, and BNSS §144: (1) BOTH sides must file transparent Assets & Liabilities Affidavits; (2) Maintenance runs from the DATE OF APPLICATION (not late final order!); (3) Awards under earlier laws get set-off/adjusted!",
          "2024 Landmark (`Mohd. Abdul Samad`): Even divorced Muslim women can seek BNSS §144/CrPC §125 maintenance alongside 1986 Act protections!",
          "Affidavit Check",
          "Date Rule",
          "Full bank/asset affidavit mandatory!",
          "Payable from Date of Application!",
          "Rajnesh v. Neha",
        ],
        [
          "Preventing Vagrancy & Destitution Across India",
          "Remember: 'Able-bodied husband' cannot dodge maintenance merely saying he's unemployed—earning capacity counts (`Shamima Farooqui`).",
          "Memory Trick: BNSS §144 (125 CrPC) = Secular Quick Relief; Rajnesh = Mandatory Asset Affidavit + Date of Application + Set-Off!",
          "Family Bench",
          "Monthly Relief",
          "Hidden cash exposed via affidavit.",
          "Maintenance ordered from Application Date!",
          "BNSS §144",
        ],
        {
          question:
            "Under the Supreme Court's binding guidelines in Rajnesh v. Neha (2020), from which date is maintenance ordinarily ordered payable, and what must both parties file?",
          options: [
            "Payable from date of final judgment only; oral statements suffice",
            "Payable from the Date of Filing Application; both parties must file standardized Disclosure Affidavits of Assets & Liabilities",
            "Payable only after 1 year of marriage breakdown",
            "Only the claimant files an affidavit",
          ],
          correctIndex: 1,
          explanation:
            "Rajnesh v. Neha mandated that maintenance be awarded from the date of filing the application and required both parties to file detailed Disclosure Affidavits of Assets and Liabilities alongside set-off adjustments across statutes.",
          memoryFormula: "Rajnesh v. Neha = Date of Application + Mutual Asset Affidavits + Cross-Statute Set-Off",
        }
      ),
      makeChapter(
        "fam-3",
        3,
        "Daughter's Coparcenary Birthright: Vineeta Sharma (2020)",
        "Hindu Succession (Amendment) Act 2005 §6 • Vineeta Sharma",
        "family_home",
        "Cast: Daughter Meera, Brother & Ancestral Joint Family Land",
        [
          "Did Father Need to Be Alive on 9 September 2005?",
          "Meera's father passed away in 1998 holding undivided ancestral Mitakshara coparcenary farmland. In 2015, her brother denies Meera's share arguing: 'The 2005 Amendment came AFTER Papa died—so you're NOT a coparcener!'",
          "Old Conflict: Two conflicting SC rulings (`Prakash v. Phulavati` vs `Danamma`) puzzled students for years!",
          "Brother",
          "Daughter (Meera)",
          "Father died before 9 Sept 2005—only sons inherit!",
          "Birth makes me a coparcener, not Father's survival date!",
          "Ancestral Land",
        ],
        [
          "Vineeta Sharma v. Rakesh Sharma (2020) Overrules Phulavati!",
          "3-Judge Bench holds cleanly: A daughter becomes a coparcener BY BIRTH exactly like a son under amended Section 6 HSA! Whether her father was living or dead on 9 September 2005 is IRRELEVANT—so long as no registered partition happened before 20 Dec 2004!",
          "Partition Proof Trap: Claiming an old 'oral partition' before 20 Dec 2004 fails unless backed by contemporaneous public/registered documents or decree!",
          "Birthright Test",
          "2004 Cutoff",
          "Father dead in 1998? Irrelevant—Meera gets equal share!",
          "Only pre-20 Dec 2004 registered partition bars!",
          "Vineeta Sharma",
        ],
        [
          "Retroactive Right by Birth — Not Retrospective!",
          "Justice Arun Mishra explained: Amended §6 operates 'retroactively' because the status conferred in 2005 attaches to an antecedent event (her birth)—treating daughters equally in every way!",
          "Memory Trick: Vineeta Sharma (2020) = Daughter Coparcener BY BIRTH (Father alive in 2005 NOT needed; Partition Cutoff = Registered Deed before 20 Dec 2004!).",
          "Equal Coparcener",
          "Meera Wins Share",
          "Son and Daughter take equal birthright shares!",
          "Equal Karta & Coparcener rights!",
          "HSA §6 Rule",
        ],
        {
          question:
            "Karan's father passed away in 2001 leaving undivided Mitakshara ancestral property, with no registered partition executed before December 2004. In 2024, Karan claims his married sister Sunita gets zero coparcenary share because their father died before the 2005 Amendment. Under Vineeta Sharma (2020), who wins?",
          options: [
            "Karan wins—both father and daughter had to be alive on 9 September 2005",
            "Sunita wins an equal coparcenary share by birth regardless of whether her father was alive in 2005",
            "Sunita loses right upon marriage",
            "Property reverts to State escheat",
          ],
          correctIndex: 1,
          explanation:
            "In Vineeta Sharma v. Rakesh Sharma (2020), the Supreme Court held that daughters hold coparcenary status by birth under substituted §6 HSA irrespective of whether the father was alive on 9 September 2005 (barring only genuine partitions before 20 Dec 2004).",
          memoryFormula: "Vineeta Sharma (2020) = Equal by BIRTH (Father Alive in 2005 NOT Required!)",
        }
      ),
      makeChapter(
        "fam-4",
        4,
        "Child Custody & Adoption: Best Interests Paramountcy",
        "Hindu Minority & Guardianship Act §§6, 13 • GWA • JJ Act 2015",
        "family_home",
        "Cast: Wealthy Parent, Caring Parent & Family Judge",
        [
          "Who Raises a 6-Year-Old When Parents Separate?",
          "Wealthy Father earns ₹5 Lakhs/month and argues under §6(a) HMGA he is 'Natural Guardian' of their 6-year-old child. Mother earns modestly, yet has cared daily for the child near school & loving grandparents.",
          "Statutory Balance: While §6 lists natural guardian rules (note: `Githa Hariharan` read 'after' father to cover mother's active guardianship too!), §13 overrides everything!",
          "Natural Guardian Plea",
          "Section 13 Test",
          "I earn higher income and am statutory father!",
          "Only ONE question rules: Welfare of the Child!",
          "6-Year-Old's Home",
        ],
        [
          "Section 13 HMGA + Githa Hariharan: Welfare Over Cash or Ego!",
          "The Court applies Section 13 HMGA: Welfare (emotional bond, stability, schooling, health, comfort) is the PARAMOUNT consideration—money alone NEVER buys custody! Plus for children under 5, mother ordinarily holds custody.",
          "JJ Act Adoption Update: CARA governs secular orphan/surrendered child adoptions across all communities; HAMA governs Hindu adoptions.",
          "Money vs Care",
          "Paramount Welfare",
          "Wealth ≠ Emotional security & school stability!",
          "Custody + generous visitation to other parent!",
          "Child Welfare",
        ],
        [
          "Visitation & Shared Parenting Safeguards",
          "Courts avoid turning children into parental battlegrounds—ensuring custody goes to the most nurturing environment while protecting regular non-custodial visitation.",
          "Memory Trick: §13 HMGA = Welfare Paramount Over Wealth/Gender; `Githa Hariharan` = Mother can act as active Natural Guardian even while father is alive!",
          "Family Court",
          "4/4 Family Done",
          "Child's emotional welfare wins cleanly!",
          "4/4 Family Law mastered!",
          "Family Mastery",
        ],
        {
          question:
            "In Githa Hariharan v. RBI (1999) read with Section 13 HMGA, how did the Supreme Court interpret 'father, and after him, the mother' under Section 6(a) regarding guardianship?",
          options: [
            "A mother can never act as natural guardian until the father passes away",
            "'After' does not mean only after death; where the father is wholly indifferent, absent, or unable, the mother can validly act as natural guardian, with child welfare paramount under §13",
            "Grandparents automatically outrank both parents",
            "Only financial earners qualify as guardians",
          ],
          correctIndex: 1,
          explanation:
            "In Githa Hariharan (1999), the Supreme Court held that 'after' means 'in the absence of' (not solely after death) to uphold constitutional gender equality, while §13 makes the child's welfare paramount.",
          memoryFormula: "§13 HMGA = Welfare Paramount | Githa Hariharan = Mother Acts When Father Absent/Indifferent",
        }
      ),
    ],
  },

  "property-real-estate": {
    domainId: "property-real-estate",
    courseTitle: "Property & Real Estate Law Story Mastery (TPA • Registration • RERA)",
    overview:
      "Understand Rule Against Perpetuity, Lis Pendens & Part Performance, Sale vs Mortgage vs Lease, Registration (§17/§49), and RERA protections.",
    chapters: [
      makeChapter(
        "prop-1",
        1,
        "Vested vs. Contingent Interest & Rule Against Perpetuity (§14)",
        "Transfer of Property Act 1882 §§13, 14, 19, 21",
        "family_home",
        "Cast: Grandfather Settlor, Son & Unborn Grandchild",
        [
          "Grandfather Tries Locking Up Family Mansion for 150 Years!",
          "Settlor writes a deed: 'House goes to Son for life, then to Unborn Grandson ONLY when Grandson turns 30 years old!' Can an ancestor tie up property across centuries like a ghost hand?",
          "TPA Rule (§10): Absolute restraint on selling transferred property is VOID!",
          "Grandfather",
          "TPA Guardrail",
          "No grandchild shall ever touch it until turning 30!",
          "Wait—§13 & §14 bar tying up property forever!",
          "Locked Will",
        ],
        [
          "Section 13 (Unborn Absolute Gift) + Section 14 (Perpetuity Cutoff)",
          "Two strict gates protect unborn transfers: (1) Under TPA §13, a gift to an unborn person MUST confer WHOLE remaining interest (no limited life estate to unborn!). (2) Under §14, vesting cannot wait beyond Living Life(s) + Minority (18 years) of the unborn!",
          "Why 'Age 30' Failed: Because 30 exceeds Age of Majority (18), leaving property tied up past Son's life + 18 years—violating §14!",
          "Vested (§19)",
          "Perpetuity (§14)",
          "Vested = Fixed Present Right (passes on death)!",
          "Max Wait = Living Life(s) + Age 18 Only!",
          "§13 & §14 TPA",
        ],
        [
          "Vested (§19) vs. Contingent (§21) Litmus Test",
          "Event CERTAIN to happen (e.g., 'upon A's death') = VESTED immediately! Event UNCERTAIN ('if B tops Bar Exam') = CONTINGENT until condition completes!",
          "Memory Trick: Unborn Gift = Must Be WHOLE (§13) & Vest By Age 18 (§14)! Certain Event = Vested (§19) | Uncertain Event = Contingent (§21)!",
          "Property Bench",
          "Free Market Safe",
          "Property stays freely alienable across generations!",
          "§13–21 TPA mastered!",
          "Perpetuity Rule",
        ],
        {
          question:
            "Under Section 14 of the Transfer of Property Act, 1882 (Rule Against Perpetuity), what is the maximum period for which vesting of property may be postponed after the lifetime of existing living persons?",
          options: [
            "100 years regardless of beneficiaries",
            "Until the unborn ultimate beneficiary reaches Age 25",
            "Until the minority (18 years) of the unborn person in existence at the expiration of the living interest(s)",
            "Forever for agricultural estates",
          ],
          correctIndex: 2,
          explanation:
            "Section 14 TPA restricts postponement of vesting to the lifetime of one or more living persons PLUS the minority (18 years) of the unborn beneficiary existing when the last prior interest ends.",
          memoryFormula: "§14 Perpetuity Max = Living Life(s) + 18 Years Minority (AND §13: Unborn Must Get Whole Interest!)",
        }
      ),
      makeChapter(
        "prop-2",
        2,
        "Litigation Sales & Written Agreements: Lis Pendens (§52) & Part Performance (§53A)",
        "TPA §§52, 53A • Fraudulent Transfers (§53)",
        "civil_contract",
        "Cast: Litigating Owner (A), Buyer (Z) & Court",
        [
          "Owner Quietly Sells Disputed Bungalow Mid-Lawsuit!",
          "While A and Rival B are fighting a title suit over Bungalow X in Civil Court, A rushes to Registrar and sells Bungalow X to innocent Buyer Z! Does Z get clean title overriding Rival B?",
          "Equitable Shield (§52): Nothing new can safely alter disputed property rights mid-trial!",
          "Seller A",
          "Court Pending Suit",
          "Quick! Let me sell Bungalow X before judgment comes!",
          "Lis Pendens (§52) freezes the Buyer's fate to the decree!",
          "Mid-Trial Sale",
        ],
        [
          "§52 Doesn't Make Mid-Suit Sale 'Void' — It Subordinates Buyer Z to Final Decree!",
          "Crucial Exam Distinction: If Seller A wins the suit, Buyer Z keeps the bungalow cleanly. If Rival B wins the title suit, Buyer Z loses title AUTOMATICALLY because he bought pendente lite!",
          "Bonus Shield — Part Performance (§53A TPA): If Buyer holds a written signed contract, paid/ready to pay, AND took possession, Seller cannot evict him cleanly (Note: Shield ONLY, not Sword + post-2001 needs Registration for §53A transfer protection!).",
          "Lis Pendens (§52)",
          "Part Perf. (§53A)",
          "Buyer bound strictly by final Court decree!",
          "Written + Possession = Defensive Shield (post-2001 reg)!",
          "§52 & §53A",
        ],
        [
          "Notice Also §53 Fraudulent Transfer Against Creditors",
          "Transferring property solely to defeat/delay creditors is VOIDABLE at creditors' option (§53)—though bona fide buyers for value in good faith stay protected!",
          "Memory Trick: §52 Lis Pendens = Buyer Subordinated to Lawsuit Outcome | §53A Part Performance = Shield Only (Needs Registered Contract post-2001)!",
          "Property Equity",
          "Title Certainty",
          "Buyers must always verify pending suits!",
          "§§52, 53, 53A crystal clear!",
          "Buyer Shields",
        ],
        {
          question:
            "While Suit X over land title between Priya and Dev is pending in Civil Court, Dev sells the disputed land to Karan. Ultimately Priya wins the suit. What is the legal status of Karan's purchase under TPA Section 52?",
          options: [
            "Karan keeps the land because he paid full market cash",
            "The transfer is subservient to the decree under Lis Pendens (§52), so Karan takes nothing against Priya's successful decree",
            "Priya must re-file a separate 10-year suit against Karan",
            "Dev goes to jail automatically while Karan keeps title",
          ],
          correctIndex: 1,
          explanation:
            "Under Section 52 TPA (Lis Pendens), a pendente lite transfer is not void ab initio, but the transferee is strictly bound by the result of the pending litigation and loses against the successful party.",
          memoryFormula: "§52 Lis Pendens = Buyer Bound by Final Decree | §53A = Written + Possession Shield (Reg post-2001)",
        }
      ),
      makeChapter(
        "prop-3",
        3,
        "Sale vs. Mortgage vs. Lease & Registration Rule (§17 / §49)",
        "TPA §§54, 58, 105 • Registration Act §§17, 49 • Suraj Lamp (2011)",
        "commerce_tax",
        "Cast: Seller, Buyer & Sub-Registrar",
        [
          "Buying a ₹60 Lakh Flat Using Only Notarized Power of Attorney (GPA)!",
          "To dodge stamp duty, Buyer pays ₹60 Lakhs and gets only a notarized Agreement to Sell + General Power of Attorney ('GPA Sale') with ZERO registered Sale Deed!",
          "Mandatory Statutory Rule: Immovable property sale ≥₹100 MUST be by Registered Instrument (§54 TPA + §17 Registration Act)!",
          "GPA Buyer",
          "Supreme Court (Suraj Lamp)",
          "I paid ₹60 Lakhs and hold notarized GPA papers!",
          "Unregistered GPA/Will/Agreement conveys ZERO ownership!",
          "Unregistered Paper",
        ],
        [
          "Suraj Lamp (2011) + §49 Registration Consequences",
          "Under `Suraj Lamp & Industries v. State of Haryana`, a GPA/Agreement-to-Sell NEVER conveys title or ownership (`§54 TPA`). Under §49 Registration Act, an unregistered compulsory document CANNOT affect immovable property (usable ONLY for collateral purpose or §49 Specific Performance suit!).",
          "Compare Transactions: Sale (§54) = Transfer of Ownership; Mortgage (§58) = Security Interest for Loan (Equity of Redemption: 'Once a Mortgage, Always a Mortgage!'); Lease (§105) = Right to Enjoy (>1 yr needs registration §107).",
          "Sale / Lease / Mortgage",
          "§49 Collateral",
          "Sale=Ownership | Mortgage=Security | Lease=Enjoyment",
          "Unregistered deed = No title (Collateral/Suit use only)!",
          "Suraj Lamp",
        ],
        [
          "Once a Mortgage, Always a Mortgage!",
          "No lender can sneak a 'clog on redemption' bar preventing a borrower from repaying principal+interest to reclaim mortgaged land!",
          "Memory Trick: ≥₹100 Sale / >1-Yr Lease = Registered (§17)! GPA Sales = NO Title (`Suraj Lamp`)! Mortgage = Always Redeemable!",
          "Title Verified",
          "Clear Distinctions",
          "Always insist on Registered Sale Deed!",
          "§§54, 58, 105 & §17/§49 mastered!",
          "Registration Lock",
        ],
        {
          question:
            "A buyer pays full price for an urban apartment and executes only a notarized General Power of Attorney (GPA) and Agreement to Sell without registering a Sale Deed. Under TPA §54 and Suraj Lamp (2011), does the buyer acquire legal ownership?",
          options: [
            "Yes, once possession is handed over with notarization",
            "No—immovable property ownership passes ONLY via a duly stamped and registered Conveyance/Sale Deed; GPA does not transfer title",
            "Yes, if electricity bills shift to buyer's name",
            "Yes, after 6 months of stay",
          ],
          correctIndex: 1,
          explanation:
            "In Suraj Lamp & Industries v. State of Haryana (2011), the Supreme Court affirmed under TPA §54 and Registration Act §17 that GPA/SA/Will transactions do not convey legal title; only a registered Sale Deed does.",
          memoryFormula: "Suraj Lamp = No GPA Title (Registered Sale Deed Mandatory §54) | Mortgage = Equity of Redemption Cannot Be Clogged",
        }
      ),
      makeChapter(
        "prop-4",
        4,
        "RERA Homebuyer Protections & 70% Escrow Shield",
        "RERA 2016 §§4, 11, 14, 18",
        "commerce_tax",
        "Cast: Homebuyer, Promoter & RERA Authority",
        [
          "Builder Delays Possession 3 Years & Diverts Cash to Another Project",
          "Promoter collected 90% payment from 200 flat buyers promising Dec 2022 possession, used funds to buy land elsewhere, and leaves towers half-built in 2025!",
          "Pre-RERA Chaos: Buyers had to fight slow civil suits without transparent project timelines.",
          "Delayed Homebuyers",
          "RERA Regulator",
          "Towers are stalled & builder moved our money elsewhere!",
          "RERA's 70% Escrow + §18 Refund/Interest Rule triggers!",
          "RERA Shield",
        ],
        [
          "Four Unbeatable Buyer Weapons Inside RERA 2016",
          "(1) Mandatory Registration before advertising/selling (>500 sq m / >8 units); (2) 70% Escrow Account—money deposited strictly for THAT project's land & construction only! (3) Transparent Carpet Area pricing (banning misleading 'super built-up' tricks); (4) Section 18: Buyer chooses EITHER Full Refund + Prescribed Interest OR Delay Interest for every month delayed + 5-Yr Structural Defect Liability (§14(3))!",
          "Arbitration Clause Trap (`Emaar MGF`): RERA statutory remedies remain available despite builder's private Arbitration clause!",
          "70% Escrow (§4)",
          "§18 Choice Rights",
          "70% funds locked to project completion!",
          "Refund + Interest OR Stay + Monthly Delay Interest!",
          "§18 Remedies",
        ],
        [
          "Appeal Chain: RERA Authority -> REAT -> High Court",
          "If Promoter appeals against RERA refund/penalty order to the Appellate Tribunal (REAT), Promoter must first deposit minimum 30% of penalty/total sum under §43(5)!",
          "Memory Trick: RERA = 70% Escrow + Carpet Area + §18 Refund/Delay Interest + 5-Yr Structural Warranty (§14)!",
          "RERA Relief",
          "4/4 Property Done",
          "Homebuyers win full §18 refund + interest!",
          "4/4 Property & Real Estate mastered!",
          "RERA Complete",
        ],
        {
          question:
            "A RERA-registered builder fails to deliver possession on the promised contract date. Under Section 18 of RERA 2016, what legal choices belong to the buyer?",
          options: [
            "Only wait indefinitely until builder finishes without any interest",
            "Choose either to withdraw from the project with full refund plus prescribed interest & compensation, OR continue with monthly delay interest until handover",
            "Cancel only if 75% of all buyers sign a joint suit",
            "Only claim structural defect repair",
          ],
          correctIndex: 1,
          explanation:
            "Section 18 of RERA 2016 gives homebuyers an unqualified choice upon builder delay: either exit with full refund + prescribed interest & compensation, or remain and receive monthly interest for every month of delay until possession.",
          memoryFormula: "RERA Trio = 70% Project Escrow (§4) + 5-Yr Structural Warranty (§14) + Buyer Refund/Interest Choice (§18)",
        }
      ),
    ],
  },

  "labour-employment": {
    domainId: "labour-employment",
    courseTitle: "Labour & Employment Law Story Mastery (Industry • IR Code • Wages • POSH)",
    overview:
      "Master the Bangalore Water Supply 'Industry' triple test, retrenchment & strike rules (IR Code 2020), wage & gratuity protections, and POSH Act workplace inquiry duties.",
    chapters: [
      makeChapter(
        "lab-1",
        1,
        "What Counts as 'Industry'? (Bangalore Water Supply Triple Test)",
        "ID Act §2(j) / IR Code 2020 §2(p) • Triple Test (1978)",
        "civil_contract",
        "Cast: Hospital Workers Union & Charitable Hospital Management",
        [
          "Charitable Hospital Argues: 'No Profit Motive = No Labour Protection!'",
          "Nurses and sweepers at a large charitable hospital are fired abruptly without retrenchment notice. Management claims: 'We aren't a commercial factory—we make zero profit!'",
          "Question: Does 'Industry' depend on profit motive or on how work is organized?",
          "Management",
          "Workers Union",
          "We are a non-profit charitable hospital—not an 'Industry'!",
          "Look at your systematic employer-employee setup!",
          "Triple Test Gate",
        ],
        [
          "Justice Krishna Iyer's Famous 3-Part Triple Test (1978)",
          "Under `Bangalore Water Supply v. A. Rajappa`, ANY activity counts as an 'Industry' if it meets 3 traits: (1) Systematic activity; (2) Organized by co-operation between employer & employee; (3) For producing/distributing goods or services calculated to satisfy human wants!",
          "Key Exclusions: Purely sovereign functions (judiciary, police, defence), purely personal domestic help, and charitable institutions ONLY where ALL work runs on selfless volunteer service—NOT paid regular staff!",
          "Triple Test",
          "Dominant Nature",
          "Systematic + Employer-Employee + Goods/Services!",
          "Profit motive irrelevant! Sovereign functions excluded!",
          "Rajappa Test",
        ],
        [
          "2020 IR Code §2(p) Codifies Triple Test Expressly!",
          "Note how the Industrial Relations Code, 2020 embeds the Bangalore Water Supply criteria while cleanly excluding charitable/philanthropic institutions and sovereign government work.",
          "Memory Trick: Industry Triple Test = (1) Systematic + (2) Employer-Employee Co-op + (3) Satisfies Human Wants (No Profit Needed!).",
          "Labour Court",
          "Workers Protected",
          "Hospital with regular staff = Industry!",
          "Workers win full statutory protection!",
          "§2(p) IR Code",
        ],
        {
          question:
            "Under the Supreme Court's Triple Test in Bangalore Water Supply v. A. Rajappa (codified in IR Code §2(p)), which factor is IRRELEVANT when deciding if an enterprise is an 'Industry'?",
          options: [
            "Whether there is systematic activity",
            "Whether employer-employee cooperation exists",
            "Whether there is a profit motive or capital-gain objective",
            "Whether it is strictly a sovereign defence/judicial function",
          ],
          correctIndex: 2,
          explanation:
            "The absence of a profit motive or gainful objective is legally irrelevant under the Triple Test so long as systematic activity, employer-employee cooperation, and production/service delivery occur (subject to sovereign/charitable exclusions).",
          memoryFormula: "Triple Test = Systematic + Employer-Employee Co-op + Services/Goods (Profit Motive Irrelevant!)",
        }
      ),
      makeChapter(
        "lab-2",
        2,
        "Retrenchment, Closure (300-Worker Threshold) & Strike Notice",
        "ID Act Ch. VA/VB • Industrial Relations Code 2020 §§62, 70, 77",
        "commerce_tax",
        "Cast: Manufacturing Plant (180 Workers) & Union",
        [
          "Factory With 180 Workers Plans Sudden Layoff Without Govt Permission",
          "Under older Industrial Disputes Act Ch. VB, plants with 100+ workers needed prior Government approval before retrenchment/closure. Now under IR Code 2020, the threshold shifts to 300 workers—AND unions plan a sudden lightning strike tomorrow!",
          "Key Shift: Threshold shifted 100 ➔ 300 workers for prior Govt approval; Strike Notice extended to ALL industries!",
          "Employer (180 Staff)",
          "Trade Union",
          "Let's trim staff—wait, do we still pay compensation?",
          "We're calling a flash strike tomorrow morning!",
          "2020 IR Rules",
        ],
        [
          "Checking Notice, Compensation & Universal Strike Notice Rule",
          "Two crucial rules apply: (1) Even below 300 workers (Ch. IX vs X IR Code), Employer MUST follow 'Last Come, First Go' + 1-month Notice + 15 days average pay per completed year as Retrenchment Compensation! (2) Under IR Code §62, NO worker in ANY establishment (not just Public Utilities!) can strike without giving at least 14 days' prior notice!",
          "Bonus Retrenchment Definition: Terminating surplus staff for ANY reason OTHER than disciplinary punishment, voluntary retirement, superannuation, or non-renewal of fixed-term contract!",
          "Retrenchment Rules",
          "Strike Bar (§62)",
          "1-mo Notice + 15d Pay/Yr + Last Come First Go!",
          "Flash strike barred—14-Day Notice in ALL workplaces!",
          "IR Code 2020",
        ],
        [
          "Fixed-Term Employment Parity Secured",
          "Also notice: Fixed-term employees under IR Code 2020 gain proportionate statutory Gratuity even if their contract ends before 5 years!",
          "Memory Trick: IR Code Numbers: 300 = Prior Govt Nod; 15d/yr = Retrenchment Comp; 14-Day Strike Notice = EVERY Establishment!",
          "Industrial Tribunal",
          "Balanced Rules",
          "Both flash strikes & uncompensated layoffs barred!",
          "IR Code mechanics mastered!",
          "300 / 15d / 14d",
        ],
        {
          question:
            "What major change did Section 62 of the Industrial Relations Code, 2020 introduce regarding the requirement for workers to give advance notice before going on strike?",
          options: [
            "Removed strike notices completely",
            "Extended mandatory advance strike notice (minimum 14 days) to ALL industrial establishments, not just public utility services",
            "Allowed strikes only by managers",
            "Required 1 year's prior notice",
          ],
          correctIndex: 1,
          explanation:
            "Previously, advance strike notice applied mainly to Public Utility Services under ID Act §22. Section 62 of IR Code 2020 mandates advance notice before strikes/lockouts across ALL industrial establishments.",
          memoryFormula: "IR Code = 300-Worker Closure Nod + 15d/Yr Comp + 14-Day Advance Strike Notice Across ALL Industries",
        }
      ),
      makeChapter(
        "lab-3",
        3,
        "Minimum Wages, Floor Wage & 5-Year Gratuity Rule",
        "Code on Wages 2019 • Social Security Code 2020 • Gratuity",
        "commerce_tax",
        "Cast: Textile Worker & Wage Inspector",
        [
          "Employer Forces Worker to Sign 'Accepting Half Minimum Wage' Deal",
          "Struggling for work, a tailor signs a contract agreeing to ₹200/day when the State Minimum Wage is ₹450/day. Later, after 5 years' continuous service, he resigns and seeks Gratuity!",
          "Unwaivable Statutory Floor: Minimum Wage cannot be contracted away—paying below it infringes Article 23 Forced Labour (`PUDR Asiad Workers` 1982)!",
          "Employer",
          "Worker + Inspector",
          "You signed voluntarily for ₹200/day—so accept it!",
          "Statutory Minimum Wage & Art. 23 override waivers!",
          "Wage Floor",
        ],
        [
          "Floor Wage (Code on Wages §9) + Equal Remuneration + Gratuity Math",
          "Code on Wages 2019 merges 4 older wage laws: sets a binding National Floor Wage below which NO State can fix minimum wages, bans gender pay bias for 'same or similar work' (`Randhir Singh` Equal Pay), and ensures timely payout. For Gratuity (5 years continuous service -> 15 days wages × years), Social Security Code waives 5-year bar on death/disablement AND grants pro-rata gratuity to 1-year fixed-term contracts!",
          "PUDR Asiad Principle: Work paid below legal minimum wage is constitutionally treated as 'Begar' / Forced Labour under Article 23!",
          "Art. 23 + Wages Code",
          "Gratuity Formula",
          "Contract below Min Wage = VOID + Art. 23 Breach!",
          "Gratuity = (Last Wage ÷ 26) × 15 × Years (Fixed-Term 1 yr)!",
          "Asiad + Gratuity",
        ],
        [
          "Bonus & Claim Limitation Expanded to 3 Years",
          "Code on Wages unifies wage claims cleanly up to a uniform 3-year window instead of patchy 6-month bars!",
          "Memory Trick: < Min Wage = Art. 23 Forced Labour (`Asiad`) + National Floor Wage; Gratuity = 5 Yrs Continuous (or 1 Yr Fixed-Term / Death)!",
          "Wage Justice",
          "Benefits Secured",
          "Arrears + Gratuity paid cleanly!",
          "Wages & Social Security mastered!",
          "Floor Protected",
        ],
        {
          question:
            "In People's Union for Democratic Rights v. Union of India (Asiad Workers 1982), how did the Supreme Court characterize employment paid below the statutory minimum wage?",
          options: [
            "Valid freedom of contract under Article 19(1)(g)",
            "Illegal 'forced labour' prohibited under Article 23 because poverty compels workers to accept less than minimum wage",
            "Exempt during public infrastructure projects",
            "Purely a tort without constitutional dimension",
          ],
          correctIndex: 1,
          explanation:
            "In Asiad Workers (1982), the Supreme Court held that compulsion arising from economic necessity forcing a worker to accept less than the statutory minimum wage constitutes 'forced labour' under Article 23.",
          memoryFormula: "Paying < Minimum Wage = Art. 23 Forced Labour (`Asiad Workers`) | Floor Wage = Code on Wages §9",
        }
      ),
      makeChapter(
        "lab-4",
        4,
        "Workplace Safety: POSH Act 2013 & ICC Inquiry Rules",
        "Sexual Harassment of Women at Workplace (POSH) Act 2013 • Vishaka",
        "family_home",
        "Cast: Aggrieved Employee, ICC Chair & External NGO Member",
        [
          "Harassment During Offsite Client Trip in a 15-Employee Startup",
          "An employee faces unwelcome sexual advances from a senior manager during an outstation client trip. Her 15-employee startup argues: 'Wait—it happened at a hotel, not inside our office building, AND we don't even have a committee!'",
          "Vishaka Origin (1997): Supreme Court filled legislative void via CEDAW guidelines until POSH Act 2013 enacted!",
          "Startup HR",
          "POSH Rules",
          "15 staff & off-site hotel trip—our office isn't involved!",
          "≥10 Staff needs ICC + 'Extended Workplace' covers trips!",
          "Extended Office",
        ],
        [
          "Four Strict Mandatory Rules Under POSH Act 2013",
          "(1) Trigger Threshold = **10 or more** employees -> Mandatory Internal Complaints Committee (ICC)! (<10 goes to District Local Committee). (2) Composition: Woman Presiding Officer + **1 External NGO/Legal Member** + ≥50% women! (3) 'Extended Workplace' covers company transport, work trips & virtual/Zoom rooms! (4) Timelines: File within 3 months (+3 mo extension); Complete inquiry within **90 days**; Strict Confidentiality (§16)!",
          "Zero External Member Trap: Conducting a workplace inquiry WITHOUT an independent External Member invalidates the ICC finding!",
          "10+ Employees / 90d",
          "ICC Composition",
          "≥10 Staff = ICC | Outstation/Online = Workplace!",
          "Woman Chair + External NGO Member + 90-Day Finish!",
          "ICC Rules",
        ],
        [
          "Employer Penalty & Mandatory Annual Audit",
          "Failing to constitute an ICC draws ₹50,000 fine (doubling or licence cancellation on repeat!). Plus conciliation under §10 NEVER permits monetary settlement!",
          "Memory Trick: POSH Numbers: 10+ Staff = ICC; 3-Mo Filing; 90-Day Inquiry; ≥50% Women + 1 External Member; NO Money Conciliation (§10)!",
          "ICC Order",
          "4/4 Labour Done",
          "Fair confidential 90-day inquiry completes!",
          "4/4 Labour & Employment mastered!",
          "POSH Mastery",
        ],
        {
          question:
            "A 25-employee firm forms an Internal Complaints Committee (ICC) consisting of four internal employees (2 men, 2 women) with a Senior Woman Chair, but omits hiring an External NGO/expert member to save cost. Under POSH Act 2013 Section 4, is this ICC valid?",
          options: [
            "Yes, because at least 50% members are women",
            "No—Section 4(2)(c) strictly mandates at least one External Member from an NGO/association committed to women's cause or familiar with sexual harassment issues",
            "Yes, for companies under 50 staff",
            "Yes, if approved by the CEO",
          ],
          correctIndex: 1,
          explanation:
            "Section 4(2)(c) of the POSH Act, 2013 mandates an External Member alongside a Presiding Woman Officer and internal members (with ≥50% women). Omitting the external member renders the ICC improperly constituted.",
          memoryFormula: "POSH = ≥10 Staff -> ICC (Woman Chair + ≥50% Women + 1 External Member) | 3-Mo File | 90d Probe | No ₹ Settlement (§10)",
        }
      ),
    ],
  },

  "ip-law": {
    domainId: "ip-law",
    courseTitle: "Intellectual Property (IP) Law Story Mastery (Patents • Copyright • Trademarks • GI)",
    overview:
      "Master Section 3(d) pharma evergreening, Idea-Expression dichotomy & Fair Dealing, Passing Off vs Trademark Infringement, and GI Tags through vivid stories.",
    chapters: [
      makeChapter(
        "ip-1",
        1,
        "Patents & Section 3(d): Blocking Pharma Evergreening (Novartis)",
        "Patents Act 1970 §§2(1)(j), 3(d) • Novartis AG (2013)",
        "commerce_tax",
        "Cast: Pharma Giant & Patent Controller / SC",
        [
          "20-Year Cancer Drug Patent Nears Expiry — Company Tweaks Its Salt!",
          "Just before its 20-year patent on a life-saving leukaemia drug expires, Pharma Giant swaps an existing salt form to 'Beta-Crystalline Form' claiming a fresh 20-year monopoly!",
          "Patent Trio: Novelty + Inventive Step (Non-Obvious) + Industrial Application — EXCEPT statutory exclusions under Section 3!",
          "Pharma Giant",
          "Patent Controller",
          "Our beta-crystalline form dissolves 30% better in lab!",
          "Does it prove enhanced THERAPEUTIC EFFICACY under §3(d)?",
          "Salt Form Tweak",
        ],
        [
          "Section 3(d) + Novartis (2013): Enhanced Solubility ≠ Enhanced Therapeutic Efficacy!",
          "In `Novartis AG v. Union of India` (2013), the Supreme Court denied the Glivec patent! For a new form of a KNOWN medicine, §3(d) bars patenting UNLESS it shows significant enhancement of THERAPEUTIC EFFICACY (healing effect in patients—not mere shelf life or 30% bioavailability/solubility)!",
          "Public Health Balance: Stops 'Evergreening' monopolies so affordable generics can serve patients after 20 years.",
          "Lab Physical Property",
          "§3(d) Healing Effect",
          "Mere stability or 30% solubility...",
          "Must prove ACTUAL medical cure improvement!",
          "Novartis 2013",
        ],
        [
          "Compulsory Licensing (§84) Safeguard Alongside §3(d)",
          "If a patented medicine stays unreasonably priced or unavailable after 3 years, Section 84 enables Compulsory Licensing (`Bayer v. Natco`)!",
          "Memory Trick: §3(d) (`Novartis`) = Same Molecule New Salt/Form Needs Proven THERAPEUTIC Efficacy (No Evergreening!).",
          "Affordable Generics",
          "Public Health",
          "Generic access unlocked after 20 yrs!",
          "§3(d) Patent mastery locked in!",
          "Novartis Rule",
        ],
        {
          question:
            "A pharmaceutical firm modifies a known antibiotic into a new crystal form that increases tablet hardness and storage shelf-life by 2 years, but shows no improved clinical curing power in patients. Under Section 3(d) & Novartis (2013), what happens to its patent application?",
          options: [
            "Granted automatically for 20 fresh years",
            "Refused under Section 3(d), because a new form of a known substance requires proven enhancement of THERAPEUTIC efficacy, not mere physical/stability benefits",
            "Granted for 10 years as a utility model",
            "Transferred to Copyright Registry",
          ],
          correctIndex: 1,
          explanation:
            "In Novartis AG v. Union of India (2013), the Supreme Court interpreted 'efficacy' in Section 3(d) for medicines strictly as 'therapeutic efficacy'—physical advantages like better shelf-life or flow alone cannot overcome §3(d).",
          memoryFormula: "Patents 3 Pillars = Novelty + Inventive Step + Utility | §3(d) Novartis = Therapeutic Efficacy Against Evergreening",
        }
      ),
      makeChapter(
        "ip-2",
        2,
        "Copyright: Idea-Expression Dichotomy & Fair Dealing (§52)",
        "Copyright Act 1957 §§13, 14, 52 • R.G. Anand (1978)",
        "cyber_cloud",
        "Cast: Playwright (Author A) & Filmmaker (Producer B)",
        [
          "Same Theme About Caste & Provincial Prejudice — Did Film Copy Play?",
          "Playwright writes a play about north-south regional marriage prejudice. Three years later, a Bollywood film explores the exact same social theme—yet uses totally original characters, scenes, and dialogues!",
          "Core Copyright Axiom (`R.G. Anand`): There is NO copyright in an IDEA, theme, historical event, or plot kernel—ONLY in its unique EXPRESSION!",
          "Playwright A",
          "Filmmaker B",
          "Hey! You stole my north-south prejudice theme!",
          "Ideas are free! Check if scenes & dialogue match!",
          "Idea vs Expression",
        ],
        [
          "R.G. Anand Spectator Test + Section 52 Fair Dealing Shields",
          "R.G. Anand asks: After seeing both, does an ordinary viewer get an unmistakable impression that the second work is a copy of the expression? Merely sharing a common social idea = ZERO infringement! Plus Copyright §52 protects Fair Dealing (research, review, teaching—`DU Photocopy / Chancellor Oxford`)!",
          "Term Check: Literary/Artistic works = Author's Life + 60 Years! (`Eastern Book Co.` = 'Modicum of Creativity' skill & judgment standard, NOT bare sweat of the brow!).",
          "Idea (Free)",
          "Expression (Protected)",
          "Common theme/fact -> Anyone may depict!",
          "Substantial copied expression -> Infringement (unless §52)!",
          "R.G. Anand",
        ],
        [
          "Moral Rights (§57) Survive Even Assignment!",
          "Remember Author's Special Rights (§57): Right to Paternity (credit) and Integrity (stop mutilation) survive even after selling economic copyright!",
          "Memory Trick: R.G. Anand = Idea Free / Expression Protected; Modicum of Creativity (`EBC v Modak`); Term = Life + 60 Years!",
          "Creator Shields",
          "Copyright Clear",
          "Ideas free; unique expression & moral credit guarded!",
          "§§14, 52 & 57 mastered!",
          "Life + 60 Yrs",
        ],
        {
          question:
            "A historian researches World War II events in a book. Two years later, a filmmaker reads the book, checks primary archives independently, and creates a movie dramatizing the same historical battles using fresh characters and original dialogue. Under R.G. Anand (1978), is there copyright infringement?",
          options: [
            "Yes, because the historian wrote about that battle first",
            "No—copyright protects only the author's original expression, never underlying historical facts, ideas, or themes",
            "Yes, unless the filmmaker credits the historian in opening titles",
            "Yes, under Trademark Passing Off",
          ],
          correctIndex: 1,
          explanation:
            "R.G. Anand v. Delux Films established that ideas, themes, historical events, and facts remain in the public domain; copyright protects only the original expression/arrangement.",
          memoryFormula: "Copyright = Expression Only (Not Ideas: R.G. Anand) | Modicum of Creativity (EBC) | Life + 60 Yrs | §52 Fair Dealing",
        }
      ),
      makeChapter(
        "ip-3",
        3,
        "Trademarks: Infringement vs. Passing Off & Lookalike Confusion",
        "Trade Marks Act 1999 §§9, 11, 27, 29 • Cadila Health (2001)",
        "commerce_tax",
        "Cast: Unregistered Local Brand vs. Lookalike Competitor",
        [
          "Two Cold Syrups With Almost Identical Phonetic Names!",
          "Company X sells 'FALCITAB' (not yet registered!) for years earning huge goodwill. Competitor launches 'FALCIPAR' in an identical blue carton targeting rural pharmacies where buyers rely on verbal recall!",
          "Core Split: Registration gives Statutory Infringement (§29); Unregistered brands rely on Common-Law PASSING OFF (§27(2))!",
          "Brand X (Unregistered)",
          "Lookalike Rival",
          "Buyers think your syrup is mine—and mistakes risk lives!",
          "Wait—you never even registered your mark!",
          "Lookalike Carton",
        ],
        [
          "Classical Trinity of Passing Off + Stricter Pharma Standard (Cadila 2001)",
          "Even WITHOUT registration, Company X wins Passing Off by proving the Trinity (`Reckitt`): (1) Goodwill/Reputation, (2) Misrepresentation causing confusion, (3) Damage! AND under `Cadila Health Care` (2001), for medicines/pharma, Courts apply an EXTRA-STRICT confusion threshold because mixing up drugs costs lives!",
          "Well-Known Marks (§29(4)): Top brands like 'Benz' or 'Tata' block unrelated goods too via Dilution protection!",
          "Passing Off Trinity",
          "Cadila Medicine Rule",
          "Goodwill + Deception + Harm (No Reg Needed)!",
          "Strictest phonetic test for medicines!",
          "Passing Off",
        ],
        [
          "10-Year Renewable Forever Trademark Lifecycle",
          "Unlike Patents (20 yrs) or Copyright (Life+60), Trademarks renew every 10 years INFINITELY so long as used & renewed!",
          "Memory Trick: Registered = §29 Infringement; Unregistered = Passing Off (Goodwill + Deception + Damage); Pharma = Strictest (`Cadila`)!",
          "Brand Protected",
          "10-Yr Infinite",
          "Confusing lookalike medicine halted!",
          "§§27, 29 & Cadila mastered!",
          "Trademark Shield",
        ],
        {
          question:
            "A well-known spice maker sells 'EVEREST CARE' for 15 years without filing a trademark registration. A rival starts selling inferior spices as 'EVREST CARE' in a near-identical red box. Can the first maker sue without registration?",
          options: [
            "No, Section 27(1) bars all remedies for unregistered trademarks completely",
            "Yes—via a Common-Law action for Passing Off preserved under Section 27(2), proving Goodwill, Misrepresentation, and Damage",
            "Only if it converts to a Geographical Indication",
            "Only before the Copyright Board",
          ],
          correctIndex: 1,
          explanation:
            "While Section 27(1) bars statutory infringement suits for unregistered marks, Section 27(2) expressly preserves the common-law remedy of Passing Off upon proving Goodwill, Misrepresentation, and Damage.",
          memoryFormula: "Registered = §29 Infringement | Unregistered = §27(2) Passing Off (Goodwill + Misrepresentation + Damage)",
        }
      ),
      makeChapter(
        "ip-4",
        4,
        "Geographical Indications (GI Tags) & Trade Secrets",
        "GI Act 1999 • 10-Yr Renewal • Collective Community Rights",
        "commerce_tax",
        "Cast: Darjeeling Tea Cooperative & Imposter Packer",
        [
          "Foreign Tea Packed in Siliguri Sold as 'Pure Darjeeling Tea'",
          "A packer buys cheap lowland tea from outside Darjeeling's altitude/climate zone, prints 'Pure Darjeeling Tea', and exports it at luxury prices!",
          "Individual vs Community IP: No single factory owns 'Darjeeling', 'Kanchipuram Silk', or 'Alphonso'—the ENTIRE regional producer community shares it!",
          "Imposter Packer",
          "Darjeeling Guild",
          "Only individual owners get IP protection—not towns!",
          "GI Act 1999 vests collective community rights in our soil!",
          "Origin Fraud",
        ],
        [
          "GI Tags: Origin-Linked Quality + Unassignable Community Heritage",
          "Geographical Indications protect goods whose quality/reputation owes essentially to their geographic region (natural climate or traditional skill). Registered for 10 years (renewable endlessly)—and unlike Trademarks, a GI CANNOT be assigned/sold away from its region!",
          "Compare Trade Secrets: Unlike Patents (public disclosure for 20 yrs), Trade Secrets (Coca-Cola formula) stay secret INDEFINITELY via NDAs & breach-of-confidence law—until independently reverse-engineered!",
          "GI Tag (Collective)",
          "Trade Secret (NDA)",
          "10-Yr Renewable + Tied Forever to Origin Region!",
          "Infinite Protection While Secret (No Registration)!",
          "GI vs Secret",
        ],
        [
          "Complete 4-Pillar IP Comparison Grid Locked In",
          "Compare durations effortlessly: Patent = 20 yrs (disclosed); Copyright = Life+60; Design = 10+5 yrs; Trademark = 10-yr infinite; GI = 10-yr infinite collective!",
          "Memory Trick: GI = Place + Community + Unassignable; Trade Secret = Confidential Forever Unless Reverse-Engineered!",
          "4-Pillar IP",
          "4/4 IP Law Done",
          "Patents, Copyright, TM & GI clearly mastered!",
          "4/4 IP Law cleared!",
          "IP Duration Grid",
        ],
        {
          question:
            "Which IP right belongs collectively to producers within a specific geographic origin, protects region-linked reputation/craftsmanship, and CANNOT be assigned or licensed to an outside manufacturer in another region?",
          options: [
            "Utility Patent",
            "Geographical Indication (GI) under the GI Act, 1999",
            "Literary Copyright",
            "Industrial Design",
          ],
          correctIndex: 1,
          explanation:
            "Under the Geographical Indications of Goods Act, 1999 (e.g., Darjeeling Tea, Banarasi Saree), GI is a collective community right tied strictly to geographic origin and cannot be assigned or licensed outside authorized regional producers.",
          memoryFormula: "Patent 20y | Copyright Life+60 | Trademark 10y∞ | GI 10y∞ (Collective & Unassignable!) | Trade Secret ∞ (NDA)",
        }
      ),
    ],
  },

  "tax-law": {
    domainId: "tax-law",
    courseTitle: "Tax Law Story Mastery (Art. 265 • Residence • GST ITC • GAAR/Avoidance)",
    overview:
      "Master constitutional authority to tax (Art. 265), 182-day residency math, strict exemption interpretation, GST Input Tax Credit chain, and McDowell vs Vodafone tax doctrines.",
    chapters: [
      makeChapter(
        "tax-1",
        1,
        "No Tax Without Law (Art. 265) & 182-Day Residency Math",
        "Constitution Art. 265 • Income Tax Act 1961 §5, §6",
        "commerce_tax",
        "Cast: Executive Official & Returning NRI Consultant",
        [
          "Can a Ministry Levy a 'Green Airport Surcharge' by Executive Circular?",
          "Ministry issues a crisp office circular collecting ₹500 'Airport Eco Tax' from passengers—without Parliament passing any Act! Meanwhile, Consultant Priya spends 185 days in India & asks if her global London salary gets taxed!",
          "Constitutional Bedrock (Art. 265): 'No tax shall be levied or collected EXCEPT by authority of LAW (enacted Statute, NEVER an executive memo)!'",
          "Officer (Circular)",
          "Taxpayer Priya",
          "Pay ₹500 eco-tax by our Ministry circular!",
          "Where is the enacted statute under Art. 265?!",
          "Circular Tax",
        ],
        [
          "Basic Residency Test (§6 ITA): 182 Days OR 60+365 Rule!",
          "For Income Tax, citizenship ≠ tax residence! An individual becomes 'Resident' if in India either: (A) ≥182 days in the Previous Year, OR (B) ≥60 days in Previous Year + ≥365 days across the 4 preceding years! (Special Relief: Indian citizens leaving for employment abroad get 182-day shield, not 60!).",
          "Scope Effect (§5): Resident & Ordinarily Resident (ROR) pays tax on GLOBAL income; Non-Resident (NR) pays tax ONLY on income received/accruing IN INDIA!",
          "Art. 265 Guard",
          "§6 Day-Count",
          "Circular tax struck down—needs Statute!",
          "182 Days (or 60+365) decides ROR vs NR!",
          "182-Day Rule",
        ],
        [
          "Remember Assessment Year vs. Previous Year!",
          "You earn income in Previous Year (e.g. 2024-25) and get assessed/taxed in Assessment Year (2025-26)!",
          "Memory Trick: Art. 265 = Tax Needs Statute (No Circulars!); §6 Residence = 182 Days (ROR = World Income; NR = India Income Only)!",
          "Tax Principle",
          "Day-Count Clear",
          "Circular invalid; global tax tied to days!",
          "Art. 265 & §6 mastered!",
          "ITA §§5–6",
        ],
        {
          question:
            "A Foreign Citizen works remotely from Bengaluru for 190 days during the Previous Year and earns consulting fees credited directly into her London bank account for a UK client. Under ITA §§5–6, why must she check Resident status cleanly?",
          options: [
            "Because citizenship alone exempts foreigners from Indian tax",
            "Because staying ≥182 days in the Previous Year makes her Resident in India regardless of citizenship (if ROR, global income is taxable; if RNOR, foreign income generally isn't unless business-controlled in India)",
            "Because bank location alone decides Income Tax residency",
            "Only Art. 265 applies to foreign citizens",
          ],
          correctIndex: 1,
          explanation:
            "Section 6 Income Tax Act turns strictly on physical day-count (≥182 days = Resident), NOT nationality/citizenship; ROR pays on global income while RNOR/NR pay primarily on Indian-sourced/received income.",
          memoryFormula: "Art. 265 = Statute Only | §6 Residence = Physical Days (182d / 60+365), NOT Citizenship!",
        }
      ),
      makeChapter(
        "tax-2",
        2,
        "Strict Tax Interpretation & Exemption Burden (Dilip Kumar)",
        "Commissioner of Customs v. Dilip Kumar & Co. (2018) • 5 Heads",
        "commerce_tax",
        "Cast: Importer, Tax Revenue & 5-Judge SC Bench",
        [
          "Ambiguity Inside a Customs Duty Exemption Notification!",
          "An importer imports Vitamin-E animal feed and claims a lower tax rate under an ambiguous Exemption Notification—arguing 'Every doubt in tax law goes in favour of Taxpayer!'",
          "Wait: That rule works for CHARGING sections—what about EXEMPTION notifications?!",
          "Importer",
          "5-Judge SC Bench",
          "Tax statutes always interpret ambiguity in taxpayer's favour!",
          "True for Charging Clauses—but Exemption Notifications reverse it!",
          "Exemption Clash",
        ],
        [
          "Dilip Kumar (2018) Landmark Split: Charging vs. Exemption Burden!",
          "5-Judge SC Bench settled the 2-way rule forever: (1) Ambiguity in a CHARGING/taxing provision goes in favour of the TAXPAYER (`Cape Brandy Syndicate`: no intendment/equity in tax!). (2) Ambiguity in an EXEMPTION notification goes strictly in favour of the REVENUE (`Dilip Kumar`)!",
          "Bonus Structure: Remember the **5 Heads of Income (§14 ITA)**: Salaries, House Property, Business/Profession (PGBP), Capital Gains, and Other Sources!",
          "Charging Clause",
          "Exemption Clause",
          "Doubt in Charge -> Taxpayer Wins!",
          "Doubt in Exemption -> Revenue Wins!",
          "Dilip Kumar",
        ],
        [
          "Capital vs. Revenue Receipt Litmus Check",
          "Selling a factory building (profit-making apparatus) = Capital Receipt (Capital Gains); selling goods produced inside = Revenue Receipt (PGBP)!",
          "Memory Trick: Tax Ambiguity Split: Charging Doubt -> Taxpayer | Exemption Doubt (`Dilip Kumar`) -> Revenue!",
          "5-Judge Verdict",
          "Clear Rule",
          "Importer claiming vague exemption loses!",
          "Dilip Kumar (2018) mastered!",
          "Tax Interpretation",
        ],
        {
          question:
            "Under the 5-Judge Supreme Court ruling in Commissioner of Customs v. Dilip Kumar & Co. (2018), if there is genuine ambiguity in a Tax EXEMPTION notification, how must the Court resolve the doubt?",
          options: [
            "Strictly in favour of the Taxpayer claiming exemption",
            "Strictly in favour of the Revenue (the exemption is interpreted strictly against the claimant)",
            "Split tax equally 50-50",
            "Strike down the Parent Tax Act under Article 14",
          ],
          correctIndex: 1,
          explanation:
            "Dilip Kumar (2018) overruled older cases to establish that while ambiguity in a taxing/charging provision favours the assessee, ambiguity in an Exemption notification must be strictly construed in favour of the Revenue.",
          memoryFormula: "Charging Doubt = Taxpayer Wins | Exemption Doubt (Dilip Kumar 2018) = Revenue Wins!",
        }
      ),
      makeChapter(
        "tax-3",
        3,
        "GST Supply, Destination Tax & Input Tax Credit (ITC) Chain",
        "Constitution Art. 246A, 279A • CGST/IGST Acts §§7, 9, 16",
        "commerce_tax",
        "Cast: Raw Maker, Factory, Shopkeeper & Final Consumer",
        [
          "Tracing Tax Without Tax-On-Tax ('Cascading') Across 3 States!",
          "Pre-GST Era charged VAT on top of Excise Duty ('tax on tax' cascading!). Now Raw Supplier sells cloth in Gujarat -> Factory stitches shirts -> Sells to Delhi Shopkeeper for ₹1,000 + GST!",
          "Dual GST Architecture (Art. 246A & GST Council Art. 279A): Intra-state = CGST + SGST; Inter-state = IGST!",
          "Factory (Gujarat)",
          "Shopkeeper (Delhi)",
          "Paid ₹50 GST on cloth; charging ₹100 IGST on shirt!",
          "Do I pay ₹100 + ₹50 = ₹150 tax all over again?!",
          "Supply Chain",
        ],
        [
          "How Input Tax Credit (ITC §16) Eliminates Cascading Completely!",
          "Factory already paid ₹50 Input Tax on cloth. When selling to Delhi Shopkeeper for ₹100 Output IGST, Factory deducts its ₹50 ITC and remits ONLY the ₹50 net value-added! Under §16 CGST Act, claiming ITC requires 4 pillars: Tax Invoice + Receipt of Goods + Supplier Actually Paid Govt + Return Filed!",
          "Destination Principle: Because it's consumed in Delhi, IGST revenue settles into Delhi (Destination State), NOT Gujarat!",
          "ITC (§16 Check)",
          "Destination Tax",
          "Pay Output Tax MINUS Verified Input Tax!",
          "Revenue flows to Consuming State (Art. 269A)!",
          "Zero Cascading",
        ],
        [
          "Mohit Minerals (2022): GST Council Recommendations Guide Cooperative Federalism",
          "Also recall GST §17(5) 'Blocked Credits' (no ITC on personal motor vehicles or employee club memberships!).",
          "Memory Trick: GST = Consumption/Destination Tax + Intra (C+S) / Inter (I) + §16 ITC Needs Paid Supplier & Invoice!",
          "GST Chain Clean",
          "No Double Tax",
          "Zero cascading across state borders!",
          "GST & ITC mechanics mastered!",
          "Art. 246A / §16",
        ],
        {
          question:
            "A Maharashtra wholesaler pays ₹18,000 GST on purchasing electronics and sells them to a Karnataka retailer collecting ₹27,000 IGST on the invoice. Assuming all §16 conditions are met, what net tax does the wholesaler remit, and why?",
          options: [
            "₹45,000 total to prevent state revenue loss",
            "₹9,000 (₹27,000 output IGST minus ₹18,000 Input Tax Credit) so GST taxes only incremental value added without cascading",
            "₹18,000 to Maharashtra only",
            "Zero tax on interstate sales",
          ],
          correctIndex: 1,
          explanation:
            "Under CGST §16 Input Tax Credit, the supplier offsets ₹18,000 input tax paid against ₹27,000 output IGST collected, remitting ₹9,000 net tax (preventing tax-on-tax cascading).",
          memoryFormula: "GST = Destination Consumption Tax | Intra=CGST+SGST | Inter=IGST | Net Pay = Output Tax − §16 ITC",
        }
      ),
      makeChapter(
        "tax-4",
        4,
        "Tax Planning vs. Tax Avoidance vs. Evasion (McDowell & GAAR)",
        "McDowell (1985) • Vodafone (2012) • Chapter X-A GAAR",
        "commerce_tax",
        "Cast: Legitimate Business, Sham Shell Structure & Tax Court",
        [
          "Three Ways Taxpayers Try Reducing Tax Bills",
          "Case A: Putting ₹1.5L into PPF deduction allowed by statute. Case B: Routing an Indian telecom buy through an empty Cayman Islands paper shell created purely for tax zeroing. Case C: Hiding cash sales off books!",
          "Critical Spectrum: Tax Planning (Legal) | Tax Avoidance (Grey Zone) | Tax Evasion (Illegal Crime!).",
          "Paper Shell",
          "Tax Bench",
          "Formally every Cayman paper looks neat!",
          "Let's test McDowell Sham vs Vodafone 'Look At' + GAAR!",
          "3-Way Spectrum",
        ],
        [
          "McDowell (1985) -> Vodafone (2012) -> Statutory GAAR!",
          "McDowell banned 'colourable devices' (fake shams pretending form without substance). Later Vodafone (2012) held genuine commercial offshore structures aren't void if judged by 'Look AT' (not 'Look Through') the whole deal—PROMPTING Parliament to enact statutory GAAR (General Anti-Avoidance Rules) targeting Impermissible Avoidance Arrangements lacking commercial substance!",
          "Rule of Thumb: If the SOLE main purpose of an arrangement is grabbing a tax benefit + lacks commercial substance -> GAAR re-characterizes it!",
          "Planning / Avoidance",
          "GAAR Test",
          "PPF = Legal Planning | Cash Hiding = Crime Evasion!",
          "No Commercial Substance -> GAAR overrides!",
          "GAAR Substance",
        ],
        [
          "Substance Over Sham Form Locked In",
          "Remember GAAR applies above ₹3 Crore tax-benefit threshold via strict Approving Panel safeguards!",
          "Memory Trick: Planning=Legal Incentive | Evasion=Fake Invoices/Crime | Avoidance=Colourable Sham Void (`McDowell` + GAAR Lacks Commercial Substance!).",
          "Tax Law Clear",
          "4/4 Tax Done",
          "Planning vs Sham vs GAAR clear!",
          "4/4 Tax Law mastered!",
          "Tax Mastery",
        ],
        {
          question:
            "A business sets up a shell intermediary step with zero employees, zero office, and zero commercial business purpose solely to manufacture a paper capital loss offsetting real operating profits. Under McDowell & GAAR, how is this classified?",
          options: [
            "Valid statutory Tax Planning encouraged by the Income Tax Act",
            "Impermissible Tax Avoidance / Colourable Device lacking commercial substance, subject to GAAR disallowance",
            "Protected under GST Input Tax Credit",
            "Exempt under Dilip Kumar",
          ],
          correctIndex: 1,
          explanation:
            "Arrangements lacking bona fide commercial substance entered solely/mainly to obtain a tax benefit constitute colourable devices (`McDowell`) / Impermissible Avoidance Arrangements (`GAAR` Ch. X-A ITA).",
          memoryFormula: "Planning=Legal Incentives | Evasion=Illegal Concealment | Avoidance/GAAR=Main Purpose Tax Benefit + Zero Commercial Substance",
        }
      ),
    ],
  },

  "banking-finance-ibc": {
    domainId: "banking-finance-ibc",
    courseTitle: "Banking, Finance & IBC Story Mastery (Lien • §138 Cheque • SARFAESI • IBC)",
    overview:
      "Master Banker's General Lien, NI Act §138 Cheque Bounce strict timelines, SARFAESI 60-day enforcement without suit, and IBC §14 Moratorium & §53 Waterfall.",
    chapters: [
      makeChapter(
        "bfi-1",
        1,
        "Banker-Customer Relationship, Guarantee & General Lien (§171)",
        "Contract Act §§126, 128, 171 • RBI Act • Banking Regulation Act",
        "commerce_tax",
        "Cast: Borrower-Depositor & Branch Manager",
        [
          "Bank Holds Two Accounts: Overdue Loan + Positive Fixed Deposit!",
          "Karan defaults on a ₹10 Lakh loan at Bank X, while ALSO holding ₹6 Lakhs inside an ordinary Fixed Deposit at Bank X—plus a sealed gold safe-deposit locker!",
          "Core Relationship: Normal Bank Deposit = Debtor (Bank) & Creditor (Customer)—NOT Trustee!",
          "Customer Karan",
          "Bank Manager",
          "You can't touch my Fixed Deposit or Locker to pay the loan!",
          "Wait—Contract §171 Banker's Lien treats FD differently from Safe Locker!",
          "Loan vs FD",
        ],
        [
          "General Lien (§171) + Right of Set-Off vs. Specific Safe Custody!",
          "Under Contract Act §171, Bankers hold a statutory GENERAL LIEN over ordinary securities/goods left in normal banking course (and Right to Combine/Set Off ordinary deposits against matured overdue loans!). HOWEVER, items placed specifically in Safe Custody / Sealed Lockers for a special purpose CANNOT be seized via General Lien!",
          "Co-Extensive Surety Liability (§128 ICA): Guarantor's liability is CO-EXTENSIVE with principal borrower—Bank can sue Guarantor FIRST without exhausting borrower's assets!",
          "Set-Off / §171 Lien",
          "Surety §128",
          "FD Set-Off YES! Sealed Safe Custody Locker NO!",
          "Bank can sue Guarantor immediately (§128)!",
          "§171 & §128 ICA",
        ],
        [
          "RBI Master Regulator Powers Locked In",
          "Section 35A Banking Regulation Act empowers RBI to issue binding public/monetary directions (even triggering IBC referrals!).",
          "Memory Trick: §171 Banker Lien = General Securities YES, Specific Safe-Deposit Custody NO; §128 Surety = Co-Extensive (Sue Guarantor Direct!).",
          "Banking Rules",
          "Clear Safeguards",
          "Ordinary set-off valid; safe deposit immune!",
          "§§128 & 171 mastered!",
          "Banker Duties",
        ],
        {
          question:
            "When a borrower defaults on a bank loan, and a solvent Guarantor argues 'Wait! The Bank must first sue and sell all the borrower's personal assets before asking me to pay!', how does Section 128 of the Contract Act respond?",
          options: [
            "Guarantor is correct—Bank must exhaust borrower assets first",
            "Unless contract states otherwise, a Surety's liability is CO-EXTENSIVE with the principal debtor, so the Bank can proceed straight against the Guarantor",
            "Guarantee expires upon the first default",
            "Only RBI can sue Guarantors",
          ],
          correctIndex: 1,
          explanation:
            "Under Section 128 Contract Act, the liability of the surety is co-extensive with that of the principal debtor unless otherwise provided; the creditor may pursue the surety directly without first exhausting remedies against the borrower.",
          memoryFormula: "§171 General Lien (Not Safe Custody) | §128 Surety Liability = Immediate & Co-Extensive!",
        }
      ),
      makeChapter(
        "bfi-2",
        2,
        "Cheque Dishonour (§138 NI Act): The Unforgiving Clock",
        "Negotiable Instruments Act 1881 §§138, 139, 141, 143A",
        "commerce_tax",
        "Cast: Payee (Neha) & Bounced Cheque Drawer (Raj)",
        [
          "₹5 Lakh Cheque Bounces: 'Insufficient Funds' — Don't Miss the Days!",
          "Raj issues a ₹5 Lakh cheque for legally enforceable debt. Payee Neha deposits it cleanly within 3 months—and Bank returns it unpaid marked 'Funds Insufficient'.",
          "Criminal + Quasi-Civil Hybrid: §138 carries up to 2 yrs jail / DOUBLE the cheque fine—AND §139 Presumption presumes enforceable debt automatically!",
          "Payee Neha",
          "Drawer Raj",
          "Check bounced today—do I run to Police or Magistrate tomorrow?",
          "First count the strict statutory 30 / 15 / 30 DAY clock!",
          "Bounced Cheque",
        ],
        [
          "The Golden NI Act §138 Timeline: 3 Mo -> 30d -> 15d -> 30d!",
          "(1) Present cheque within **3 months** (or validity); (2) Send Written Demand Notice within **30 DAYS** of receiving Bank Return Memo; (3) Give Drawer **15 DAYS** after receiving notice to pay cleanly; (4) If unpaid on Day 16, file Magistrate complaint within **30 DAYS** (`Dashrath Rupsingh` fixed by 2015 Amendment: Payee's home bank branch gets jurisdiction!).",
          "Director Vicarious Trap (§141): Not EVERY company director gets prosecuted—ONLY persons 'in charge of & responsible to the company for conduct of business' when cheque bounced!",
          "30 / 15 / 30 Clock",
          "Payee's Branch + §141",
          "30d Notice -> Wait 15d -> File in 30d!",
          "Court sits at Payee's collecting bank branch!",
          "NI §138 Clock",
        ],
        [
          "New Interim Compensation (§143A) Helps Victim Payees!",
          "Court can now order Drawer to pay up to 20% Interim Compensation right at pleading stage! Notice also 'Stop Payment' still triggers §138 (`Modi Cements`)!",
          "Memory Trick: NI §138 Clock = 3 Mo Validity -> 30d Notice -> 15d Pay Grace -> 30d Complaint @ Payee Bank + §139 Debt Presumption!",
          "Magistrate",
          "Cheque Enforced",
          "Strict 30-15-30 timeline met cleanly!",
          "NI Act §138 mastered!",
          "30-15-30 Rule",
        ],
        {
          question:
            "Neha receives a cheque return memo ('Account Closed') on 1st June. She sends a written §138 demand notice on 10th June, which Raj receives on 12th June. When does the cause of action arise to file a criminal complaint before the Magistrate?",
          options: [
            "Immediately on 1st June when bank returned the cheque",
            "Immediately on 12th June when Raj opened the demand notice",
            "On 28th June—ONLY after Raj fails to make payment within 15 clear days from 12th June receipt (then 30 days to file)",
            "After 6 months",
          ],
          correctIndex: 2,
          explanation:
            "Under NI Act §138 proviso (c) and §142, the cause of action arises only upon failure of the drawer to pay within 15 days of receiving the statutory demand notice (giving 30 days thereafter to file).",
          memoryFormula: "§138 Clock = Present ≤3 Mo -> Notice ≤30d -> Drawer Grace 15d -> Complaint ≤30d @ Payee's Branch!",
        }
      ),
      makeChapter(
        "bfi-3",
        3,
        "SARFAESI Act 2002: Fast Recovery Without Slow Civil Suits",
        "SARFAESI Act 2002 §§13(2), 13(3A), 13(4), 17 • Mardia Chemicals",
        "admin_bench",
        "Cast: Secured Creditor Bank & Defaulting Factory",
        [
          "Loan Turns NPA — Can Secured Bank Take Factory Possession Without Civil Decree?",
          "A secured bank's ₹4 Crore mortgage loan turns NPA (90+ days unpaid). Historically, recovery suits took 8 years while collateral rotted! Now SARFAESI empowers banks directly!",
          "Strict Gateways: Applies ONLY to Secured Creditors holding Security Interest (>₹1 Lakh & non-agricultural land!) after NPA classification.",
          "Secured Bank",
          "NPA Borrower",
          "Your loan is NPA—issuing 60-Day §13(2) Notice!",
          "How can you seize our factory without a Civil Judge?!",
          "NPA Security",
        ],
        [
          "Section 13(2) 60-Day Notice -> §13(3A) Reply -> §13(4) Possession -> DRT (§17)",
          "Mandatory Sequence: (1) Classify NPA + serve **60-Day Demand Notice (§13(2))**; (2) If borrower sends objections, Bank MUST consider & send reasoned reply within 15 days (`§13(3A)` added after `Mardia Chemicals`!); (3) If still unpaid after 60 days, Bank enforces **§13(4)** (possession/management/sale)! (4) Borrower appeals ONLY to DRT within 45 days (§17)—Civil Courts are BARRED (§34)!",
          "Mardia Fairness Rule: Pre-deposit (50%/25%) applies ONLY at DRAT appellate stage (§18)—NOT on initial §17 DRT challenge!",
          "60d + 15d Reply",
          "DRT Appeal (§17)",
          "§13(2) 60d Notice -> §13(3A) Reasoned Reply -> §13(4)!",
          "No Civil Suits (§34) -> DRT in 45 Days!",
          "SARFAESI Flow",
        ],
        [
          "Notice Also Celir LLP (2023) Redemption Cutoff Change!",
          "Remember `Celir LLP v. Bafna Motors` (2023): Post-2016 §13(8), borrower's Right of Redemption extinguishes the moment the AUCTION SALE NOTICE is published—not late at auction!",
          "Memory Trick: SARFAESI = NPA -> §13(2) 60d Notice -> §13(3A) Reasoned Reply -> §13(4) Seize -> DRT 45d (Redemption Ends @ Auction Notice!).",
          "Bank Recovery",
          "Fast Enforcement",
          "No 8-year suit wait; borrower protections intact!",
          "SARFAESI §13 & §17 mastered!",
          "60d / 45d DRT",
        ],
        {
          question:
            "After receiving a 60-day SARFAESI Section 13(2) notice, a borrower submits reasoned objections explaining why her account isn't an NPA. Before taking possession under §13(4), what mandatory duty does §13(3A) impose on the Bank?",
          options: [
            "Ignore the letter and seize next morning",
            "Consider the representation and communicate reasoned acceptance or rejection within 15 days",
            "Obtain High Court permission first",
            "Wait 1 full year",
          ],
          correctIndex: 1,
          explanation:
            "Enacted following Mardia Chemicals (2004), Section 13(3A) mandates the secured creditor to consider the borrower's objections and communicate reasons for non-acceptance within 15 days before exercising §13(4) enforcement.",
          memoryFormula: "SARFAESI = NPA -> §13(2) 60d Notice -> §13(3A) 15d Reasoned Reply -> §13(4) Action -> §17 DRT (45d)",
        }
      ),
      makeChapter(
        "bfi-4",
        4,
        "IBC 2016: Rescue Resolution, §14 Moratorium & §53 Waterfall",
        "Insolvency and Bankruptcy Code 2016 §§7, 9, 14, 29A, 30, 53",
        "commerce_tax",
        "Cast: Financial Creditor, CoC, RP & Defaulting Company",
        [
          "₹5 Crore Debt Default: Rescue the Viable Company Before Creditors Rip It Apart!",
          "When a steel company defaults on ₹5 Crore (>₹1 Cr threshold!), 40 different lenders race to grab machines via separate suits. IBC hits PAUSE via NCLT to save the going concern!",
          "Two Triggers: Financial Creditor (§7 — just Default, no prior notice needed!) vs Operational Creditor (§8–9 — needs 10-Day Demand Notice + NO pre-existing dispute!).",
          "Creditor (§7)",
          "NCLT (CIRP Start)",
          "Default > ₹1 Crore proved—admit CIRP!",
          "Order §14 Moratorium—freeze all separate suits!",
          "CIRP Admission",
        ],
        [
          "Section 14 Calm Period -> CoC Commercial Wisdom -> §53 Liquidation Waterfall!",
          "Upon CIRP admission: (1) **§14 Moratorium** freezes all suits, SARFAESI seizures & asset transfers; (2) **Committee of Creditors (CoC)** (Financial Creditors!) holds supremacy ('Commercial Wisdom'—`Essar Steel` / `K. Sashidhar`); (3) **§29A** bars defaulting promoters from bidding cheaply back for their own firm!; (4) If resolution fails -> Liquidation **§53 Waterfall** (CIRP costs FIRST -> Secured Creditors + Workmen 24 mo EQUALLY -> Unsecured -> Govt Dues -> Equity LAST!).",
          "Critical Govt Dues Surprise (`Rainbow Papers` vs Waterfall): Ordinary unsecured Govt statutory taxes sit BELOW unsecured financial creditors at rank #5 in §53!",
          "§14 + CoC + §29A",
          "§53 Waterfall",
          "Freeze Suits (§14) | No Defaulter Promoters (§29A)!",
          "Workmen+Secured Beat Govt Taxes in §53!",
          "§53 Waterfall",
        ],
        [
          "330-Day Resolution Goal & Homebuyers as Financial Creditors",
          "Homebuyers (`Pioneer Urban` 2019) rank as Financial Creditors inside CoC (subject to joint threshold under §7).",
          "Memory Trick: IBC = ₹1 Cr Default -> NCLT -> §14 Moratorium -> CoC Commercial Wisdom (No §29A Promoters!) -> §53 Waterfall!",
          "NCLT Resolution",
          "4/4 Banking/IBC Done",
          "Creditor hierarchy & rescue pipeline locked in!",
          "4/4 Banking & IBC mastered!",
          "IBC Pipeline",
        ],
        {
          question:
            "Under the Section 53 Insolvency Liquidation Waterfall in IBC 2016, where do ordinary unsecured Government tax dues rank relative to Workmen's 24-month pending wages and Secured Creditors?",
          options: [
            "Crown priority puts ordinary Government dues Rank #1 above everyone",
            "Workmen's 24-month dues & Secured Creditors (relinquishing security) rank Rank #2, clearly ABOVE unsecured Government dues (Rank #5)",
            "Equity shareholders take before Secured Creditors",
            "All creditors divide pro-rata identically",
          ],
          correctIndex: 1,
          explanation:
            "IBC 2016's Section 53 waterfall deliberately overturned colonial crown tax priority: insolvency costs come first (1), then secured creditors relinquishing security & 24-month workmen dues equally (2), ..., while general Central/State Government dues fall at tier (5).",
          memoryFormula: "IBC §53 = (1) CIRP Cost -> (2) Secured+24m Workmen -> (3) Unpaid Wages -> (4) Unsecured Fin -> (5) Govt Dues -> Equity",
        }
      ),
    ],
  },

  "cyber-data-privacy": {
    domainId: "cyber-data-privacy",
    courseTitle: "Cyber & Data Privacy Law Story Mastery (IT Act • Safe Harbour • DPDP 2023 • BSA)",
    overview:
      "Master cyber fraud offences (§§43/66/66C/D), Intermediary Safe Harbour (§79 & Shreya Singhal), India's DPDP Act 2023 consent/fiduciary duties, and BSA digital evidence.",
    chapters: [
      makeChapter(
        "cyb-1",
        1,
        "Hacking, Identity Theft & Cheating by Personation (IT Act)",
        "IT Act 2000 §§43, 66, 66C, 66D, 66F",
        "cyber_cloud",
        "Cast: Phisher & Bank Customer",
        [
          "Clone Banking Site Steals OTP & Drains Savings!",
          "An attacker registers a lookalike bank URL, phones Raj posing as bank support, harvests Raj's login password + OTP, and transfers ₹2 Lakhs online.",
          "Civil vs Criminal Split: IT Act §43 grants Civil COMPENSATION for unauthorized computer access; §66 adds CRIMINAL liability when done 'dishonestly or fraudulently'!",
          "Phisher",
          "Victim Raj",
          "Click this 'KYC Update' link & enter your OTP!",
          "Wait—my ₹2 Lakhs vanished in seconds!",
          "Fake KYC Portal",
        ],
        [
          "Mapping Each Cyber Trick to Its Exact IT Act Section",
          "(1) Civil unauthorized access/data extraction = **§43 Compensation**; (2) Adding dishonest/fraudulent mens rea = **§66 Hacking** (3 yrs); (3) Using someone else's password/digital signature = **§66C Identity Theft**; (4) Cheating via communication device impersonation = **§66D** (3 yrs)! (5) Disrupting Critical Information Infrastructure to threaten national security = **§66F Cyber Terrorism** (up to Life!).",
          "Overlap With BNS: §66D IT Act runs cleanly alongside BNS §318(4) cheating!",
          "§43 vs §66",
          "§66C vs §66D",
          "43=Civil Damage | 66=Dishonest Hacking!",
          "66C=Stolen ID/OTP | 66D=Impersonation Cheat!",
          "Cyber Offences",
        ],
        [
          "Section 66A Deleted Forever (Shreya Singhal 2015)!",
          "Crucial Constitutional Recall: Section 66A ('offensive messages') was STRUCK DOWN totally in `Shreya Singhal` (2015) for unconstitutional vagueness under Art. 19(1)(a)!",
          "Memory Trick: 43=Civil; 66=+Dishonest; 66A=DEAD (`Shreya Singhal`); 66C=Password/ID; 66D=Personation Cheat; 66F=Terrorism!",
          "Cyber Shield",
          "IT Act Core",
          "Phishing triggers §§66, 66C & 66D!",
          "§66A stays unconstitutional & dead!",
          "§§43–66F Map",
        ],
        {
          question:
            "A scammer creates a fake Instagram profile pretending to be a celebrity charity, uses another person's stolen Aadhaar OTP, and induces victims to send UPI payments. Which IT Act provisions specifically cover using stolen electronic credentials and cheating by personation via computer resource?",
          options: [
            "Section 66A only",
            "Sections 66C (Identity Theft) and 66D (Cheating by Personation using Computer Resource), alongside BNS §318",
            "Section 79 Safe Harbour",
            "Section 43 only (no criminal liability)",
          ],
          correctIndex: 1,
          explanation:
            "IT Act Section 66C penalizes fraudulent use of another's password/electronic signature/unique ID (Identity Theft), and Section 66D penalizes cheating by personation using any communication device or computer resource.",
          memoryFormula: "43 (Civil) -> 66 (+Dishonest) -> 66A (Struck Down!) -> 66C (ID Theft) -> 66D (Phishing Personation) -> 66F (Terror)",
        }
      ),
      makeChapter(
        "cyb-2",
        2,
        "Intermediary Safe Harbour (§79) & Shreya Singhal Reading Down",
        "IT Act §79 • IT Intermediary Guidelines Rules 2021",
        "cyber_cloud",
        "Cast: Social Platform & Aggrieved Defamation Claimant",
        [
          "User Uploads Illegal Content — Should Platform CEO Go to Jail Automatically?",
          "On a 50-million user video platform, an anonymous user uploads defamatory content. The target files a legal notice directly to the Platform claiming strict criminal liability!",
          "Policy Dilemma: Without protection, social media/ISPs would censor EVERY controversial post in panic!",
          "Claimant",
          "Social Platform",
          "A video on your server defames me—arrest your CEO!",
          "We are a neutral §79 conduit—did a Court order takedown?",
          "User Post",
        ],
        [
          "Shreya Singhal (2015) Defines 'Actual Knowledge' Strictly!",
          "Under §79 Safe Harbour, a neutral Intermediary is IMMUNE from third-party content liability IF it: (1) Doesn't initiate transmission, select receiver, or modify info; AND (2) Observes Due Diligence (2021 Rules: Grievance Officer, SSMI Traceability/Compliance); AND (3) Takes down swiftly upon **'Actual Knowledge'**!",
          "Golden Shreya Singhal Rule: 'Actual knowledge' in §79(3)(b) does NOT mean a private angry lawyer notice—it means an actual **COURT ORDER or Appropriate Government Notification** (so private bullies can't silence speech via spam notices)!",
          "§79 Neutrality",
          "Actual Knowledge",
          "Passive conduit + 2021 Due Diligence = Safe!",
          "Takedown triggered by COURT / GOVT Order!",
          "Shreya Singhal",
        ],
        [
          "Lose Immunity If You Conspire or Curate Actively!",
          "However, if an intermediary actively edits illegal content or conspires/abets, §79(3)(a) strips Safe Harbour immediately!",
          "Memory Trick: §79 Safe Harbour = Neutral Conduit + Due Diligence + Takedown on COURT/GOVT Order (`Shreya Singhal`)!",
          "Platform Safe",
          "Free Speech Safe",
          "Neutral platforms protected; Court orders honoured!",
          "§79 Safe Harbour mastered!",
          "IT Rules 2021",
        ],
        {
          question:
            "A private businessman emails a social media platform demanding immediate deletion of a customer's critical review, threatening to strip the platform's Section 79 Safe Harbour if not deleted in 24 hours. Under Shreya Singhal (2015), does a private notice strip §79 immunity?",
          options: [
            "Yes, any citizen email creates 'actual knowledge'",
            "No—'actual knowledge' under §79(3)(b) was read down to mean a Court Order or Appropriate Government Notification (plus 2021 rules grievance duties)",
            "Yes, only for banks",
            "Section 79 was struck down alongside §66A",
          ],
          correctIndex: 1,
          explanation:
            "In Shreya Singhal v. Union of India (2015), while striking down §66A, the Supreme Court saved §79 by reading down 'actual knowledge' to mean knowledge received via a Court order or Government notification under §69A.",
          memoryFormula: "§79 Immunity = Neutral Conduit + Due Diligence + Takedown on Court/Govt Order (`Shreya Singhal`)",
        }
      ),
      makeChapter(
        "cyb-3",
        3,
        "DPDP Act 2023: Notice, Clear Consent & Data Fiduciary Duties",
        "Digital Personal Data Protection Act 2023 §§4–17",
        "cyber_cloud",
        "Cast: App User (Data Principal) & App Company (Data Fiduciary)",
        [
          "App Buries 40-Page Tracking Clause Inside 'Agree to Flashlight App'!",
          "A free flashlight app pre-checks a hidden consent box harvesting contacts, location, and medical PDFs to sell to ad brokers. Enter India's DPDP Act 2023!",
          "Key Roles: Citizen = **Data Principal**; Collecting Entity = **Data Fiduciary**; Massive Entity = **Significant Data Fiduciary (SDF)**.",
          "Flashlight App",
          "User (Principal)",
          "You clicked tiny 'Agree' buried on page 39!",
          "DPDP demands Free, Specific, Informed Consent + Purpose Limitation!",
          "Data Harvest",
        ],
        [
          "6 Unbreakable Rules of DPDP Act 2023",
          "(1) Applies to DIGITAL personal data (or digitized offline data) in India OR profiling Indians abroad; (2) **Itemized Clear Notice** BEFORE consent (in English or 22 Schedule VIII languages!); (3) Consent must be **Free, Specific, Informed, Unconditional & Unambiguous**—withdraw anytime as easily as giving it!; (4) Data Erasure once purpose ends; (5) **Children (<18)**: Verifiable parental consent + NO tracking/behavioural ads!; (6) Breaches -> Penalties up to **₹250 Crore** by Data Protection Board!",
          "Legitimate Uses (§7): Specified voluntary sharing, medical emergencies, State subsidies/law & order don't need fresh popup consent.",
          "Consent & Notice",
          "Children & Fines",
          "Specific + Unbundled + Easy Withdrawal!",
          "No child tracking (<18) | Breaches up to ₹250 Cr!",
          "DPDP 2023 Core",
        ],
        [
          "Notice Also Data Principal Rights (§§11–14)",
          "Principals hold Rights to Access summary, Correction/Erasure, Grievance Redressal, and Nomination after death/incapacity!",
          "Memory Trick: DPDP 2023 = Principal (Citizen) -> Fiduciary (Collector) | Free/Specific Consent + Erasure + Child No-Track (<18) + ₹250 Cr Max Fine!",
          "Privacy Enforced",
          "Board Safeguard",
          "Hidden dark-pattern consent blocked cleanly!",
          "DPDP Act 2023 mastered!",
          "DPDP Pillars",
        ],
        {
          question:
            "Under the Digital Personal Data Protection (DPDP) Act, 2023, which special safeguards strictly govern processing the personal data of a child (person under 18 years)?",
          options: [
            "Teenagers aged 13+ can give independent behavioural tracking consent",
            "Verifiable parental/guardian consent is mandatory, AND tracking, behavioural monitoring, or targeted advertising directed at children is prohibited",
            "Child data can be sold freely if encrypted",
            "Only applies to government schools",
          ],
          correctIndex: 1,
          explanation:
            "Section 9 of the DPDP Act, 2023 defines a child as under 18, mandates verifiable parental consent, and prohibits processing likely to cause detrimental effect as well as tracking, behavioural monitoring, or targeted advertising aimed at children.",
          memoryFormula: "DPDP 2023 = Itemized Notice + Free/Specific Consent + <18 Child Consent & Zero Tracking + ₹250 Cr Max Breach Penalty",
        }
      ),
      makeChapter(
        "cyb-4",
        4,
        "Admissibility of Cloud, Phones & Chat Logs Under BSA 2023",
        "Bharatiya Sakshya Adhiniyam 2023 §§2(1)(d), 57, 61, 63",
        "digital_evidence",
        "Cast: Cyber Investigator, Defence Counsel & Trial Bench",
        [
          "Prosecutor Brings Phone WhatsApp Chats + Printed Bank PDF to Trial",
          "In court, Investigator carries BOTH: (A) The victim's actual original smartphone containing threatening chats, AND (B) An exported PDF/USB printout of office CCTV.",
          "2023 Digital Parity (BSA §61): No electronic record can be rejected MERELY because it is electronic/digital!",
          "Investigator",
          "Trial Bench",
          "Item A is the real phone; Item B is an exported USB copy!",
          "Separate Primary (§57) from Certified Copy (§63)!",
          "Phone vs USB",
        ],
        [
          "BSA §57 Expl. 4–7 (Primary) vs. BSA §63(4) Hash Certificate (Secondary)",
          "Original Smartphone + simultaneous multi-device cloud files = **PRIMARY Evidence (BSA §57 Expl. 4–7)**—admissible directly WITHOUT a §63 certificate! Copied USB/printout = **SECONDARY Evidence**, requiring a signed **BSA §63(4) Schedule Certificate** signed by Device Controller + Expert with **Hash Value**!",
          "Why Hash Matters: Proves zero 1-bit pixel or text tampering between extraction and courtroom display!",
          "BSA §57 (Original)",
          "BSA §63(4) (Copy)",
          "Original phone / cloud node = Primary (No Cert)!",
          "USB / Printout = Needs §63(4) + Expert + Hash!",
          "§57 vs §63",
        ],
        [
          "Pre-1 July 2024 Trials Follow IEA §65B (`Arjun Panditrao`)",
          "Both regimes demand strict integrity authentication so fabricated screenshots never convict innocent citizens.",
          "Memory Trick: Original Device = BSA §57 Primary (No Cert); Extracted Copy/Printout = BSA §63(4) + Hash + Expert!",
          "Evidence Clear",
          "4/4 Cyber Done",
          "Phone admitted under §57; USB under §63!",
          "4/4 Cyber & Privacy mastered!",
          "BSA Digital",
        ],
        {
          question:
            "How does Section 57 (Explanations 4–7) of the Bharatiya Sakshya Adhiniyam (BSA), 2023 treat an electronic file stored automatically and simultaneously across multiple computer resources, or an original smartphone recording produced itself in court?",
          options: [
            "Strictly as inadmissible hearsay",
            "As Secondary Evidence always needing two §63(4) certificates",
            "As PRIMARY Evidence admissible directly without requiring a §63 secondary-record certificate",
            "Only admissible in civil suits",
          ],
          correctIndex: 2,
          explanation:
            "Explanations 4–7 to Section 57 of BSA 2023 clarify that electronic/digital records produced from proper custody, video recordings, and files stored simultaneously across multiple computer systems are Primary Evidence themselves.",
          memoryFormula: "BSA Digital Split: Original Device / Simultaneous Nodes = §57 Primary (No Cert) | Exported Copy = §63(4) Cert + Hash",
        }
      ),
    ],
  },

  "international-law": {
    domainId: "international-law",
    courseTitle: "International Law Story Mastery (Sources • Immunities • Dualism • ICJ/IHL)",
    overview:
      "Master ICJ Article 38 sources & Jus Cogens, Diplomatic Immunity (Vienna Convention), Dualism & Vishaka treaty incorporation in India, and ICJ / Humanitarian Law.",
    chapters: [
      makeChapter(
        "int-1",
        1,
        "Sources of International Law (ICJ Art. 38) & Jus Cogens",
        "ICJ Statute Art. 38(1) • VCLT Art. 53 (Jus Cogens)",
        "global_treaty",
        "Cast: Coastal States & International Court Judges",
        [
          "Where Does Law Come From Without a 'World Parliament'?",
          "Two maritime nations disagree over fishing rights beyond 12 nautical miles—even though NEITHER signed a written treaty on that exact sea channel!",
          "No World Legislature: Yet States obey binding global rules built from treaties, custom, and universal principles.",
          "State A",
          "ICJ Judges",
          "We never signed a treaty on this strait—we are unbound!",
          "Wait—check Customary International Law under Art. 38(1)!",
          "Art. 38 Sources",
        ],
        [
          "Four Classic Art. 38 Sources + The Two Elements of Custom!",
          "Article 38(1) lists: (a) **Treaties/Conventions**; (b) **International Custom** requiring TWO elements: **State Practice** (objective consistent action) + **Opinio Juris** (belief it is legally obligatory, `North Sea Continental Shelf` 1969!); (c) **General Principles of Law** recognized by civilized nations; (d) Judicial decisions/scholars as subsidiary means!",
          "Non-Derogable Top Tier — Jus Cogens (Art. 53 VCLT): Peremptory norms banning Genocide, Slavery, Torture, & Aggression—ANY treaty violating Jus Cogens is VOID!",
          "Custom = 2 Parts",
          "Jus Cogens Top",
          "Consistent Practice + Opinio Juris ('Lawful Duty')!",
          "No treaty can ever override Jus Cogens!",
          "Custom + VCLT 53",
        ],
        [
          "Pacta Sunt Servanda Anchors All Treaties",
          "Every valid treaty must be performed in good faith (`Pacta Sunt Servanda`—VCLT Art. 26)—unless overridden by Jus Cogens or fundamental changed circumstances (`Rebus Sic Stantibus`)!",
          "Memory Trick: Custom = Practice + Opinio Juris; Jus Cogens = Peremptory Rules No Treaty Can Break (Genocide/Torture/Slavery)!",
          "ICJ Bench",
          "Binding Custom",
          "Consistent practice + opinio juris proved!",
          "ICJ Art. 38 & Jus Cogens mastered!",
          "Sources Pyramid",
        ],
        {
          question:
            "For an unwritten international custom to become legally binding Customary International Law under ICJ Statute Article 38(1)(b), what two essential elements must be proved?",
          options: [
            "UN Security Council vote + treaty ratification",
            "Uniform State Practice (objective) PLUS Opinio Juris (subjective belief that the practice is followed as a legal obligation)",
            "Approval by at least 100 domestic parliaments",
            "Monetary compensation deposits at The Hague",
          ],
          correctIndex: 1,
          explanation:
            "Under ICJ jurisprudence (`North Sea Continental Shelf Cases` 1969), Customary International Law requires both consistent general State Practice and Opinio Juris (sense of legal obligation).",
          memoryFormula: "ICJ Art. 38 = Treaties + Custom (Practice + Opinio Juris) + General Principles | Top = Jus Cogens (VCLT 53)",
        }
      ),
      makeChapter(
        "int-2",
        2,
        "Diplomatic Immunity & State Recognition (Vienna Convention 1961)",
        "Vienna Convention on Diplomatic Relations 1961 Arts. 22, 29, 31",
        "global_treaty",
        "Cast: Foreign Ambassador & Local Host Police",
        [
          "Embassy Car Involved in Speeding — Can Local Police Storm the Embassy?",
          "A foreign diplomatic envoy is accused of driving recklessly and retreats inside her country's Embassy building in New Delhi. Police ask: 'Can we break down the Embassy gate and arrest her right now?'",
          "Functional Necessity Rationale: Envoys stay fearless when representing states abroad (`Ne Impediatur Legatio`)!",
          "Host Police",
          "Vienna Convention 1961",
          "Can we search the Embassy & arrest the Ambassador?",
          "NO—check Inviolability (Arts. 22 & 29) & Persona Non Grata!",
          "Embassy Gate",
        ],
        [
          "Diplomatic Shields + Host State's Sole Sovereign Counter-Move!",
          "Vienna Convention 1961 protects strictly: (1) **Embassy Premises are Inviolable (Art. 22)**—host police/agents CANNOT enter without Ambassador's consent even for fire/search!; (2) **Diplomatic Agent is Inviolable (Art. 29)** + **Immune from Host Criminal Jurisdiction (Art. 31)**! Remedy? Host State declares diplomat **Persona Non Grata (Art. 9)** requiring recall, OR Sending State waives immunity!",
          "Recognition Split: Declaratory Theory (State exists by facts—Montevideo 4 Criteria: Territory, Population, Govt, Capacity!) vs Constitutive Theory (Recognition creates status).",
          "Inviolable (Arts 22/29)",
          "Remedy (Art. 9)",
          "No forced entry & no local criminal trial!",
          "Declare 'Persona Non Grata' + ask home trial!",
          "Vienna 1961",
        ],
        [
          "Remember Diplomatic Bag Is Inviolable Too (Art. 27)!",
          "Also distinguish De Facto (provisional factual control) vs De Jure (full permanent legal recognition)!",
          "Memory Trick: Embassy & Envoy = Inviolable (Art. 22/29/31) -> Not above law, immune from HOST trial -> Host Remedy = Persona Non Grata (Art. 9)!",
          "Diplomatic Protocol",
          "Reciprocal Order",
          "Sovereign diplomatic channels maintained cleanly!",
          "Vienna Convention & Montevideo mastered!",
          "Immunity Rules",
        ],
        {
          question:
            "If an accredited Foreign Ambassador commits a serious offence in the Host Country and refuses to submit to local courts, what is the Host State's lawful remedy under Article 9 of the Vienna Convention on Diplomatic Relations, 1961?",
          options: [
            "Raid the Embassy premises immediately without consent",
            "Force a Magistrate trial overriding Vienna Convention Art. 31",
            "Declare the diplomat 'Persona Non Grata' requiring the Sending State to recall the envoy (or seek waiver of immunity)",
            "Freeze the Embassy's diplomatic bags indefinitely",
          ],
          correctIndex: 2,
          explanation:
            "Under Vienna Convention 1961 Arts. 22, 29, & 31, diplomatic agents & premises enjoy inviolability and criminal immunity; the Host State's lawful recourse under Art. 9 is declaring the diplomat Persona Non Grata.",
          memoryFormula: "Vienna 1961 = Premises (Art. 22) & Envoy (Art. 29/31) Inviolable -> Host Counter = Persona Non Grata (Art. 9)",
        }
      ),
      makeChapter(
        "int-3",
        3,
        "How International Treaties Work Inside India: Dualism & Vishaka",
        "Constitution Arts. 51, 73, 253 • Vishaka (1997) • Gramophone Co.",
        "constitutional_writ",
        "Cast: Union Govt Signatory & Indian Supreme Court",
        [
          "India Signs an Environmental / Women's Rights Treaty in Geneva — Is It Law in Courts Automatically?",
          "The Union Executive signs an international treaty in Geneva. Two months later, a citizen approaches a High Court demanding enforcement—even though Parliament never passed an implementing Act!",
          "Monism (Direct Entry) vs Dualism (India/UK: Needs Domestic Legislation!).",
          "Petitioner",
          "Indian Bench",
          "India ratified this UN Treaty—so enforce it directly!",
          "Wait—India follows Dualism (Art. 253) unless NO domestic conflict exists!",
          "Dualism Bridge",
        ],
        [
          "Article 253 Rule + Vishaka Gap-Filling Principle!",
          "Under India's **Dualist** framework, executing treaties requires Parliamentary law under **Article 253** (especially if altering citizen rights/money!). HOWEVER (`Vishaka 1997`, `Gramophone Co.` 1984): Where there is a **domestic legislative vacuum** AND the treaty does NOT clash with Indian Constitution/statutes, Courts read International Conventions (CEDAW, UDHR) directly INTO Fundamental Rights (Arts. 14, 19, 21)!",
          "Rule of Harmony: Courts presume Parliament never intends to violate Customary International Law unless express domestic statute overrides it (`Jolly George Varghese`).",
          "Dualism (Art. 253)",
          "Vishaka Gap-Fill",
          "Domestic statute overrides treaty if direct clash!",
          "Zero conflict + Vacuum -> Courts adopt treaty into FRs!",
          "Vishaka Bridge",
        ],
        [
          "Article 51(c) Encourages Respect for International Law",
          "From `Kesavananda` to `Puttaswamy` to `Navtej Johar`, SC harmoniously weaves global human-rights norms right into Article 21!",
          "Memory Trick: India = Dualist (Art. 253 Act Needed to Bind/Override), BUT In a Legislative Gap (`Vishaka`), Non-Conflicting Treaties Enter Art. 21!",
          "SC Harmony",
          "Rights Enriched",
          "Treaties enrich domestic Constitutional rights!",
          "Dualism & Art. 253 mastered!",
          "Vishaka Bridge",
        ],
        {
          question:
            "Under India's Dualist framework, when can Indian Courts actively apply an un-enacted international human rights convention ratified by India?",
          options: [
            "Even when an express Indian Parliamentary statute directly contradicts the treaty",
            "When there is a domestic legislative gap/void AND the treaty norm harmonizes cleanly with Fundamental Rights (e.g., Vishaka using CEDAW)",
            "Never under any circumstance without a Constitutional Amendment",
            "Only if approved by the Governor",
          ],
          correctIndex: 1,
          explanation:
            "While India follows Dualism (requiring Art. 253 legislation where rights/laws change or where domestic statute conflicts), in `Vishaka` (1997) and `Puttaswamy` (2017) the SC relied on international conventions to fill legislative gaps harmoniously with Fundamental Rights.",
          memoryFormula: "India Dualism = Art. 253 Needed to Override Law | Gap + No Conflict = Enters via FRs (`Vishaka`)",
        }
      ),
      makeChapter(
        "int-4",
        4,
        "ICJ Jurisdiction, Extradition & Humanitarian Law (IHL)",
        "ICJ Art. 36 • Extradition Act • Geneva Conventions 1949",
        "global_treaty",
        "Cast: Two States @ ICJ & Red Cross IHL Principles",
        [
          "States Fighting Border Clash Can't Be Dragged to ICJ Without Consent!",
          "State X files an urgent suit against State Y before the International Court of Justice (The Hague). Wait—State Y NEVER signed an ICJ Optional Clause acceptance!",
          "Voluntary Consent Core: Sovereign States cannot be forced before ICJ unless they consented via Special Agreement, Treaty Clause, or Art. 36(2) Optional Clause!",
          "Applicant State X",
          "ICJ Registry",
          "Drag State Y before The Hague immediately!",
          "Did State Y consent under ICJ Statute Art. 36?!",
          "Hague Jurisdiction",
        ],
        [
          "ICJ Consent + Advisory Opinions + Two Golden Rules of Armed Conflict (IHL)",
          "(1) **ICJ Contentious**: States ONLY (no private individuals!) + Consent required (Art. 36). UNGA/UNSC can request non-binding **Advisory Opinions** (Art. 65). (2) **Extradition**: Dual Criminality + Specialty Rule (try ONLY for extradited crime!) + Political Offence Exception (except Genocide/Terror!). (3) **IHL / Geneva Conventions**: **Principle of Distinction** (never target civilians/hospitals!) + **Proportionality** + humane PoW care!",
          "Also Remember UN Charter Art. 2(4) & Art. 51: Force banned EXCEPT Security Council Chapter VII action or inherent Self-Defence against armed attack!",
          "ICJ & Extradition",
          "Geneva IHL Core",
          "ICJ = States + Consent | Dual Crime + Specialty!",
          "Distinction (Civilians Immune) + Proportionality!",
          "Geneva Rules",
        ],
        [
          "Whole Public International Law Syllabus Complete!",
          "ICJ Art. 38 Sources -> Vienna Immunities -> Indian Dualism -> Art. 36 ICJ + Geneva IHL Principles all locked together cleanly.",
          "Memory Trick: ICJ=States+Consent (Art. 36) | Extradition=Dual Crime+Specialty | IHL=Distinction+Proportionality | UN=2(4) Ban / 51 Self-Defence!",
          "Hague & Geneva",
          "4/4 Global Done",
          "Core International Law pillars mastered!",
          "4/4 International Law cleared!",
          "Global Mastery",
        ],
        {
          question:
            "A fugitive banker accused solely of fraud (Crime A) is extradited from Country X to Country Y. Once he lands in Country Y, prosecutors try to additionally charge him for an unrelated older tax violation (Crime B) never mentioned in the extradition order. Which international rule bars this?",
          options: [
            "Jus Cogens",
            "Doctrine of Specialty",
            "Rebus Sic Stantibus",
            "Opinio Juris",
          ],
          correctIndex: 1,
          explanation:
            "The Doctrine (Rule) of Specialty mandates that an extradited person may be prosecuted and punished by the requesting State ONLY for the specific offence(s) for which extradition was granted (unless the requested State consents or time window passes).",
          memoryFormula: "Extradition = Dual Criminality + Specialty (Crime A Only!) | IHL = Distinction + Proportionality | ICJ = Consent (Art. 36)",
        }
      ),
    ],
  },
};

// Concise, domain-tailored 4-chapter builders for the remaining 8 domains so every single one of all 16 domains teaches its entire syllabus cleanly!
function buildStructuredDomainCourse(
  domainId: LawDomainId,
  courseTitle: string,
  overview: string,
  theme: StoryTheme,
  specs: Array<{
    id: string;
    title: string;
    statutes: string;
    cast: string;
    s1: [string, string, string, string, string, string, string, string];
    s2: [string, string, string, string, string, string, string, string];
    s3: [string, string, string, string, string, string, string, string];
    recall: RecallCheckpoint;
  }>
): DomainStoryCourse {
  return {
    domainId,
    courseTitle,
    overview,
    chapters: specs.map((sp, i) =>
      makeChapter(
        sp.id,
        i + 1,
        sp.title,
        sp.statutes,
        theme,
        sp.cast,
        sp.s1,
        sp.s2,
        sp.s3,
        sp.recall
      )
    ),
  };
}

const EXTRA_COURSES: Partial<Record<LawDomainId, DomainStoryCourse>> = {
  "media-entertainment": buildStructuredDomainCourse(
    "media-entertainment",
    "Media & Entertainment Law Story Mastery (Art. 19 • Defamation • OTT/AI Personality • Privacy)",
    "Master press freedom limits under Art. 19(2), prior restraint bans, SLAPP defamation vs fair reporting, OTT/film regulation, and AI personality rights.",
    "reputation_speech",
    [
      {
        id: "med-1",
        title: "Press Freedom Inside Art. 19(1)(a) & Ban on Pre-Censorship",
        statutes: "Constitution Arts. 19(1)(a), 19(2) • Romesh Thappar (1950)",
        cast: "Cast: Newspaper Editor & State Censor Board",
        s1: ["Government Orders Pre-Print Ban on Critical Magazine", "An investigative paper prepares an expose on state food distribution failures. Hours before printing, a local officer bans the paper from entering districts!", "Romesh Thappar (1950): Freedom of Speech implicitly includes Freedom of Circulation & Press!", "Editor", "State Officer", "Exposing shortages keeps democracy honest!", "We banned distribution before printing!", "Printing Press"],
        s2: ["Testing Art. 19(2): Only 8 Exhaustive Grounds + NO Prior Restraint!", "Unless a restriction strictly satisfies one of Article 19(2)'s 8 exhaustive grounds (Sovereignty, Public Order, Defamation, Contempt, etc.) AND is proportionate, Pre-Publication Censorship is unconstitutional (`R. Rajagopal / Auto Shankar`)!", "Critical Limit: Mere 'law and order' tension ≠ higher 'Public Order' ground (1st Amendment added Public Order cleanly)!", "Art. 19(2) 8 Grounds", "No Prior Restraint", "General annoyance ≠ Art. 19(2) Public Order!", "Critique first; sue only post-publication if unlawful!", "Art. 19(2) Test"],
        s3: ["Brij Bhushan & Sakal Papers Protect Page/Circulation Independence", "Government cannot even inflate newsprint taxes or restrict ad pages to choke press revenue!", "Memory Trick: Press = Art. 19(1)(a) Circulation + 8 Exhaustive 19(2) Limits + No Pre-Censorship (`Auto Shankar`)!", "Free Press", "Art. 19(1)(a)", "Pre-print ban struck down cleanly!", "Circulation & Press protected!", "Romesh Thappar"],
        recall: {
          question: "In R. Rajagopal v. State of Tamil Nadu (Auto Shankar 1994), when a State official tried to stop a magazine BEFORE publishing an autobiography from public records, what did the Supreme Court hold?",
          options: [
            "Officials can routinely block articles prior to publication whenever uncomfortable",
            "State & public officials hold NO right to prior restraint against publications based on public records; remedies lie post-publication if false/malicious",
            "Print media needs a police clearance per issue",
            "Article 19(1)(a) excludes magazines",
          ],
          correctIndex: 1,
          explanation: "In R. Rajagopal (Auto Shankar), the SC barred prior restraint on public-record reporting and held that public officials cannot seek defamation damages unless published with reckless disregard for truth (`NYT v. Sullivan` standard).",
          memoryFormula: "Press = Art. 19(1)(a) (`Romesh Thappar`) + No Pre-Censorship (`Auto Shankar`) + Only 8 19(2) Grounds!",
        },
      },
      {
        id: "med-2",
        title: "Defamation (BNS §356), SLAPP Suits & Fair Court Reporting",
        statutes: "BNS §356 (IPC §499) • Contempt of Courts Act §§4, 5",
        cast: "Cast: Journalist & Corporate Plaintiff",
        s1: ["Corporation Files ₹500 Crore Gag Suit to Silence Water-Pollution Report", "A local reporter publishes lab-verified municipal water test data naming Factory Z. Factory Z files a massive ₹500 Cr SLAPP suit purely to bankrupt the journalist into deleting the story!", "SLAPP Check: Huge intimidation suits threaten public-interest investigative journalism.", "Reporter", "Corporation", "Here are verified lab results—people need safe water!", "Delete tonight or pay ₹500 Cr damages!", "SLAPP Suit"],
        s2: ["Defamation Defences + Media Contempt Boundaries", "Under BNS §356 (former IPC §499): Truth published for PUBLIC GOOD (Exception 1) & Fair Comment on Public Questions (Exception 3) stay fully protected—AND BNS §356 adds Community Service! Meanwhile under Contempt Act §4, fair & accurate reporting of court hearings is protected, UNLESS media runs biased 'Media Trial' verdicts prejudicing live trials (`Sahara India` postponement rule)!", "Exception 1 Needs BOTH: Truth + Public Good!", "Truth + Public Good", "Fair Report vs Trial", "Verified data for health = Exception 1 Shield!", "Fair court report YES; Media guilt verdicts NO!", "§356 & Contempt"],
        s3: ["Subramanian Swamy (2016) Upheld Criminal Defamation Proportionately", "Balanced dignity (Art. 21) against speech (19(1)(a))—while High Courts routinely throw out coercive SLAPP suits!", "Memory Trick: BNS §356 = Truth + Public Good + Community Service | Fair Court Report = Safe (§4) | Biased Media Trial = Postponement (`Sahara`)!", "Balanced Speech", "SLAPP Dismissed", "Public-good reporting stays protected!", "Media defamation & contempt mastered!", "BNS §356"],
        recall: {
          question: "Under BNS Section 356 (former IPC Section 499), if a journalist publishes a true fact about a private citizen's secret past illness strictly out of spite with zero public benefit, does 'Truth' alone grant complete immunity under Exception 1?",
          options: [
            "Yes, truth alone is an absolute defence in criminal defamation automatically",
            "No—under Exception 1 of BNS §356, the imputation must be BOTH true AND made/published for the Public Good (though truth alone suffices in civil tort!)",
            "Yes, if published online",
            "Community service applies to the journalist's editor only",
          ],
          correctIndex: 1,
          explanation: "Unlike civil tort defamation (where Truth alone is an absolute defence), criminal defamation (BNS §356 Exception 1) requires proving BOTH truth AND public good.",
          memoryFormula: "Civil Defamation: Truth = Absolute | Criminal (BNS §356 Exc 1): Truth + Public Good + Community Service Penalty!",
        },
      },
      {
        id: "med-3",
        title: "Film Censorship, OTT Self-Regulation & AI Personality Rights",
        statutes: "Cinematograph Act 1952 (2023 Amdt.) • IT Rules Part III • Personality Rights",
        cast: "Cast: Film Director / Actor & Voice-Cloning AI App",
        s1: ["CBFC Cuts a Film Scene While an AI Startup Clones an Actor's Voice!", "Two battles unfold: (A) Film Director challenges CBFC age-cuts on a social drama; (B) An AI startup sells synthetic voice-overs mimicking a famous actor's voice & catchphrase without permission!", "Why Films Differ From Books (`K.A. Abbas` 1970): Motion pictures carry instant audiovisual impact—justifying reasonable CBFC pre-certification!", "Actor / Director", "AI App / CBFC", "Why clone my iconic voice without consent?!", "Films get pre-rated (U/UA 7+/13+/16+/A), AI clones face injunctions!", "Voice Clone"],
        s2: ["CBFC Age Categories (2023) + Landmark AI Personality Injunctions", "Cinematograph (Amendment) Act 2023 added graded **UA 7+, UA 13+, UA 16+** ratings + anti-piracy penalties! Meanwhile, Delhi High Court (`Anil Kapoor / Amitabh Bachchan` 2022–24) blocked unauthorized AI voice cloning, deepfakes & merchandise via **Publicity & Personality Rights (Art. 21 + Passing Off)**!", "OTT Distinction: Netflix/Prime content follows 3-Tier Co-Regulation (Publisher -> Self-Regulatory Body -> Inter-Departmental Committee) under IT Rules Part III!", "2023 Ratings + OTT", "AI Deepfake Ban",
          "Films: Pre-Certified (UA 7+/13+/16+) | OTT: 3-Tier Rules!", "Voice/Face/Catchphrase AI cloning = Enjoined cleanly!", "Anil Kapoor Order"],
        s3: ["S. Rangarajan (1989): State Cannot Surrender to Threat of Violent Protesters!", "If thugs threaten riots over a CBFC-cleared film, State's duty is to protect screening—NEVER ban the movie!", "Memory Trick: Films = `K.A. Abbas` + `S. Rangarajan` (Protect From Mobs!); OTT = 3-Tier IT Rules; AI Clones = Personality Rights Injunction!", "Creator Rights", "Speech Protected", "Deepfake halted & screening protected!", "Film, OTT & AI IP mastered!", "Art. 21 / Passing Off"],
        recall: {
          question: "In S. Rangarajan v. P. Jagjivan Ram (1989), when groups threatened public protests against a certified Tamil film, what constitutional duty did the Supreme Court lay on the State Government?",
          options: [
            "Ban the film immediately whenever any group threatens street protests",
            "State CANNOT yield to blackmail or threat of mob demonstrations—it is duty-bound to maintain law & order and protect lawful expression",
            "Let municipal mayors re-censor national films",
            "Refund ticket buyers via the actor",
          ],
          correctIndex: 1,
          explanation:
            "In S. Rangarajan (1989), the Supreme Court held that freedom of expression cannot be held ransom by hostile threats or intolerance of protesting groups; the State must protect lawful expression rather than suppress it.",
          memoryFormula: "S. Rangarajan = No Heckler's Veto! | 2023 Film Act = UA 7+/13+/16+ | AI Deepfake = Personality Rights Injunction",
        },
      },
      {
        id: "med-4",
        title: "Investigative Privacy Limits vs. Legitimate Public Interest",
        statutes: "Constitution Art. 21 (Puttaswamy) • Press Council Norms",
        cast: "Cast: Sting Camera Crew & Private Citizen",
        s1: ["Hidden Camera Broadcasts Private Bedroom Conversation Without Public Corruption Nexus", "Seeking TRP ratings, a channel airs a secret sting recording a private citizen's non-official personal relationship—claiming 'Viewers love juicy exclusives!'", "Boundary: Right to Know covers genuine PUBLIC INTEREST—never mere morbid curiosity in private lives (`R. Rajagopal`)!", "Channel Producer", "Private Citizen", "Anything spicy we film becomes 'public interest news'!", "Does this serve public governance—or invade Art. 21 privacy?", "Sting Camera"],
        s2: ["Applying Puttaswamy + Court Sting Guidelines", "Inside `Puttaswamy` (2017) + `R.K. Anand` Sting norms: Intrusive private snooping unrelated to public office/corruption violates Art. 21 Informational Privacy & Dignity—and fabricated TRP stings face NBA/BCCC sanctions & civil damages!", "Public Figure Line: Private bedroom acts unconnected to official duties stay PRIVATE; official bribery/public funds remain fair PUBLIC game!", "Public Official Duty", "Strictly Private Life", "Bribery sting in public office = Public Interest!", "Bedroom gossip = Actionable Privacy Breach!", "Privacy Line"],
        s3: ["Complete Media & Entertainment Framework Locked In", "Balancing Art. 19(1)(a) robust press freedom against Art. 21 privacy, reputation, and fair trial dignity completes the domain!", "Memory Trick: Public Interest ≠ 'Interesting to Public'! Official Corruption = Open; Private Lives (`Puttaswamy`) = Protected!", "Media Ethics", "4/4 Media Done", "Press freedom & privacy cleanly balanced!", "4/4 Media Law mastered!", "Privacy Line"],
        recall: {
          question: "Which distinction cleanly separates permissible investigative journalism from actionable invasion of Privacy under R. Rajagopal & Puttaswamy?",
          options: [
            "Whether the story earns high television TRP ratings",
            "Whether the matter touches legitimate public interest/official public duty rather than purely private life unrelated to public office",
            "Whether the camera cost under ₹10,000",
            "Only print newspapers have privacy exemptions",
          ],
          correctIndex: 1,
          explanation: "Courts distinguish true 'Public Interest' (official corruption, public safety, governance) from what is merely 'interesting to the public' (salacious private matters), safeguarding Art. 21 informational privacy.",
          memoryFormula: "Media Line = True Public Interest (`Art. 19(1)(a)`) vs Mere Curiosity Invading Private Life (`Puttaswamy Art. 21`)",
        },
      },
    ]
  ),

  "health-medical": buildStructuredDomainCourse(
    "health-medical",
    "Health & Medical Law Story Mastery (Negligence • Consent • Living Will • PCPNDT)",
    "Master Jacob Mathew medical negligence protection, Samira Kohli informed consent, Common Cause passive euthanasia & Mental Healthcare Act, and PCPNDT safeguards.",
    "family_home",
    [
      {
        id: "hlt-1",
        title: "Medical Negligence: Bolam Standard & Jacob Mathew Criminal Shield",
        statutes: "Jacob Mathew (2005) • Bolam Test • BNS §106(1) Proviso",
        cast: "Cast: Emergency Surgeon & Grieving Complainant",
        s1: ["Emergency Surgery Fails Despite Standard Care — Police Seek Instant Arrest!", "In a sudden ICU crisis, a qualified surgeon chooses Accepted Medical Option A over Option B. Tragically, the patient passes away. Grieving relatives demand immediate handcuffing for criminal negligence!", "Crisis Fear: If every tragic outcome meant instant jail, doctors would flee critical emergency patients!", "Complainant", "Dr. Rao (Surgeon)", "Patient died—arrest the doctor for murder/negligence right now!", "I followed accepted medical practice cleanly—check Jacob Mathew!", "Emergency ICU"],
        s2: ["Civil Bolam Standard vs. Higher CRIMINAL 'Gross' Recklessness + BNS §106(1)!", "Civil tort (`Bolam`): Did the doctor meet ordinary reasonable skilled care (not superhuman perfection!)? Criminal (`Jacob Mathew 2005`): Requires GROSS, extreme reckless disregard—NOT simple error of judgment! PLUS **police CANNOT arrest a doctor** for criminal medical negligence without obtaining an **independent Medical Board Expert Opinion**! Note BNS §106(1) Proviso caps registered doctor negligence at 2 years (vs 5 yrs general)!", "Look-Out Trap: Leaving surgical sponges inside or giving known toxic doses = Gross Negligence (`Res Ipsa Loquitur`)!", "Civil (Bolam)", "Criminal (Jacob Mathew)", "Ordinary skilled care? Accepted practice? No tort!", "Criminal needs GROSS recklessness + Medical Opinion BEFORE arrest!", "Jacob Mathew"],
        s3: ["Consumer Commissions Cover Paid Private Treatment (`IMA v. Shantha` 1995)", "Note: Totally FREE Govt hospital services aren't 'consumers' under CPA, while paid hospitals ARE!", "Memory Trick: Medical Arrest Needs Independent Doctor Opinion (`Jacob Mathew`); Registered Doctor Max = 2 Yrs (BNS §106(1) Proviso); Free Care ≠ CPA (`Shantha`)!", "Fair Protection", "Patient Safety", "Reckless quacks punished; honest doctors shielded!", "Jacob Mathew & BNS §106(1) mastered!", "§106(1) Proviso"],
        recall: {
          question: "Under Jacob Mathew v. State of Punjab (2005), what mandatory procedural safeguard must an investigating officer satisfy before prosecuting or arresting a registered medical practitioner for criminal medical negligence?",
          options: [
            "Arrest immediately upon FIR registration regardless of medical opinion",
            "Obtain a credible prima facie opinion from an independent, competent doctor/medical board (in government service) supporting gross rashness/negligence",
            "Obtain permission from the Consumer Commission",
            "Prove intent to kill under BNS §103",
          ],
          correctIndex: 1,
          explanation: "Jacob Mathew (2005) held that a private complaint cannot trigger automatic arrest/prosecution of a doctor without prima facie expert medical evidence establishing gross negligence; BNS §106(1) also sets a distinct 2-year ceiling for registered practitioners.",
          memoryFormula: "Jacob Mathew = Gross Negligence + Expert Medical Opinion BEFORE Arrest | BNS §106(1) Doctor Cap = 2 Yrs",
        },
      },
      {
        id: "hlt-2",
        title: "Real Informed Consent: Samira Kohli Rule (2008)",
        statutes: "Samira Kohli v. Dr. Prabha Manchanda (2008) • Tort Battery",
        cast: "Cast: Patient Samira & Surgeon",
        s1: ["Signed Consent for Diagnostic Scope — Wakes Up With Major Organs Removed!", "Samira signs consent strictly for a minor diagnostic laparoscopy to check pelvic pain. While Samira is unconscious under anaesthesia, Surgeon discovers cysts and—getting Samira's aged mother's hallway nod—removes her entire uterus & ovaries!", "Crucial Fact: It was NOT an imminent life-threatening split-second emergency!", "Surgeon", "Samira (Patient)",
          "I took your mother's verbal okay while you were asleep!", "I was an alert adult—you NEVER got MY consent for major surgery!", "Consent Scope"],
        s2: ["Three Mandatory Rules From Samira Kohli (2008)", "SC held Surgeon guilty of Tortious Battery & Unauthorized Invasion! Rules: (1) Consent for diagnostic check NEVER covers extra therapeutic organ removal unless life-threatening emergency exists; (2) An adult patient's conscious autonomy CANNOT be bypassed via relatives' consent; (3) Real Consent requires explaining **Nature + Alternatives + Substantial Risks** clearly beforehand!", "Exception: True sudden emergency where delay kills/cripples the unconscious patient cleanly excuses extra urgent steps.", "Authorized Scope", "Adult Autonomy", "Diagnostic consent ≠ Radical surgery authorization!", "Mother's signature can't override adult daughter!", "Samira Kohli"],
        s3: ["Informed Consent Respects Bodily Integrity (Art. 21)", "Even an overall medically successful surgery remains unlawful Battery if performed WITHOUT valid informed consent!", "Memory Trick: `Samira Kohli` = Explain Nature+Risks+Options; Scope Strictly Limited; Relatives Can't Override Conscious Adult (Except Life-Death Emergency)!", "Patient Autonomy", "Art. 21 Dignity", "Unauthorized organ removal penalized cleanly!", "Samira Kohli Rule mastered!", "Consent Rule"],
        recall: {
          question: "Under Samira Kohli v. Dr. Prabha Manchanda (2008), when can a surgeon validly perform an additional unconsented radical procedure on an unconscious adult without facing tort liability?",
          options: [
            "Whenever the patient's spouse or parent signs outside the OT",
            "Whenever the surgeon feels it is convenient to avoid a second hospital visit",
            "ONLY when unforeseen life-threatening emergency makes the extra procedure strictly indispensable to save life or prevent grave permanent harm",
            "Whenever hospital fees are prepaid",
          ],
          correctIndex: 2,
          explanation: "In Samira Kohli (2008), the SC ruled that consent given for diagnostic surgery does not cover additional radical procedures (nor can a relative consent for a competent adult), barring an unforeseen emergency threatening life/grave harm.",
          memoryFormula: "Samira Kohli = Nature+Options+Risks | Strict Scope | No Proxy Consent for Competent Adult (Except Imminent Life Emergency)",
        }
      },
      {
        id: "hlt-3",
        title: "Passive Euthanasia, Living Wills & Mental Healthcare Act 2017",
        statutes: "Common Cause (2018 / 2023 Simplified) • Mental Healthcare Act §115",
        cast: "Cast: Terminally Ill Patient & Constitutional Bench",
        s1: ["Right to Die With Dignity & Advance Medical Directives ('Living Will')", "Compare two critical scenarios: (A) Terminally ill patient in irreversible vegetative coma whose family presents an Advance Directive requesting withdrawal of painful artificial life-support; (B) Student in severe depression crisis attempts self-harm.", "Landmark Question: Does Article 21's 'Right to Life With Dignity' include refusing dragged-out dying (`Common Cause`)?", "Patient's Will", "Art. 21 Bench", "Keep artificial machines off if terminal coma hits!", "Check dignity in dying + 2023 Living Will simplification!", "Living Will"],
        s2: ["Common Cause (2018 / 2023 Upgrade) + Mental Healthcare Act §115!", "Key Rules: (1) Active euthanasia (lethal injection) stays ILLEGAL; (2) **Passive Euthanasia** (withdrawing life support cleanly) + **Living Wills (Advance Directives)** ARE VALID under Art. 21! In **2023**, SC simplified execution—removing magistrate countersignature: just **Notary/Gazetted Officer + 2 Witnesses + Primary & Secondary Medical Boards (48-hr fast review)**! (3) **Mental Healthcare Act §115**: Presumes anyone attempting suicide suffers severe stress -> NOT tried criminally, entitled to medical care instead! (Note BNS §226 still covers trying suicide solely to coerce public servants!)", "Notice Nuance: General suicide decriminalized in practice via MHCA §115 & omitted IPC §309—except BNS §226 coercion!", "Passive (2023 Rules)", "Mental Health §115", "Notary + 2 Witnesses + Hospital Boards (No Magistrate)!", "Crisis attempt -> Hospital Care & Treatment, NOT Jail!", "Common Cause + MHCA"],
        s3: ["Patient Autonomy Reigns From Consent to End-of-Life Care", "Both Living Wills and Advance Mental Health Directives empower individuals while protecting vulnerable patients against abuse!", "Memory Trick: Passive Euthanasia (`Common Cause` 2018/2023) = Legal (Notary + 2 Hospital Boards); Active = Illegal; Suicide Crisis = Care (MHCA §115)!", "Dignity Protected", "Compassionate Care", "Art. 21 Dignity covers living & dying cleanly!", "Living Will & MHCA §115 mastered!", "End-of-Life Rules"],
        recall: {
          question: "In 2023, how did the Supreme Court simplify execution of a valid 'Living Will' (Advance Medical Directive) originally laid down in Common Cause (2018)?",
          options: [
            "Banned all Living Wills completely",
            "Eliminated Judicial Magistrate countersignature—requiring attestation before Notary/Gazetted Officer + 2 Witnesses, and swift Primary & Secondary Hospital Medical Boards",
            "Allowed active lethal injection at home",
            "Required High Court trial for every terminal patient",
          ],
          correctIndex: 1,
          explanation: "In 2023, the SC streamlined Common Cause (2018) directives so Living Wills only require attestation by a Notary/Gazetted Officer and two witnesses (removing magistrate verification) plus 48-hour hospital medical board reviews.",
          memoryFormula: "Common Cause (2018/2023) = Passive Euthanasia Legal (Notary + 2 Hospital Boards) | MHCA §115 = Crisis Care Instead of Jail",
        }
      },
      {
        id: "hlt-4",
        title: "PCPNDT Sex-Selection Ban, Organ Transplant & Confidentiality",
        statutes: "PCPNDT Act 1994 §§3A, 22, 23 • THOA 1994",
        cast: "Cast: Clinic Operator, Genetic Counsellor & Appropriate Authority",
        s1: ["Clinic Advertises 'Guaranteed Boy Baby Ultrasound' & Organ Broker Solicits Poor Donor", "Two severe illegalities: (A) Ultrasound clinic secretly discloses foetal sex & advertises 'gender choice'; (B) Broker pays cash to an unrelated impoverished villager to donate a kidney falsely posing as a relative!", "Statutory Shield: PCPNDT bans ALL sex selection/disclosure; THOA bans commercial organ trading!", "Illegal Clinic / Broker", "Health Authority", "Just a quiet ultrasound favour & private kidney deal!", "Criminal bars strike BOTH sex selection & organ sale!", "Zero Tolerance"],
        s2: ["Strict Compliance Rules Under PCPNDT & THOA 1994", "(1) **PCPNDT Act 1994**: Bars pre-conception & pre-natal sex selection/disclosure completely (mandatory **Form F** records + zero gender ads under §22—even failure to maintain registers triggers sealing & 3-yr penalty under `Federation of Obstetrics`!). (2) **THOA 1994**: Bans buying/selling human organs; unrelated donors need strict Authorization Committee vetting to prevent coercion! (3) **Medical Confidentiality (`Mr X v Hospital Z`)**: Doctor keeps HIV/records confidential—UNLESS overriding duty to save an innocent fiancé's life!", "Notice Form F Lesson: Even sloppy Form F paperwork isn't 'mere clerical error' (`FOGSI` 2019)!", "PCPNDT (Strict)", "Confidentiality Exception", "Zero sex-disclosure + strict Form F logs (`FOGSI`)!", "Privacy strictly guarded—barring imminent infection threat!", "PCPNDT & Mr X"],
        s3: ["Ethical Medical Governance Across Lifecycle Complete", "From birth safeguards (PCPNDT) through informed consent (`Samira Kohli`), negligence (`Jacob Mathew`), and end-of-life dignity (`Common Cause`), Health Law is locked in!", "Memory Trick: PCPNDT = Zero Sex Selection + Strict Form F (`FOGSI`); THOA = Zero Organ Sale; Secrecy Exception (`Mr X`) = Warn Endangered Fiancé!", "4/4 Health Done", "Public Health", "Ethical & legal medical pillars complete!", "4/4 Health & Medical Law mastered!", "Health Complete"],
        recall: {
          question: "In Mr. 'X' v. Hospital 'Z' (1998), why did the Supreme Court hold that a hospital did NOT breach unlawful confidentiality by disclosing a patient's HIV-positive status to his intending fiancée?",
          options: [
            "Patients have zero privacy rights in hospitals",
            "Because the fiancée's Right to Life (Art. 21) against fatal communicable harm outweighed the patient's Right to Privacy in that specific conflict",
            "Because all medical records are public under RTI",
            "Only oral disclosures are permitted",
          ],
          correctIndex: 1,
          explanation: "In Mr. X v. Hospital Z (1998), the SC held that while medical confidentiality flows from Art. 21 privacy, when concealing HIV status threatens a third person's life/health upon marriage, the duty to warn prevails.",
          memoryFormula: "PCPNDT = No Sex Selection + Form F (`FOGSI`) | THOA = No Commercial Organ Sale | `Mr X` = Warn Endangered Spouse!",
        }
      },
    ]
  ),
};

export const DOMAIN_STORY_COURSES: Record<LawDomainId, DomainStoryCourse> = {
  ...BASE_STORY_COURSES,
  ...EXTRA_COURSES,
} as Record<LawDomainId, DomainStoryCourse>;

export function getDomainStoryCourse(domainId: LawDomainId): DomainStoryCourse {
  return (
    DOMAIN_STORY_COURSES[domainId] || {
      domainId,
      courseTitle: `${domainId.toUpperCase()} Story Mastery`,
      overview: "Interactive story-based curriculum and active recall mastery.",
      chapters: DOMAIN_STORY_COURSES["criminal-law"].chapters,
    }
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// ACTIVE RECALL PROGRESS STORAGE (localStorage)
// ═════════════════════════════════════════════════════════════════════════════
const STORY_RECALL_KEY = "trana_study_story_recall_v1";

export function getStoryRecallMap(): Record<string, Record<string, boolean>> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORY_RECALL_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function markStoryChapterRecalled(
  domainId: LawDomainId,
  chapterId: string
): Record<string, boolean> {
  const all = getStoryRecallMap();
  const domainMap = { ...(all[domainId] || {}), [chapterId]: true };
  all[domainId] = domainMap;
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORY_RECALL_KEY, JSON.stringify(all));
    } catch {}
  }
  return domainMap;
}
