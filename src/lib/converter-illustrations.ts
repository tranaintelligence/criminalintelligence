import type { SectionMapping } from "@/lib/student-legal-library";

export type IllustrationTheme =
  | "theft_take"
  | "deceit_fraud"
  | "violent_confrontation"
  | "conspiracy_secret"
  | "police_procedure"
  | "court_bail"
  | "digital_evidence"
  | "reputation_speech"
  | "family_dowry";

export interface IllustrationScene {
  id: number;
  chapter: string;
  headline: string;
  storyText: string;
  keyTakeaways: string[];
  screenCaption: string;
  actorLeftLabel: string;
  actorRightLabel: string;
  speechLeft: string;
  speechRight: string;
  actionTag: string;
  propLabel: string;
}

export interface SectionIllustrationStory {
  theme: IllustrationTheme;
  scenarioTitle: string;
  castLine: string;
  scenes: [IllustrationScene, IllustrationScene, IllustrationScene];
}

// ═════════════════════════════════════════════════════════════════════════════
// CURATED REAL-WORLD SITUATIONAL ILLUSTRATIONS BY SECTION KEY
// Key format: "IPC:<sec>", "CRPC:<sec>", "IEA:<sec>"
// ═════════════════════════════════════════════════════════════════════════════

const CURATED_ILLUSTRATIONS: Record<string, SectionIllustrationStory> = {
  // ── IPC ↔ BNS ──────────────────────────────────────────────────────────────
  "IPC:34": {
    theme: "conspiracy_secret",
    scenarioTitle: "Illustration: Lookout Friend Guarding Door During Store Heist",
    castLine: "Cast: Sameer (Lookout Outside), Deepak (Inside Store) & Shopkeeper",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Two Accomplices Divide Roles Before Entering",
        storyText:
          "Sameer and Deepak plan to loot a jewellery counter together. Before entering, they agree that Deepak will confront the owner inside while Sameer guards the alley entrance to block anyone from helping.",
        keyTakeaways: [
          "Pre-Arranged Plan: Both share a 'common intention' (prior meeting of minds) before the act occurs.",
          "Different Roles: One executes inside; the other keeps watch at the gate.",
        ],
        screenCaption: "Sameer & Deepak split roles under one common plan",
        actorLeftLabel: "Sameer (Lookout)",
        actorRightLabel: "Deepak (Inside)",
        speechLeft: "I'll guard the main door—signal if needed!",
        speechRight: "Got it—I'll grab the tray while you watch!",
        actionTag: "Common Intention",
        propLabel: "Shared Plan",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Deepak Commits Violence Inside; Sameer Only Stands Watch",
        storyText:
          "Deepak assaults the store owner inside and escapes with cash. Sameer never touches the cash or hits anyone—he merely stood outside watching the street. Later Sameer claims: 'I didn't touch a thing!'",
        keyTakeaways: [
          "Famous Rule (Barendra Kumar Ghosh v. King Emperor): 'They also serve who only stand and wait!'",
          "Active Participation: Standing guard in furtherance of the shared intention makes Sameer equally participating.",
        ],
        screenCaption: "Only guarding the door makes lookout equally liable",
        actorLeftLabel: "Sameer (At Door)",
        actorRightLabel: "Defence Claim",
        speechLeft: "Wait—I never hit anyone inside!",
        speechRight: "You stood guard to further the crime!",
        actionTag: "Joint Participation",
        propLabel: "Lookout Post",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Both Equated as Principals Under BNS §3(5) (IPC §34)",
        storyText:
          "Under BNS Section 3(5) (formerly IPC Section 34), the criminal act is treated as done by BOTH in the same manner as if each did it alone!",
        keyTakeaways: [
          "Joint Liability Principle: IPC §34 moved cleanly to BNS §3(5) as a rule of evidence/constructive liability.",
          "Requires active participation + prior concert (distinct from BNS §190 Common Object which needs 5+ people).",
        ],
        screenCaption: "Court holds both fully liable under BNS §3(5)",
        actorLeftLabel: "Court Bench",
        actorRightLabel: "Sameer & Deepak",
        speechLeft: "Common intention + participation proved.",
        speechRight: "Equal liability under BNS §3(5)!",
        actionTag: "BNS §3(5)",
        propLabel: "Joint Verdict",
      },
    ],
  },

  "IPC:120B": {
    theme: "conspiracy_secret",
    scenarioTitle: "Illustration: Secret Vault-Heist Plan Caught Before Execution",
    castLine: "Cast: Karan & Kabir (Co-Conspirators) vs. Investigators",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Two Friends Plotting a Midnight Bank Robbery",
        storyText:
          "Inside a locked basement room, Karan and Kabir spread out a bank's blueprint and agree: Karan will cut the alarm wires while Kabir cracks the safe this Friday night.",
        keyTakeaways: [
          "Two-Person Rule: At least two persons must reach an agreement to do an illegal act (or a legal act by illegal means).",
          "Secret Agreement: Mere intention inside one person's mind is not conspiracy—agreement between two+ minds is essential.",
        ],
        screenCaption: "Two accomplices agree secretly over a heist blueprint",
        actorLeftLabel: "Karan",
        actorRightLabel: "Kabir",
        speechLeft: "I'll cut the wires at 2 AM Friday.",
        speechRight: "Agreed—then I'll open the safe.",
        actionTag: "Meeting of Minds",
        propLabel: "Secret Blueprint",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Police Intercept Chats on Thursday Before Break-In!",
        storyText:
          "Police raid the basement on Thursday and seize encrypted chats and blueprints. Neither man has visited the bank yet, so they argue: 'We haven't stolen a single rupee yet!'",
        keyTakeaways: [
          "No Overt Act Needed for Serious Offences: Because the planned crime (robbery) carries ≥ 2 years jail, the AGREEMENT alone completes conspiracy!",
          "For minor non-2yr illegal acts, at least one overt act in furtherance is required.",
        ],
        screenCaption: "Crime completed the moment they agreed on Friday heist",
        actorLeftLabel: "Conspirators",
        actorRightLabel: "Investigator",
        speechLeft: "We didn't even step inside the bank yet!",
        speechRight: "Your agreement to commit a felony IS the offence!",
        actionTag: "Agreement = Crime",
        propLabel: "Chat Evidence",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Punished Like Abettors Under Section 61 BNS (IPC §120B)",
        storyText:
          "Under BNS §61 (formerly IPC §120B), both Karan and Kabir face the same punishment bracket as abetting the planned robbery.",
        keyTakeaways: [
          "Continuity: Ingredients remain identical; pre-1 July 2024 conspiracies are tried under IPC §120B.",
        ],
        screenCaption: "Both face abetment-level liability under BNS §61",
        actorLeftLabel: "Court Bench",
        actorRightLabel: "Verdict",
        speechLeft: "Planned felony carries ≥ 2 yrs.",
        speechRight: "Liable under BNS §61!",
        actionTag: "BNS §61",
        propLabel: "Abetment Parity",
      },
    ],
  },

  "IPC:141": {
    theme: "violent_confrontation",
    scenarioTitle: "Illustration: Crowd of 5+ Blocking Public Officer With Sticks",
    castLine: "Cast: Group of 6 Protesters vs. Municipal Officer",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Six Neighbours Assemble to Stop Lawful Sealing Order",
        storyText:
          "Six people carrying wooden sticks gather outside an illegal warehouse sharing one goal: forcibly stopping a Municipal Inspector from executing a Court sealing order.",
        keyTakeaways: [
          "Magic Number = 5 or More: Unlawful assembly requires at least 5 persons sharing one of the prohibited common objects.",
          "4 Friends Can't Form It: Under 5 persons, unlawful assembly under BNS §189 does not arise.",
        ],
        screenCaption: "Six persons gather sharing one unlawful common object",
        actorLeftLabel: "Group of 6",
        actorRightLabel: "Inspector",
        speechLeft: "All six of us won't let him seal this gate!",
        speechRight: "I have a lawful Court sealing order!",
        actionTag: "5+ Assembly",
        propLabel: "Common Object",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Show of Criminal Force Against Public Servant",
        storyText:
          "Even before any brick is thrown, the group waves sticks and surrounds the Inspector to overawe him by show of criminal force. If violence erupts, it escalates to Rioting (BNS §191).",
        keyTakeaways: [
          "5 Prohibited Objects: Overawing government/public servant, resisting law execution, committing mischief/trespass, taking possession by force, or compelling illegal acts.",
        ],
        screenCaption: "Forceful assembly blocks lawful public duty",
        actorLeftLabel: "Assembly",
        actorRightLabel: "Inspector",
        speechLeft: "Step back or else!",
        speechRight: "Blocking lawful execution triggers §189!",
        actionTag: "Criminal Force",
        propLabel: "Blocked Duty",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Every Member Liable Under BNS §189 / §190 (IPC §141/149)",
        storyText:
          "Each of the 6 members who stayed part of the unlawful assembly knowing its object is punishable under BNS §189, and if an offence occurs in prosecution of common object, every member answers under §190.",
        keyTakeaways: [
          "Continuity: IPC §141 ➔ BNS §189; IPC §147/148 Rioting ➔ BNS §191; IPC §149 Common Object ➔ BNS §190.",
        ],
        screenCaption: "Unlawful assembly punished under BNS §189–191",
        actorLeftLabel: "Court",
        actorRightLabel: "Group",
        speechLeft: "5+ members + unlawful common object!",
        speechRight: "Guilty under BNS §189!",
        actionTag: "BNS §189",
        propLabel: "Order Upheld",
      },
    ],
  },

  "IPC:147": {
    theme: "violent_confrontation",
    scenarioTitle: "Illustration: Peaceful Assembly Turns Into Brick-Throwing Mob",
    castLine: "Cast: Assembly of 7 Persons & Shopfronts",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Group of Seven Demands Reversal of Market Eviction",
        storyText:
          "Seven evicted stall owners gather outside the market office. Initially they shout slogans, satisfying the 5-person threshold of an assembly.",
        keyTakeaways: [
          "Key Prerequisite: Rioting cannot happen without an existing 'unlawful assembly' of 5 or more people first!",
        ],
        screenCaption: "Group of 7 gathers outside market building",
        actorLeftLabel: "7 Members",
        actorRightLabel: "Market Gate",
        speechLeft: "We demand our stalls back right now!",
        speechRight: "Stay peaceful outside the gate.",
        actionTag: "Unlawful Assembly",
        propLabel: "Crowd of 7",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Violence & Glass Shattering Breaks Out",
        storyText:
          "Two members pick up stones and smash the market office windows while others push down the police barricade. The moment force or violence is used, the assembly becomes RIOTING!",
        keyTakeaways: [
          "Definition Trigger: Unlawful Assembly + Use of Force or Violence by ANY member = Rioting (BNS §191).",
          "Deadly Weapon Escalation: Carrying iron rods/knives elevates it under §191(3) (former IPC §148).",
        ],
        screenCaption: "Use of force converts assembly into Rioting",
        actorLeftLabel: "Rioters",
        actorRightLabel: "Barricade",
        speechLeft: "Break down the barricade!",
        speechRight: "Violence used—Rioting triggered!",
        actionTag: "Force / Violence",
        propLabel: "Shattered Gate",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Rioting Liability Under BNS §191 (IPC §147 / §148)",
        storyText:
          "All active members of the assembly face up to 2 years jail (or 3 years if armed with deadly weapons) under BNS §191.",
        keyTakeaways: [
          "IPC §147/148 merged cleanly into BNS §191(2) and §191(3).",
        ],
        screenCaption: "Conviction under BNS §191 for rioting",
        actorLeftLabel: "Court",
        actorRightLabel: "Rioters",
        speechLeft: "Assembly used active force/violence.",
        speechRight: "Punishable under BNS §191!",
        actionTag: "BNS §191",
        propLabel: "2–3 Yrs Jail",
      },
    ],
  },

  "IPC:149": {
    theme: "violent_confrontation",
    scenarioTitle: "Illustration: Common Object Vicarious Liability in Mob Attack",
    castLine: "Cast: Leader & 5 Associates Attacking Rival Camp",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Six Armed Associates March Knowing Clash Is Likely",
        storyText:
          "Six men armed with lathis march to a rival contractor's site knowing their common object is to violently thrash anyone resisting their takeover.",
        keyTakeaways: [
          "Group Requirement: Needs 5+ members (unlike BNS §3(5) which works even with 2 people).",
        ],
        screenCaption: "6-member armed group shares common violent object",
        actorLeftLabel: "Mob (6)",
        actorRightLabel: "Site Guard",
        speechLeft: "Beat anyone who tries to stop our takeover!",
        speechRight: "There are six of them with sticks!",
        actionTag: "Common Object",
        propLabel: "Group of 6",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "One Member Inflicts Fracture While Others Surround Victim",
        storyText:
          "Only Member #1 swings the heavy rod breaking the guard's arm, while Members #2–#6 surround the victim shouting encouragement and blocking escape.",
        keyTakeaways: [
          "Two Limbs of §190: Offence committed either (a) in prosecution of the common object, OR (b) such as members KNEW was likely to be committed.",
        ],
        screenCaption: "One strikes the blow; all 6 share common-object guilt",
        actorLeftLabel: "Members #2–6",
        actorRightLabel: "Judge",
        speechLeft: "Only #1 actually swung the rod!",
        speechRight: "You knew grievous hurt was likely—§190 applies!",
        actionTag: "Constructive Guilt",
        propLabel: "Shared Guilt",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "All Six Guilty Under BNS §190 (IPC §149)",
        storyText:
          "Every member of the unlawful assembly is held guilty of the grievous hurt offence under BNS §190 read with the substantive hurt section.",
        keyTakeaways: [
          "Substantive Offence Status: Unlike BNS §3(5), BNS §190 creates an independent substantive liability.",
        ],
        screenCaption: "All assembly members answer for common object act",
        actorLeftLabel: "Court Bench",
        actorRightLabel: "Mob Members",
        speechLeft: "Knew offence was likely in prosecution.",
        speechRight: "All 6 liable under BNS §190!",
        actionTag: "BNS §190",
        propLabel: "Full Liability",
      },
    ],
  },

  "IPC:279": {
    theme: "violent_confrontation",
    scenarioTitle: "Illustration: Speeding Through Crowded School Zone Without Injury",
    castLine: "Cast: Speeding Motorist (Vikram) & Pedestrians",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Heavy Evening Pedestrian Traffic Near Market Crossing",
        storyText:
          "Schoolchildren and elderly shoppers are walking across a narrow busy bazaar road. Vikram approaches in his SUV at 105 km/h on the wrong lane to beat a yellow light.",
        keyTakeaways: [
          "Public Way Requirement: Must occur on a public road/highway where public human life is endangered.",
        ],
        screenCaption: "SUV races at 105 km/h into crowded crossing",
        actorLeftLabel: "Vikram (SUV)",
        actorRightLabel: "Pedestrians",
        speechLeft: "Out of my way—I'm in a huge hurry!",
        speechRight: "Watch out! He's on the wrong side!",
        actionTag: "Public Highway",
        propLabel: "Speeding Car",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Pedestrians Leap Aside Just in Time — Zero Collision!",
        storyText:
          "Shoppers dive onto the footpath just inches before the SUV screeches past. Nobody is physically hit! Vikram protests to traffic police: 'Nobody got hurt—why stop me?'",
        keyTakeaways: [
          "No Injury Required: Unlike §106 (causing death) or hurt sections, BNS §281 (IPC §279) punishes the ENDANGERMENT itself!",
          "Test: Driving so rashly or negligently as to endanger human life or likely cause hurt.",
        ],
        screenCaption: "Near-miss endangers human life even with zero impact",
        actorLeftLabel: "Vikram",
        actorRightLabel: "Traffic Cop",
        speechLeft: "Nobody even got a scratch!",
        speechRight: "Your rash speed endangered human lives—§281!",
        actionTag: "Endangered Life",
        propLabel: "Near-Miss Risk",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Punished Under BNS §281 (Former IPC §279)",
        storyText:
          "Traffic police book Vikram under BNS §281 for rash driving on a public way (up to 6 months jail, ₹1,000 fine, or both).",
        keyTakeaways: [
          "BNS §281 = IPC §279 exact continuity; separate from MV Act fines.",
        ],
        screenCaption: "Rash driving booked even without physical collision",
        actorLeftLabel: "Magistrate",
        actorRightLabel: "Driver",
        speechLeft: "Act likely to cause hurt on public way.",
        speechRight: "Convicted under BNS §281!",
        actionTag: "BNS §281",
        propLabel: "6 Mo / Fine",
      },
    ],
  },

  "IPC:300": {
    theme: "violent_confrontation",
    scenarioTitle: "Illustration: Cold-Blooded Stabbing vs. Grave Sudden Provocation",
    castLine: "Cast: Accused (A) & Victim (Z)",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Testing When Homicide Rises to 'Murder'",
        storyText:
          "Consider two scenarios: (1) A hides with a sharp knife intending to kill Z; vs (2) Z suddenly assaults A's child and A loses self-control on the spot and strikes Z once fatally.",
        keyTakeaways: [
          "Heart of Murder Law: Culpable homicide (§100) is the genus; Murder (§101) is its aggravated species!",
        ],
        screenCaption: "Comparing calculated murder vs. sudden provocation",
        actorLeftLabel: "Scenario 1 (A)",
        actorRightLabel: "Scenario 2 (Provoked)",
        speechLeft: "I'm waiting to stab Z in the heart.",
        speechRight: "Sudden loss of self-control!",
        actionTag: "Mens Rea Test",
        propLabel: "4 Murder Clauses",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Virsa Singh Test: Intended Injury Is Sufficient in Ordinary Course",
        storyText:
          "In Scenario 1, A deliberately drives the knife deep into Z's chest—that specific injury is objectively sufficient in the ordinary course of nature to cause death (Clause 3 of §101 BNS).",
        keyTakeaways: [
          "4 Clauses of §101 BNS (IPC §300): Intent to kill; intent to cause fatal bodily injury; injury ordinarily sufficient to cause death; imminently dangerous act without excuse.",
          "5 Exceptions Reduce Murder to §105 Culpable Homicide: Grave & sudden provocation, exceeding private defence, public servant excess, sudden fight, consent.",
        ],
        screenCaption: "Applying 4 clauses + 5 statutory exceptions",
        actorLeftLabel: "Clause 1–4",
        actorRightLabel: "5 Exceptions",
        speechLeft: "Injury intended is fatal in ordinary course!",
        speechRight: "Check sudden fight / provocation!",
        actionTag: "Virsa Singh Test",
        propLabel: "BNS §101",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Murder (§101/103 BNS) vs. Non-Murder Homicide (§105)",
        storyText:
          "Scenario 1 is Murder (Death / Life under §103). Scenario 2 drops into Culpable Homicide Not Amounting to Murder under §105 if all provocation safeguards pass.",
        keyTakeaways: [
          "Exact Structural Continuity: IPC §300 ➔ BNS §101.",
        ],
        screenCaption: "Court classifies Scenario 1 as Murder (§101/103)",
        actorLeftLabel: "Court Bench",
        actorRightLabel: "Accused",
        speechLeft: "Calculated fatal stab—no exception.",
        speechRight: "Guilty of Murder (§101/103)!",
        actionTag: "BNS §101",
        propLabel: "Homicide Rule",
      },
    ],
  },

  "IPC:302": {
    theme: "violent_confrontation",
    scenarioTitle: "Illustration: Intentional Fatal Shot vs. Mob Lynching",
    castLine: "Cast: Arjun (Accused) & Vikram (Victim)",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Premeditated Confrontation Outside Farmhouse",
        storyText:
          "After months of bitter rivalry, Arjun loads a revolver and waits outside Vikram's farmhouse intending to end Vikram's life.",
        keyTakeaways: [
          "Example: Arjun deliberately aims a loaded firearm at Vikram's chest from close range.",
          "Mental State: Clear intention to cause death distinguishes §103 murder from negligence.",
        ],
        screenCaption: "Arjun waits armed outside Vikram's gate",
        actorLeftLabel: "Arjun",
        actorRightLabel: "Vikram",
        speechLeft: "Today this dispute ends permanently.",
        speechRight: "Stay back! Put that weapon down!",
        actionTag: "Intentional Setup",
        propLabel: "Loaded Weapon",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Firing Fatal Shot + 2023 Mob Lynching Proviso",
        storyText:
          "Arjun pulls the trigger directly at Vikram's chest, causing instant death without any sudden provocation or self-defence.",
        keyTakeaways: [
          "Actus Reus: Voluntary act directly causing death with requisite mens rea.",
          "2023 Addition (§103(2) BNS): Murder committed by 5+ persons acting together on race, caste, sex, or language is separately penalized as mob lynching.",
        ],
        screenCaption: "Fatal blow struck intentionally without excuse",
        actorLeftLabel: "Arjun",
        actorRightLabel: "Vikram",
        speechLeft: "Shot fired straight at chest!",
        speechRight: "Fatal wound sustained!",
        actionTag: "Causation Proven",
        propLabel: "Fatal Impact",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Conviction Under Section 103 BNS (Former IPC §302)",
        storyText:
          "Because Arjun intended death and no statutory exception applies, the Court sentences him to Death or Life Imprisonment plus fine under BNS §103.",
        keyTakeaways: [
          "Pre-1 July 2024 murders remain governed by IPC §302 under BNS §358 savings.",
        ],
        screenCaption: "Sessions Court pronounces life/death penalty",
        actorLeftLabel: "Court",
        actorRightLabel: "Verdict",
        speechLeft: "Mens rea + causation proved.",
        speechRight: "Liable under §103 BNS!",
        actionTag: "BNS §103",
        propLabel: "Session Verdict",
      },
    ],
  },

  "IPC:304A": {
    theme: "violent_confrontation",
    scenarioTitle: "Illustration: Fatal Hit-and-Run vs. Calling Emergency Help",
    castLine: "Cast: Truck Driver (Manoj) & Injured Cyclist",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Reckless Night Overtaking Causes Fatal Collision",
        storyText:
          "Manoj drives rashly without headlights on a foggy highway (NO intention to kill anyone), striking a cyclist who suffers critical injuries.",
        keyTakeaways: [
          "Crucial Contrast: No intention to cause death—the blame rests on criminal rashness or gross negligence (BNS §106 / former IPC §304A).",
        ],
        screenCaption: "Negligent driving causes severe road accident",
        actorLeftLabel: "Manoj",
        actorRightLabel: "Cyclist",
        speechLeft: "Oh no! I didn't see the cyclist!",
        speechRight: "Critically injured on road!",
        actionTag: "No Intent / Rash",
        propLabel: "Highway Crash",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "The Fork in the Road: Report & Help vs. Fleeing Scene!",
        storyText:
          "If Manoj rushes the cyclist to hospital & reports to police, BNS §106(1) caps jail at 5 years. If he ESCAPES without reporting to a police officer/Magistrate, harsher hit-and-run §106(2) applies!",
        keyTakeaways: [
          "2023 Modification: IPC §304A carried max 2 years. BNS §106(1) raises negligence death to 5 years; §106(2) hit-and-run without reporting raises it up to 10 years!",
          "Doctors Note: Registered medical practitioners acting negligently during treatment face up to 2 years under §106(1) proviso.",
        ],
        screenCaption: "Escaping without reporting triggers harsher §106(2)",
        actorLeftLabel: "Fleeing Driver",
        actorRightLabel: "BNS §106(2)",
        speechLeft: "Let me speed away so nobody catches me!",
        speechRight: "Hit & run without report = up to 10 yrs!",
        actionTag: "Hit & Run Split",
        propLabel: "Report Duty",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Graduated Punishment Under BNS §106 (IPC §304A)",
        storyText:
          "Reporting the accident keeps sentencing under §106(1) (up to 5 yrs); fleeing the dying victim triggers aggravated liability under §106(2).",
        keyTakeaways: [
          "Pre-1 July 2024 accidents stay under 2-year IPC §304A cap.",
        ],
        screenCaption: "Reporting duty separates §106(1) from §106(2)",
        actorLeftLabel: "Court",
        actorRightLabel: "Driver",
        speechLeft: "Did accused flee without reporting?",
        speechRight: "Sentenced under BNS §106!",
        actionTag: "BNS §106",
        propLabel: "5–10 Yrs Cap",
      },
    ],
  },

  "IPC:304B": {
    theme: "family_dowry",
    scenarioTitle: "Illustration: Unnatural Death Within 7 Years Over Dowry",
    castLine: "Cast: Ananya (Bride) & In-Laws",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Continuous Dowry Harassment Soon After Marriage",
        storyText:
          "Two years after Ananya's wedding, her husband and in-laws repeatedly taunt and assault her demanding ₹5 Lakhs and a car from her parents.",
        keyTakeaways: [
          "7-Year Window: Death must occur within 7 years of marriage under unnatural/burn/bodily-injury circumstances.",
          "Dowry Nexus: Cruelty must link directly to an unlawful dowry demand.",
        ],
        screenCaption: "Year 2 of marriage: repeated dowry coercion",
        actorLeftLabel: "In-Laws",
        actorRightLabel: "Ananya",
        speechLeft: "Bring ₹5 Lakhs from your parents or else!",
        speechRight: "Please stop harassing me...",
        actionTag: "Within 7 Years",
        propLabel: "Dowry Demand",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Cruelty 'Soon Before Death' & Unnatural Demise",
        storyText:
          "Days after fresh threats over dowry calls recorded by her sister, Ananya suffers fatal burn injuries at her matrimonial home under unnatural circumstances.",
        keyTakeaways: [
          "'Soon Before Death': Courts test for a live, proximate nexus between dowry harassment and death.",
          "Mandatory Presumption (BSA §118): Court SHALL presume accused caused dowry death once proximate dowry cruelty is shown.",
        ],
        screenCaption: "Proximate cruelty triggers BSA §118 presumption",
        actorLeftLabel: "Evidence Log",
        actorRightLabel: "Presumption",
        speechLeft: "Threatened days before fatal burns!",
        speechRight: "BSA §118 presumption triggered!",
        actionTag: "Live Link Proved",
        propLabel: "7-Year Clock",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Minimum 7 Years to Life Under BNS §80 (IPC §304B)",
        storyText:
          "Unless the accused rebuts the statutory presumption, BNS §80 imposes minimum 7 years imprisonment extending up to Life Imprisonment.",
        keyTakeaways: [
          "Exact Continuity: Elements match IPC §304B identically under BNS §80.",
        ],
        screenCaption: "Minimum 7 years to Life under BNS §80",
        actorLeftLabel: "Session Court",
        actorRightLabel: "Accused",
        speechLeft: "All 4 ingredients proved.",
        speechRight: "Min. 7 yrs to Life (§80 BNS)",
        actionTag: "BNS §80",
        propLabel: "Sessions Verdict",
      },
    ],
  },

  "IPC:378": {
    theme: "theft_take",
    scenarioTitle: "Illustration: Taking Z's Ring & The < ₹5,000 Community Rule",
    castLine: "Cast: Kabir (Taker) & Meera (Owner)",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Unattended Watch / Ring on Meera's Office Table",
        storyText:
          "Meera leaves her gold watch (worth ₹25,000) or silver ring (worth ₹3,500) on her office table while stepping out for tea. Kabir spots it alone.",
        keyTakeaways: [
          "Possession Test: Even when Meera steps out briefly, the property remains in her lawful possession.",
          "Zero Consent: Meera never permitted Kabir to touch or take it.",
        ],
        screenCaption: "Meera steps away; ring stays in her possession",
        actorLeftLabel: "Kabir",
        actorRightLabel: "Meera's Desk",
        speechLeft: "Nobody is watching that table...",
        speechRight: "Property in Meera's possession",
        actionTag: "No Consent",
        propLabel: "Ring / Watch",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Dishonest Moving Completes Theft Immediately",
        storyText:
          "Kabir slips the item into his pocket intending to keep it dishonestly and walks toward the exit. Theft is complete the moment he moves it!",
        keyTakeaways: [
          "Even if caught at the gate before leaving the building, 'moving' the item dishonestly already completed theft.",
          "Contrast: Had Meera entrusted the watch to Kabir for repair, keeping it would be Breach of Trust (BNS §316), NOT Theft.",
        ],
        screenCaption: "Kabir pockets & moves property dishonestly",
        actorLeftLabel: "Kabir",
        actorRightLabel: "Meera",
        speechLeft: "In my pocket now—moving it out!",
        speechRight: "Hey! My item is gone!",
        actionTag: "Dishonest Moving",
        propLabel: "Stolen Ring",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Standard Jail vs. Community Service (< ₹5,000 Proviso)",
        storyText:
          "For a ₹25,000 watch, Kabir faces up to 3 years jail under BNS §303(2). For a ₹3,500 ring (<₹5,000) where Kabir is a first-timer and returns/restores it, community service applies!",
        keyTakeaways: [
          "2023 Reform: BNS §303(2) Proviso adds community service for first-time low-value theft restitution.",
        ],
        screenCaption: "Value <₹5,000 & first-time return unlocks community service",
        actorLeftLabel: "Magistrate",
        actorRightLabel: "Kabir",
        speechLeft: "Value < ₹5,000 & restored!",
        speechRight: "Community service ordered (§303)!",
        actionTag: "BNS §303(2)",
        propLabel: "Restitution",
      },
    ],
  },

  "IPC:405": {
    theme: "deceit_fraud",
    scenarioTitle: "Illustration: Watchmaker Selling Customer's Entrusted Watch",
    castLine: "Cast: Watchmaker (Harish) & Customer (Ritu)",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Lawful Entrustment for Repair — Not Secret Taking!",
        storyText:
          "Ritu willingly hands her antique ₹40,000 watch to Harish's repair shop for battery replacement and gets a repair receipt. Harish takes possession lawfully with Ritu's full consent.",
        keyTakeaways: [
          "Key Distinction From Theft: Ritu CONSENTED to hand over custody; Harish initially held honest lawful possession.",
        ],
        screenCaption: "Ritu willingly entrusts her watch for repair",
        actorLeftLabel: "Ritu (Owner)",
        actorRightLabel: "Harish (Repair)",
        speechLeft: "Please replace the battery by Friday!",
        speechRight: "Sure, leave it safely with me.",
        actionTag: "Lawful Entrustment",
        propLabel: "Entrusted Watch",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Harish Dishonestly Converts & Sells the Watch for Cash",
        storyText:
          "Needing quick money on Wednesday, Harish sells Ritu's watch to a pawn broker and pockets ₹25,000—dishonestly violating the trust under which he held it.",
        keyTakeaways: [
          "Theft vs Breach of Trust vs Cheating: Theft = no consent; Cheating = deceit from Day 1; Breach of Trust (BNS §316) = honest entrustment first, dishonest conversion later!",
        ],
        screenCaption: "Entrusted item dishonestly converted to own use",
        actorLeftLabel: "Harish",
        actorRightLabel: "Ritu",
        speechLeft: "Sold her watch and pocketed the cash!",
        speechRight: "Where is my entrusted watch?!",
        actionTag: "Dishonest Conversion",
        propLabel: "Broken Trust",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Criminal Breach of Trust Under BNS §316 (IPC §405/406)",
        storyText:
          "Because Harish misappropriated property entrusted to him in breach of legal contract/trust, he faces up to 5 years jail under BNS §316(2) (raised from 3 yrs in IPC §406!).",
        keyTakeaways: [
          "2023 Enhancement: Simple criminal breach of trust penalty increased from 3 years (IPC §406) to 5 years under BNS §316(2)!",
        ],
        screenCaption: "Punishment raised up to 5 years under BNS §316(2)",
        actorLeftLabel: "Court",
        actorRightLabel: "Harish",
        speechLeft: "Entrusted property misappropriated!",
        speechRight: "Up to 5 yrs under BNS §316!",
        actionTag: "BNS §316(2)",
        propLabel: "5 Yrs Max",
      },
    ],
  },

  "IPC:420": {
    theme: "deceit_fraud",
    scenarioTitle: "Illustration: Selling Fake Brass Coins as Pure 24K Gold",
    castLine: "Cast: Con Artist (Rohan) & Buyer (Neha)",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Deceptive Representation From the Very First Moment",
        storyText:
          "Rohan polishes cheap brass bars with fake hallmarks and persuades Neha he is a genuine exporter offloading urgent 24K gold at half market rate.",
        keyTakeaways: [
          "Day-One Dishonesty: Unlike civil loan defaults, deceptive intention exists from the very start.",
        ],
        screenCaption: "Rohan shows forged hallmark stamps to trick Neha",
        actorLeftLabel: "Rohan",
        actorRightLabel: "Neha",
        speechLeft: "Certified 24K gold—urgent half-price sale!",
        speechRight: "The stamp looks real—let me pay you!",
        actionTag: "Deceitful Pitch",
        propLabel: "Fake Gold",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Victim Hands Over ₹80,000 Induced by the Lie",
        storyText:
          "Relying on Rohan's lie, Neha hands over ₹80,000 cash. Hours later a jeweller tests the bar and confirms it is worthless painted brass.",
        keyTakeaways: [
          "Delivery Required for Aggravated Cheating (§318(4) BNS): The victim must actually deliver money, property, or valuable security.",
        ],
        screenCaption: "Neha hands over ₹80,000 deceived by false claim",
        actorLeftLabel: "Rohan",
        actorRightLabel: "Neha",
        speechLeft: "Cash taken—vanishing now!",
        speechRight: "The jeweller says it's fake brass!",
        actionTag: "Property Delivered",
        propLabel: "₹80,000 Cash",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Punishable Up to 7 Years Under BNS §318(4) (IPC §420)",
        storyText:
          "Deception + dishonest inducement + delivery of ₹80,000 makes Rohan liable for up to 7 years imprisonment and fine under BNS §318(4).",
        keyTakeaways: [
          "IPC §415 (simple cheating) and §420 (property cheating) consolidated inside BNS §318(1)–(4).",
        ],
        screenCaption: "Deceptive property delivery triggers BNS §318(4)",
        actorLeftLabel: "Prosecutor",
        actorRightLabel: "Court",
        speechLeft: "Fraudulent intent proved from start.",
        speechRight: "Up to 7 yrs under BNS §318(4)!",
        actionTag: "BNS §318(4)",
        propLabel: "Conviction",
      },
    ],
  },

  "IPC:504": {
    theme: "violent_confrontation",
    scenarioTitle: "Illustration: Loud Bazaar Insults Intended to Spark a Fight",
    castLine: "Cast: Provoker (Suresh) & Calm Citizen (Dev)",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Minor Scooter Brush Outside Crowded Market",
        storyText:
          "After a slight scooter touch in a crowded bazaar, shoppers gather. Suresh wants Dev to lose his temper and throw the first punch in front of bystanders.",
        keyTakeaways: [
          "Context: A public crowd makes any physical brawl immediately disrupt public peace.",
        ],
        screenCaption: "Crowd gathers around minor street dispute",
        actorLeftLabel: "Suresh",
        actorRightLabel: "Dev",
        speechLeft: "Let's see how long he stays calm...",
        speechRight: "No damage done—let's just move on.",
        actionTag: "Public Crowd",
        propLabel: "Bazaar Lane",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Intentional Abuse Screamed to Provoke Retaliation",
        storyText:
          "Suresh steps nose-to-nose screaming vicious insults about Dev's family, knowing it is likely to provoke Dev into hitting him and triggering a street fight.",
        keyTakeaways: [
          "Even If Victim Doesn't Hit Back: The offence completes the moment Suresh knowingly provokes a likely breach of peace!",
          "Ordinary rudeness without likelihood of violence/crime is NOT §352.",
        ],
        screenCaption: "Deliberate provocation threatens breach of public peace",
        actorLeftLabel: "Suresh",
        actorRightLabel: "Dev",
        speechLeft: "[Loud targeted family slurs!]",
        speechRight: "I'm calling police instead of fighting!",
        actionTag: "Intent to Provoke",
        propLabel: "Peace Risk",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Booked Under BNS §352 (Former IPC §504)",
        storyText:
          "Police book Suresh under BNS §352 (up to 2 years imprisonment, fine, or both) for intentional insult with intent/knowledge to provoke breach of peace.",
        keyTakeaways: [
          "Exact Continuity: IPC §504 ➔ BNS §352.",
        ],
        screenCaption: "Intentional insult penalized under BNS §352",
        actorLeftLabel: "Magistrate",
        actorRightLabel: "Suresh",
        speechLeft: "Likely to provoke breach of peace!",
        speechRight: "Guilty under BNS §352!",
        actionTag: "BNS §352",
        propLabel: "Up to 2 Yrs",
      },
    ],
  },

  "IPC:124A": {
    theme: "reputation_speech",
    scenarioTitle: "Illustration: Peaceful Policy Criticism vs. Armed Secession",
    castLine: "Cast: Peaceful Critic vs. Armed Insurgent",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Two Public Speeches With Vastly Different Intent",
        storyText:
          "Citizen A criticizes economic policy sharply and urges voters to defeat the government peacefully. Speaker B circulates manuals calling for armed rebellion and breaking a state away from India.",
        keyTakeaways: [
          "Repeal of 'Sedition': BNS §152 omits colonial IPC §124A's phrase 'hatred/contempt against Government'.",
        ],
        screenCaption: "Contrasting lawful dissent with armed rebellion",
        actorLeftLabel: "Citizen A (Critic)",
        actorRightLabel: "Speaker B (Armed)",
        speechLeft: "Change this policy at the next election!",
        speechRight: "Take up arms & break off territory!",
        actionTag: "Speech vs Rebellion",
        propLabel: "Dissent Line",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Does It Excite Secession or Endanger Sovereignty?",
        storyText:
          "Speaker B knowingly uses encrypted broadcasts urging armed insurrection against India's territorial unity—crossings covered squarely by BNS §152. Citizen A's criticism stays fully protected by the Explanation.",
        keyTakeaways: [
          "Protected Explanation: Lawful disapproval of government measures/policies to seek change by lawful means is NOT an offence.",
        ],
        screenCaption: "Lawful criticism protected; secession triggers §152",
        actorLeftLabel: "Protected Citizen",
        actorRightLabel: "Subversive Act",
        speechLeft: "Peaceful protest is my right!",
        speechRight: "Armed rebellion threatens sovereignty!",
        actionTag: "Sovereignty Test",
        propLabel: "§152 Boundary",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Citizen A Protected; Insurgent Tried Under BNS §152",
        storyText:
          "Citizen A walks free; Speaker B faces Life Imprisonment or up to 7 years + fine under BNS §152 (non-retroactive post-1 July 2024).",
        keyTakeaways: [
          "Pending IPC §124A cases remain subject to Supreme Court stay.",
        ],
        screenCaption: "Peaceful critic cleared; §152 punishes secession",
        actorLeftLabel: "Citizen A",
        actorRightLabel: "Insurgent B",
        speechLeft: "Lawful criticism: Acquitted!",
        speechRight: "Charged under BNS §152!",
        actionTag: "BNS §152",
        propLabel: "Integrity Safe",
      },
    ],
  },

  // ── CrPC ↔ BNSS ────────────────────────────────────────────────────────────
  "CRPC:41": {
    theme: "police_procedure",
    scenarioTitle: "Illustration: Arrest Without Warrant — >7 Yrs vs. ≤7 Yrs Test",
    castLine: "Cast: Station Officer (Inspector Roy) & Suspect",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Police Receive Credible Complaint of Cognizable Offence",
        storyText:
          "Inspector Roy receives a cognizable complaint. Before handcuffing the suspect without a Magistrate's warrant, Roy must check which punishment bracket applies under BNSS §35(1).",
        keyTakeaways: [
          "Two-Tier Threshold: Up to 7 years jail requires strict recorded necessity + §35(3) Notice; Above 7 years allows arrest on credible information/reasonable suspicion.",
        ],
        screenCaption: "Officer checks 7-year punishment gate before arresting",
        actorLeftLabel: "Inspector Roy",
        actorRightLabel: "Suspect",
        speechLeft: "Let's check if max sentence exceeds 7 years!",
        speechRight: "Can police arrest me without a warrant?",
        actionTag: "7-Year Gate",
        propLabel: "BNSS §35(1)",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Recording Written Necessity Reasons or Serving Notice",
        storyText:
          "If the offence carries ≤7 years (say theft <3 yrs) and the suspect isn't fleeing or tampering with evidence, Roy CANNOT arrest blindly—he must record specific statutory grounds OR issue a §35(3) Notice!",
        keyTakeaways: [
          "5 Valid Grounds (≤7 Yrs): Prevent further offence, proper investigation, prevent tampering, prevent threat to witnesses, or ensure court presence.",
          "2023 Elderly/Infirm Protection (§35(7)): Arresting someone 60+ or infirm for <3 yr offence needs DSP prior permission!",
        ],
        screenCaption: "Checklist: Prevent tampering / flight / serve Notice",
        actorLeftLabel: "Officer Roy",
        actorRightLabel: "Magistrate",
        speechLeft: "Credible threat of witness tampering recorded!",
        speechRight: "Checking recorded reasons in case diary!",
        actionTag: "Written Reasons",
        propLabel: "Case Diary",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Lawful Arrest Tested Under BNSS §35 (Former CrPC §41)",
        storyText:
          "Unjustified warrantless arrests without recorded necessity invite judicial refusal of remand and departmental action against the officer.",
        keyTakeaways: [
          "BNSS §35 merges former CrPC §41 + §41A into one comprehensive arrest-control section.",
        ],
        screenCaption: "Written grounds safeguard against arbitrary arrest",
        actorLeftLabel: "Magistrate",
        actorRightLabel: "Officer",
        speechLeft: "Arrest necessity strictly verified.",
        speechRight: "Compliant with BNSS §35!",
        actionTag: "BNSS §35",
        propLabel: "Rights Guarded",
      },
    ],
  },

  "CRPC:41A": {
    theme: "police_procedure",
    scenarioTitle: "Illustration: Serving BNSS §35(3) Notice Instead of Arrest",
    castLine: "Cast: Officer Rao & Cooperative Shopkeeper (Aman)",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "FIR Registered Carrying ≤ 7 Years Maximum Sentence",
        storyText:
          "An FIR for a bailable/≤7-year dispute is registered against Aman, a local trader with permanent residence and no criminal past.",
        keyTakeaways: [
          "Arnesh Kumar Mandate: Immediate arrest is barred unless necessary under §35(1).",
        ],
        screenCaption: "Cooperative suspect faces ≤7 yr complaint",
        actorLeftLabel: "Officer Rao",
        actorRightLabel: "Aman",
        speechLeft: "Offence ≤ 7 yrs—arrest isn't needed yet.",
        speechRight: "I'm ready to cooperate with the probe!",
        actionTag: "Offence ≤ 7 Yrs",
        propLabel: "Case File",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Notice of Appearance Served; No Handcuffs Applied",
        storyText:
          "Officer Rao serves a written BNSS §35(3) Notice directing Aman to appear tomorrow at 10 AM. Aman signs receipt and attends investigation.",
        keyTakeaways: [
          "Statutory Immunity: So long as Aman complies with the notice, he CANNOT be arrested unless reasons are recorded in writing.",
        ],
        screenCaption: "Written Notice served; citizen cooperates peacefully",
        actorLeftLabel: "Officer Rao",
        actorRightLabel: "Aman",
        speechLeft: "Take this Notice—appear at 10 AM tomorrow.",
        speechRight: "Signed! I'll attend questioning on time.",
        actionTag: "Notice Served",
        propLabel: "§35 Notice",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Investigation Proceeds Without Custody Under BNSS §35",
        storyText:
          "Aman participates freely without illegal detention; Magistrate verifies §35 notice compliance.",
        keyTakeaways: [
          "CrPC §41A ➔ BNSS §35(3)–(6); plus §35(7) infirm/60+ safeguard.",
        ],
        screenCaption: "Liberty protected via BNSS §35 compliance",
        actorLeftLabel: "Magistrate",
        actorRightLabel: "Aman",
        speechLeft: "Notice served & honoured!",
        speechRight: "Zero illegal arrest!",
        actionTag: "BNSS §35",
        propLabel: "Liberty Safe",
      },
    ],
  },

  "CRPC:154": {
    theme: "police_procedure",
    scenarioTitle: "Illustration: Robbery on a Moving Train & Zero FIR",
    castLine: "Cast: Traveller (Priya) & City B Police Station",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Crime Occurs Across Another District's Railway Border",
        storyText:
          "Priya's laptop bag is snatched while her night train crosses rural District A. She alights at City B Station and rushes straight to City B Police at 3 AM.",
        keyTakeaways: [
          "Territorial Hurdle Removed: Informant doesn't have to travel back 100 km just to get an FIR registered.",
        ],
        screenCaption: "Priya reports interstate train crime in City B",
        actorLeftLabel: "Priya",
        actorRightLabel: "City B SHO",
        speechLeft: "My bag was stolen near District A on the train!",
        speechRight: "That's outside our map—but BNSS §173 applies!",
        actionTag: "Cross-Border Crime",
        propLabel: "Route Map",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Instant Zero FIR Logged (+ E-FIR Within 3 Days Signature)",
        storyText:
          "The SHO records Priya's complaint immediately as a Zero FIR, hands her a free copy, and forwards the case electronically to District A Police.",
        keyTakeaways: [
          "Zero FIR + E-FIR Codified: Electronics/online info signed within 3 days converts into full FIR; 14-day preliminary enquiry option for 3–7 yr offences.",
        ],
        screenCaption: "Zero FIR registered right away & forwarded",
        actorLeftLabel: "City B SHO",
        actorRightLabel: "Priya",
        speechLeft: "Zero FIR logged! Sending to District A now.",
        speechRight: "Got my free FIR copy immediately!",
        actionTag: "Zero FIR",
        propLabel: "FIR Copy",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Zero Delay Under BNSS §173 (Former CrPC §154)",
        storyText:
          "District A preserves train CCTV before deletion. Unlawful refusal by police to register cognizable FIR invites penal liability under BNS §199.",
        keyTakeaways: [
          "CrPC §154 ➔ BNSS §173 statutory codification of Zero FIR & E-FIR.",
        ],
        screenCaption: "Investigation begins without border delay",
        actorLeftLabel: "City B PS",
        actorRightLabel: "District A PS",
        speechLeft: "Zero FIR transferred.",
        speechRight: "CCTV preserved immediately!",
        actionTag: "BNSS §173",
        propLabel: "Case Active",
      },
    ],
  },

  "CRPC:167": {
    theme: "police_procedure",
    scenarioTitle: "Illustration: Splitting 15 Days Police Custody Over 40 Days",
    castLine: "Cast: Investigating Officer & Remand Magistrate",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "New Cyber Forensics Emerge on Day 25 After Arrest",
        storyText:
          "After taking 5 days police custody on Day 1, police move the accused to judicial custody. On Day 25, FSL cracks the seized phone exposing co-accused accounts.",
        keyTakeaways: [
          "Old CrPC §167 Rigidity: Police custody could ONLY be taken within the first 15 days from arrest—never on Day 25!",
        ],
        screenCaption: "Day 25 lab breakthrough demands 4 more questioning days",
        actorLeftLabel: "IO (Day 25)",
        actorRightLabel: "Remand Clock",
        speechLeft: "Used only 5 days earlier; 10 days left in quota!",
        speechRight: "CrPC §167 barred custody after Day 15!",
        actionTag: "Day 25 Lead",
        propLabel: "Custody Clock",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "BNSS §187 Lets Police Seek Unused Days Within 40/60 Days",
        storyText:
          "Magistrate authorizes 4 days of police custody on Day 25 out of the remaining 10-day quota. Total police custody STILL caps strictly at 15 days!",
        keyTakeaways: [
          "40/60 Day Window: Up to 15 days TOTAL police custody can be taken in tranches during first 40 days (60-day total cap) or first 60 days (90-day cap).",
        ],
        screenCaption: "Police take Day 25–29 tranche; total stays ≤ 15 days",
        actorLeftLabel: "IO",
        actorRightLabel: "Magistrate",
        speechLeft: "Need 4 days within Day 40 window!",
        speechRight: "Total stays ≤ 15 days—granted!",
        actionTag: "Staggered Custody",
        propLabel: "15 Days Max",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "15-Day Ceiling + 60/90-Day Default Bail Intact (BNSS §187)",
        storyText:
          "Investigation completes fairly without hoarding custody early, while statutory Default Bail after 60/90 days remains untouched.",
        keyTakeaways: [
          "Pre-1 July 2024 probes follow continuous 15-day rule under CrPC §167.",
        ],
        screenCaption: "15-day cap & 60/90-day default bail preserved",
        actorLeftLabel: "BNSS §187",
        actorRightLabel: "Safeguard",
        speechLeft: "Max 15 days police remand in parts.",
        speechRight: "Default Bail @ 60/90 days!",
        actionTag: "BNSS §187",
        propLabel: "Bail Shield",
      },
    ],
  },

  "CRPC:436A": {
    theme: "court_bail",
    scenarioTitle: "Illustration: First-Time Undertrial Serving 1/3rd of Max Term",
    castLine: "Cast: Ravi (First-Time Accused), Jailer & Court",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Trial Pending While Undertrial Finishes 4 of 12 Months",
        storyText:
          "Ravi—who has NO past criminal conviction—faces trial for an offence with a 1-year maximum jail term. While trial stalls, he remains in jail for 4 months (exactly 1/3rd!).",
        keyTakeaways: [
          "1/3rd Threshold: 4 months out of 12 months max imprisonment = 1/3rd completed.",
        ],
        screenCaption: "First-time undertrial completes 1/3rd of max sentence",
        actorLeftLabel: "Ravi (1st-Timer)",
        actorRightLabel: "Time Meter",
        speechLeft: "4 months detained while trial drags on...",
        speechRight: "4 / 12 months = 1/3rd reached!",
        actionTag: "1/3rd Reached",
        propLabel: "4/12 Months",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Jail Superintendent Moves Mandatory BNSS §479 Application",
        storyText:
          "Unlike old CrPC §436A (which forced a 6-month wait for everyone), BNSS §479(1) entitles first-time offenders at 1/3rd AND directs the Jail Superintendent to apply to Court!",
        keyTakeaways: [
          "Suo Motu Jail Duty (§479(3)): Prisoner doesn't need private counsel—Superintendent files the release plea.",
          "Exception: Excluded for Death/Life offences or if multiple pending cases disqualify under §479(2).",
        ],
        screenCaption: "Jail Superintendent submits mandatory §479 bond plea",
        actorLeftLabel: "Jail Supdt.",
        actorRightLabel: "Magistrate",
        speechLeft: "1st-timer served 1/3rd—filing §479 plea!",
        speechRight: "Clean past verified—grant personal bond!",
        actionTag: "Auto Filing",
        propLabel: "BNSS §479(3)",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Released on Personal Bond Under BNSS §479 (CrPC §436A)",
        storyText:
          "Court orders Ravi's immediate release on personal bond. Supreme Court directions even extend this 1/3rd first-timer benefit to pending pre-July 2024 trials.",
        keyTakeaways: [
          "1/2 rule remains for repeat accused; 1/3rd progressive rule helps first-timers.",
        ],
        screenCaption: "Undertrial released on personal bond under §479",
        actorLeftLabel: "Court",
        actorRightLabel: "Ravi",
        speechLeft: "Detention ≥ 1/3rd max sentence.",
        speechRight: "Released on Bond!",
        actionTag: "BNSS §479",
        propLabel: "Freedom",
      },
    ],
  },

  // ── IEA ↔ BSA ──────────────────────────────────────────────────────────────
  "IEA:61": {
    theme: "digital_evidence",
    scenarioTitle: "Illustration: Proving a Written Sale Deed With Original vs. Copy",
    castLine: "Cast: Buyer (Plaintiff), Seller & Civil/Criminal Court",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Plaintiff Relies on Terms Inside a Signed Contract",
        storyText:
          "To prove the boundary price in a dispute, Buyer comes to witness box wanting to recite from memory what the written Sale Deed said instead of showing the paper itself.",
        keyTakeaways: [
          "Best Evidence Principle (BSA §56 / IEA §61): The contents of a document MUST be proved either by Primary Evidence or (if legally excused) by Secondary Evidence!",
        ],
        screenCaption: "Witness tries reciting deed from memory instead of producing it",
        actorLeftLabel: "Witness",
        actorRightLabel: "Judge",
        speechLeft: "I remember the deed said ₹15 Lakhs...",
        speechRight: "Where is the document itself under BSA §56?",
        actionTag: "Oral Guess Barred",
        propLabel: "Written Deed",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Producing Original Deed (Primary) or Justified Copy (Secondary)",
        storyText:
          "When challenged, Buyer pulls out either the original signed Sale Deed (Primary, BSA §57) OR—if burnt in a proved fire—produces a certified Registry copy (Secondary, BSA §58/60).",
        keyTakeaways: [
          "Two Valid Paths Only: (1) Original Document (§57 BSA), OR (2) Secondary Evidence (§58) after proving statutory excuse (§60) like loss/destruction.",
          "Digital Expansion: BSA §56–63 brings electronic & digital records seamlessly alongside paper documents!",
        ],
        screenCaption: "Party produces original or certified secondary copy",
        actorLeftLabel: "Advocate",
        actorRightLabel: "Bench",
        speechLeft: "Here is the original signed Sale Deed!",
        speechRight: "Primary document satisfies BSA §56!",
        actionTag: "Rule Satisfied",
        propLabel: "Original Deed",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Document Read in Evidence Under BSA §56 (Former IEA §61)",
        storyText:
          "Because documentary contents were proved by producing the document itself rather than hearsay memory, the Court admits the deed.",
        keyTakeaways: [
          "Continuity: IEA §61 ➔ BSA §56 maintains India's foundational Best Evidence Rule.",
        ],
        screenCaption: "Signed deed admitted properly under BSA §56",
        actorLeftLabel: "Judge",
        actorRightLabel: "Exhibit",
        speechLeft: "Contents proved via document itself.",
        speechRight: "Admitted under BSA §56!",
        actionTag: "BSA §56",
        propLabel: "Marked Exhibit",
      },
    ],
  },

  "IEA:62": {
    theme: "digital_evidence",
    scenarioTitle: "Illustration: Original Smartphone Recording vs. Multi-Server File",
    castLine: "Cast: Eyewitness (Maya), Cloud Server & Bench",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Witness Shoots Video Directly on Personal Phone",
        storyText:
          "Maya films a live street threat directly onto her personal phone. Meanwhile, a news portal broadcasts a live feed written simultaneously onto two synced servers.",
        keyTakeaways: [
          "Primary Evidence Core: Producing the original electronic file/device itself directly for Court inspection.",
        ],
        screenCaption: "Witness presents actual recording phone directly to Court",
        actorLeftLabel: "Maya's Phone",
        actorRightLabel: "Court",
        speechLeft: "Here is the original phone that recorded it!",
        speechRight: "Inspecting original electronic device...",
        actionTag: "Original Device",
        propLabel: "Live Phone",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Explanations 4–7 of BSA §57 Elevate Digital Originals!",
        storyText:
          "Opposing counsel demands a §63 certificate! The Court points to Explanations 4–7 of BSA §57: original digital recordings & files stored simultaneously across devices ARE Primary Evidence!",
        keyTakeaways: [
          "Massive 2023 Upgrade: Explanations 4–7 treat video recordings & simultaneous multi-node/cloud files as Primary Evidence WITHOUT needing a §63 certificate!",
        ],
        screenCaption: "Simultaneous digital nodes & original phone need no §63 cert",
        actorLeftLabel: "Objection",
        actorRightLabel: "BSA §57",
        speechLeft: "Where is your §63 certificate?!",
        speechRight: "Original device = Primary under §57 Expl. 4–7!",
        actionTag: "Direct Primary",
        propLabel: "No Cert Needed",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Admitted Directly as Primary Evidence Under BSA §57",
        storyText:
          "Judge accepts Maya's original smartphone video directly into record under BSA §57 (contrast with copied USB printouts which require BSA §63).",
        keyTakeaways: [
          "Exam Tip: Original device = BSA §57 (Primary); Copied USB / printout = BSA §63 (Certificate required).",
        ],
        screenCaption: "Accepted per se under BSA §57",
        actorLeftLabel: "Judge",
        actorRightLabel: "Record",
        speechLeft: "Original digital source verified.",
        speechRight: "Admitted under BSA §57!",
        actionTag: "BSA §57",
        propLabel: "Primary Stamp",
      },
    ],
  },

  "IEA:65B": {
    theme: "digital_evidence",
    scenarioTitle: "Illustration: Submitting a Café CCTV Clip Copied to USB",
    castLine: "Cast: Café Owner, Defence Counsel & Judge",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Copying Security Footage Off Wall DVR Onto a USB Drive",
        storyText:
          "A robbery happens outside a café. Police cannot haul the café's permanent DVR server to Court, so the Café Owner copies the 10-minute clip onto a USB pen drive.",
        keyTakeaways: [
          "Secondary Electronic Record: Because the USB stick isn't the original DVR drive, it is a copied output requiring authentication.",
        ],
        screenCaption: "Café Owner copies DVR clip onto USB drive",
        actorLeftLabel: "Café Owner",
        actorRightLabel: "Court",
        speechLeft: "Exported the 10-min clip onto this USB!",
        speechRight: "Is this a copy from the main DVR?",
        actionTag: "Copied Clip",
        propLabel: "USB Copy",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Defence Objects — Resolved by BSA §63(4) Hash Certificate!",
        storyText:
          "Defence objects: 'Uncertified USB!' The Café Owner + Forensic Expert submit the signed Schedule Certificate listing device details, lawful control, and SHA-256 hash value.",
        keyTakeaways: [
          "2023 Upgrades in BSA §63: Explicitly adds semiconductor memory (SSDs/cloud) + requires Expert signature alongside device operator + Hash Value integrity check.",
          "Arjun Panditrao Rule: Certificate is mandatory whenever filing secondary digital copies!",
        ],
        screenCaption: "Signed §63(4) + Hash authenticates USB footage",
        actorLeftLabel: "Defence",
        actorRightLabel: "§63(4) Cert",
        speechLeft: "Objection! Anyone can edit a USB video!",
        speechRight: "SHA Hash + §63(4) Expert Cert proves intact copy!",
        actionTag: "Hash Verified",
        propLabel: "§63(4) Cert",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "CCTV USB Admitted Into Evidence Under BSA §63 (IEA §65B)",
        storyText:
          "Satisfied that the Schedule certificate proves untouched extraction and proper DVR operation, the Judge marks the USB video admissible!",
        keyTakeaways: [
          "Pre-1 July 2024 trials use IEA §65B certificates; post-1 July 2024 use BSA §63(4) Schedule format.",
        ],
        screenCaption: "Judge stamps certified USB evidence ADMISSIBLE!",
        actorLeftLabel: "Judge",
        actorRightLabel: "Exhibit P-1",
        speechLeft: "BSA §63(4) + Hash verified!",
        speechRight: "ADMITTED into evidence!",
        actionTag: "BSA §63",
        propLabel: "Admissible Stamp",
      },
    ],
  },

  "IEA:24": {
    theme: "police_procedure",
    scenarioTitle: "Illustration: Confession Extracted by Boss's Promise of Mercy",
    castLine: "Cast: Store Manager (Authority) & Clerk (Accused)",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Private Questioning With Temptation to Escape Trouble",
        storyText:
          "When ₹50,000 goes missing, the Manager locks the office door and tells the junior clerk: 'Sign this confession admitting you took it, and I promise we won't call police.'",
        keyTakeaways: [
          "Three Pillars: (1) Inducement/threat/promise/coercion; (2) From a person in authority; (3) Promising temporal advantage or escaping harm.",
        ],
        screenCaption: "Person in authority offers promise to get signed confession",
        actorLeftLabel: "Manager",
        actorRightLabel: "Clerk",
        speechLeft: "Confess in writing & we won't call the police!",
        speechRight: "Okay... if you promise no police, I'll sign...",
        actionTag: "Inducement Given",
        propLabel: "Signed Paper",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Promise Broken — Confession Offered in Court!",
        storyText:
          "The next day the Manager hands the signed confession to police anyway! Before the Judge, the clerk proves it was extracted purely to avoid prosecution.",
        keyTakeaways: [
          "Why Law Rejects It: Innocent people pressured by fear or false promises often confess falsely just to escape immediate harm.",
          "Low Bar to Exclude: Even if it 'appears' to the Court (probability, not strict proof) that inducement caused it, it fails!",
        ],
        screenCaption: "Induced statement challenged as involuntary before Judge",
        actorLeftLabel: "Defence",
        actorRightLabel: "Judge",
        speechLeft: "Signed only for the Manager's promise!",
        speechRight: "Checking BSA §22 voluntariness...",
        actionTag: "Involuntary",
        propLabel: "Tainted Note",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Ruled Irrelevant & Excluded Under BSA §22 (IEA §24)",
        storyText:
          "Judge rejects the signed paper completely as irrelevant under BSA §22 (which also explicitly covers 'coercion').",
        keyTakeaways: [
          "2023 BSA Update: Adds 'coercion' explicitly alongside inducement, threat, or promise.",
        ],
        screenCaption: "Judge excludes coerced/induced confession under BSA §22",
        actorLeftLabel: "Judge",
        actorRightLabel: "Confession",
        speechLeft: "Not voluntary—caused by promise!",
        speechRight: "EXCLUDED under BSA §22!",
        actionTag: "BSA §22",
        propLabel: "Excluded",
      },
    ],
  },
};

// ═════════════════════════════════════════════════════════════════════════════
// SMART TOPIC-DRIVEN ILLUSTRATION GENERATOR FOR REMAINING SECTIONS
// ═════════════════════════════════════════════════════════════════════════════

function inferThemeFromMapping(item: SectionMapping): IllustrationTheme {
  const hay = `${item.title} ${item.src_wording || ""} ${item.tgt_wording || ""} ${item.changes_summary || ""}`.toLowerCase();

  if (hay.includes("electronic") || hay.includes("document") || hay.includes("evidence") || hay.includes("confession") || hay.includes("witness") || hay.includes("burden") || item.src_act.includes("IEA")) {
    return "digital_evidence";
  }
  if (hay.includes("bail") || hay.includes("undertrial") || hay.includes("bond") || hay.includes("detention") || hay.includes("quash")) {
    return "court_bail";
  }
  if (hay.includes("fir") || hay.includes("arrest") || hay.includes("notice") || hay.includes("warrant") || hay.includes("remand") || hay.includes("search") || hay.includes("summons") || hay.includes("chargesheet") || item.src_act.includes("CrPC")) {
    return "police_procedure";
  }
  if (hay.includes("cheat") || hay.includes("forg") || hay.includes("fraud") || hay.includes("extort") || hay.includes("trust") || hay.includes("deceit")) {
    return "deceit_fraud";
  }
  if (hay.includes("theft") || hay.includes("robbery") || hay.includes("dacoity") || hay.includes("snatch") || hay.includes("trespass") || hay.includes("mischief")) {
    return "theft_take";
  }
  if (hay.includes("conspir") || hay.includes("unlawful assembly") || hay.includes("abet") || hay.includes("joint")) {
    return "conspiracy_secret";
  }
  if (hay.includes("dowry") || hay.includes("cruelty") || hay.includes("marriage") || hay.includes("woman") || hay.includes("modesty")) {
    return "family_dowry";
  }
  if (hay.includes("defam") || hay.includes("insult") || hay.includes("sovereignty") || hay.includes("sedition") || hay.includes("enmity") || hay.includes("relig")) {
    return "reputation_speech";
  }
  return "violent_confrontation";
}

function buildSmartExample(item: SectionMapping): SectionIllustrationStory {
  const theme = inferThemeFromMapping(item);
  const srcRef = `${item.src_act} §${item.src_sec}`;
  const tgtRef = `${item.tgt_act} §${item.tgt_sec}`;
  const t = item.title;
  const lower = t.toLowerCase();

  if (lower.includes("extortion")) {
    return buildCustom3Scene(
      "deceit_fraud",
      "Illustration: Threatening to Leak Photos Unless ₹1 Lakh Is Paid Tomorrow",
      "Cast: Blackmailer (A) & Victim (Z)",
      srcRef,
      tgtRef,
      "Blackmailer Gains Private Leverage Over Victim",
      "A warns Z: 'Pay me ₹1 Lakh by tomorrow evening or I'll send humiliating photos to your family and boss!'",
      "No Immediate Physical Force (Unlike Robbery): The fear is of future injury to reputation/property.",
      "Delivering the ₹1 Lakh Induced by Fear",
      "Terrified of social ruin, Z withdraws ₹1 Lakh cash and hands it over to A the next evening.",
      "Delivery Triggered: Putting Z in fear of injury + dishonestly inducing Z to deliver property completes Extortion.",
      "Guilty of Extortion Under BNS §308 (IPC §383/384)",
      "Up to 3–7 years jail depending on threat severity under BNS §308."
    );
  }
  if (lower.includes("robbery") || lower.includes("dacoity")) {
    return buildCustom3Scene(
      "theft_take",
      `Illustration: Snatching a Bag at Knifepoint (${t})`,
      "Cast: Assailant(s) & Pedestrian",
      srcRef,
      tgtRef,
      "Confrontation on a Lonely Evening Street",
      "As a commuter walks home carrying a laptop bag, an armed assailant (or 5+ persons in Dacoity!) blocks the path raising a knife.",
      "Theft vs Robbery/Dacoity: Theft becomes Robbery (BNS §309) when instant death/hurt/wrongful restraint is used; 5+ robbers = Dacoity (§310).",
      "Instant Fear of Hurt Forces Victim to Surrender Bag",
      "To escape getting stabbed right then, the commuter drops the laptop bag and the attacker flees with it.",
      "Notice the 'Instant Fear' factor: Unlike Extortion (future threat), Robbery puts the victim in fear of INSTANT hurt.",
      `Convicted Under ${tgtRef} (Former ${srcRef})`,
      item.punishment_comparison || `Rigorous imprisonment up to 10 years (or Life for Dacoity) under ${tgtRef}.`
    );
  }
  if (lower.includes("defamation")) {
    return buildCustom3Scene(
      "reputation_speech",
      "Illustration: Viral False Corruption Post Harming Doctor's Reputation",
      "Cast: Blogger (A) & Reputed Surgeon (Z)",
      srcRef,
      tgtRef,
      "Angry Client Publishes Fabricated Accusation Online",
      "After an ordinary billing dispute, A posts on social media: 'Dr. Z takes illegal organ-trade bribes!' knowing it is completely false.",
      "Requirement: Imputation must be published to a THIRD person intending or knowing it will harm Z's reputation.",
      "Hospital Suspends Dr. Z Over Viral Defamatory Claim",
      "Thousands share the false post, causing Dr. Z severe loss of professional standing in society without any truthful justification.",
      "Contrast: Truth published for public good or fair opinion on public conduct stays protected under Exceptions 1–10.",
      "Defamation Penalty + Community Service (BNS §356)",
      "New 2023 Update: BNS §356 retains up to 2 years / fine AND introduces Community Service!"
    );
  }
  if (lower.includes("intimidation")) {
    return buildCustom3Scene(
      "violent_confrontation",
      "Illustration: Threatening to Burn Witness's Shop Unless Complaint Is Dropped",
      "Cast: Accused (A) & Eyewitness (Z)",
      srcRef,
      tgtRef,
      "Direct Threat of Harm to Force Illegal Compliance",
      "A walks into Z's shop and warns: 'Withdraw your police complaint by Friday, or I will burn your shop down with your stock inside!'",
      "Intent to Cause Alarm: Threat must cover injury to person, reputation, or property to intimidate or compel Z.",
      "Shopkeeper Alarmed & Pressured Into Silence",
      "Z lives in fear for his shop's safety. Even if A never strikes a match later, issuing the serious threat completes criminal intimidation!",
      "Aggravation: Threatening death or grievous hurt or burning property raises maximum penalty to 7 years.",
      "Guilty Under BNS §351 (Former IPC §503/506)",
      "2 years (simple intimidation) up to 7 years (threat of death/grievous hurt/fire) under BNS §351."
    );
  }
  if (lower.includes("trespass")) {
    return buildCustom3Scene(
      "theft_take",
      "Illustration: Climbing Locked Fence at Night to Annoy or Intimidate Owner",
      "Cast: Trespasser (A) & Homeowner (Z)",
      srcRef,
      tgtRef,
      "Entering Property Lawfully Possessed by Another",
      "A climbs over Z's locked courtyard fence after midnight without permission, intending to intimidate Z over a boundary dispute.",
      "Criminal vs Civil Trespass: Simple accidental stepping is civil tort; entering WITH intent to commit an offence or intimidate/annoy is Criminal Trespass!",
      "Unlawful Entry or Staying After Ordered Out",
      "Even if A entered politely at first, refusing to leave after Z asks him to vacate with intent to annoy/intimidate triggers §329.",
      "House-Trespass (§329(2)): Entering a human dwelling escalates punishment from 3 months to 1 year.",
      "Guilty Under BNS §329 (IPC §441/447/448)",
      "Civil entry with criminal intent triggers BNS §329 criminal trespass penalties."
    );
  }
  if (lower.includes("forgery") || lower.includes("forged")) {
    return buildCustom3Scene(
      "deceit_fraud",
      "Illustration: Signing Someone Else's Signature on a Bank Cheque",
      "Cast: Clerk (A) & Account Holder (Z)",
      srcRef,
      tgtRef,
      "Making a False Electronic or Paper Document",
      "A takes a blank cheque leaf belonging to Z and carefully imitates Z's signature to make it look like Z authorized a ₹2 Lakh transfer.",
      "Core Rule: Creating a false document intending to cause damage/injury or defraud constitutes Forgery (BNS §336).",
      "Submitting the Forged Cheque at Bank Counter",
      "Making the false cheque completes §336 Forgery; presenting it at the bank teller knowing it is fake ALSO triggers Using Forged Document (§340)!",
      "Digital Scope: Explicitly covers forging electronic signatures, digital PDFs, and Aadhaar/ID records.",
      `Punished Under ${tgtRef} (Former ${srcRef})`,
      "Up to 2 years for basic forgery, rising to 7 years when forged for cheating (§336(3) BNS / IPC §468)."
    );
  }
  if (lower.includes("anticipatory bail")) {
    return buildCustom3Scene(
      "court_bail",
      "Illustration: Trader Facing Rival's False Non-Bailable FIR Seeks Pre-Arrest Shield",
      "Cast: Applicant (Business Owner) & High Court / Sessions Bench",
      srcRef,
      tgtRef,
      "Reasonable Apprehension of Imminent Arrest",
      "After a commercial payment dispute, a rival files a non-bailable FIR accusing a local trader of cheating. Police arrive asking for him while he is away.",
      "Requirement: Must show genuine reason to believe he may be arrested for a non-bailable offence.",
      "Approaching Sessions Court / High Court BEFORE Arrest",
      "His advocate petitions under BNSS §482 showing the dispute is documented civil invoices and offering full cooperation without custodial interrogation.",
      "2023 Clarification: BNSS §482 streamlines the provision (removing the older state proviso clutter while keeping judicial factors clear).",
      "Court Grants Pre-Arrest Direction Under BNSS §482",
      "If arrested, police must release him immediately upon furnishing bail bonds subject to joining investigation."
    );
  }
  if (lower.includes("quash") || lower.includes("inherent")) {
    return buildCustom3Scene(
      "court_bail",
      "Illustration: Using High Court Inherent Powers to Stop Purely Civil FIR",
      "Cast: Petitioner & High Court Bench",
      srcRef,
      tgtRef,
      "Criminal FIR Filed Purely to Pressure Civil Settlement",
      "A tenant fails to pay 2 months' rent on a written lease. To bully him quickly, the landlord files a fabricated criminal FIR claiming theft.",
      "Abuse of Process: Even if every word in the FIR is taken as true, it discloses only a civil breach—no crime!",
      "Invoking High Court Inherent Powers Under BNSS §528",
      "High Court exercises inherent power under BNSS §528 (former CrPC §482) to prevent abuse of court process and secure the ends of justice.",
      "Notice: Only the HIGH COURT holds §528 inherent quashing powers (Magistrates/Sessions Courts do not).",
      "FIR Quashed Under BNSS §528 (Former CrPC §482)",
      "Proceedings halted cleanly without forcing an innocent party through years of criminal trial."
    );
  }

  return buildCustom3Scene(
    theme,
    `Situational Example: Understanding "${t}"`,
    `Cast: Actor / Authority & Affected Citizen (${srcRef} ➔ ${tgtRef})`,
    srcRef,
    tgtRef,
    `Real-Life Fact Pattern Involving ${t}`,
    `Consider a practical legal dispute where someone faces "${t}"—requiring courts or police to test the exact conditions of ${tgtRef} (formerly ${srcRef}).`,
    item.src_wording
      ? `Former Standard (${srcRef}): ${item.src_wording.slice(0, 150)}${item.src_wording.length > 150 ? "..." : ""}`
      : `Look for the core legal elements that distinguish ${tgtRef} from civil wrongs.`,
    `What Happens When ${tgtRef} Is Invoked`,
    item.changes_summary || `The facts satisfy the essential statutory conditions laid out in ${tgtRef}, determining whether liability or safeguard applies.`,
    item.tgt_wording
      ? `2023 Rule (${tgtRef}): ${item.tgt_wording.slice(0, 150)}${item.tgt_wording.length > 150 ? "..." : ""}`
      : `Evaluate act, intention, and procedural compliance under ${tgtRef}.`,
    `Legal Outcome Under ${tgtRef} (Former ${srcRef})`,
    item.punishment_comparison || item.transitional_note || `Applies to events on/after 1 July 2024; earlier events remain under ${srcRef}.`
  );
}

function buildCustom3Scene(
  theme: IllustrationTheme,
  scenarioTitle: string,
  castLine: string,
  srcRef: string,
  tgtRef: string,
  s1Head: string,
  s1Story: string,
  s1Takeaway: string,
  s2Head: string,
  s2Story: string,
  s2Takeaway: string,
  s3Head: string,
  s3Takeaway: string
): SectionIllustrationStory {
  const shortTitle = scenarioTitle.replace(/^.*?:\s*/, "").slice(0, 34);
  return {
    theme,
    scenarioTitle,
    castLine,
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: s1Head,
        storyText: s1Story,
        keyTakeaways: [s1Takeaway, `Compare Citation: ${srcRef} ➔ ${tgtRef}.`],
        screenCaption: s1Story,
        actorLeftLabel: theme === "police_procedure" ? "Officer" : "Party A",
        actorRightLabel: theme === "court_bail" ? "Court / Citizen" : "Party Z",
        speechLeft: s1Head,
        speechRight: "How does the law view this?",
        actionTag: "Scene 1 • Setup",
        propLabel: shortTitle,
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: s2Head,
        storyText: s2Story,
        keyTakeaways: [s2Takeaway],
        screenCaption: s2Story,
        actorLeftLabel: theme === "police_procedure" ? "Action Step" : "Critical Conduct",
        actorRightLabel: "Legal Test",
        speechLeft: s2Head,
        speechRight: `Testing ${tgtRef} conditions!`,
        actionTag: "Scene 2 • Action",
        propLabel: tgtRef,
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: s3Head,
        storyText: s3Takeaway,
        keyTakeaways: [s3Takeaway, `Pre-1 July 2024 matters remain governed by ${srcRef}.`],
        screenCaption: `${s3Head} — ${s3Takeaway}`,
        actorLeftLabel: "Court Bench",
        actorRightLabel: "Result",
        speechLeft: s3Head,
        speechRight: `Applied ${tgtRef}!`,
        actionTag: tgtRef,
        propLabel: "Court Order",
      },
    ],
  };
}

export function getIllustrationForMapping(item: SectionMapping): SectionIllustrationStory {
  const srcActNorm = item.src_act.toUpperCase();
  const baseSrcPrefix = srcActNorm.includes("CRPC")
    ? "CRPC"
    : srcActNorm.includes("IEA")
    ? "IEA"
    : "IPC";

  const primarySec = item.src_sec.split("/")[0]?.trim().toUpperCase() || "";
  const lookupKey = `${baseSrcPrefix}:${primarySec}`;

  if (CURATED_ILLUSTRATIONS[lookupKey]) {
    return CURATED_ILLUSTRATIONS[lookupKey]!;
  }

  return buildSmartExample(item);
}
