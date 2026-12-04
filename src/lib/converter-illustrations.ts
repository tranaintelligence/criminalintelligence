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
// Key format: normalized old or new section code, e.g. "IPC:302", "IPC:504", "CRPC:41A", "IEA:65B"
// ═════════════════════════════════════════════════════════════════════════════

const CURATED_ILLUSTRATIONS: Record<string, SectionIllustrationStory> = {
  // ── IPC ↔ BNS ──────────────────────────────────────────────────────────────
  "IPC:302": {
    theme: "violent_confrontation",
    scenarioTitle: "Illustration: Intentional Fatal Shot vs. Mob Lynching",
    castLine: "Cast: Arjun (Accused) & Vikram (Victim)",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Premeditated Confrontation After a Land Dispute",
        storyText:
          "After months of bitter rivalry, Arjun loads a revolver and waits outside Vikram's farmhouse intending to end his life.",
        keyTakeaways: [
          "Example: Arjun deliberately aims a loaded firearm at Vikram's chest from close range.",
          "Mental State: Clear intention to cause death (mens rea) distinguishes murder from accidental injury.",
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
        headline: "Firing With Knowledge That Death Must Result",
        storyText:
          "Arjun pulls the trigger directly at Vikram's chest. Vikram collapses and dies on the spot as a direct consequence of the shot.",
        keyTakeaways: [
          "Actus Reus: Voluntary act causing death without any sudden provocation or private defence.",
          "2023 Addition (§103(2) BNS): If 5 or more persons kill someone together on grounds of caste, race, sex, or language, every member is liable for mob lynching.",
        ],
        screenCaption: "Fatal blow struck intentionally without excuse",
        actorLeftLabel: "Arjun",
        actorRightLabel: "Vikram",
        speechLeft: "Act done with intent to kill!",
        speechRight: "Fatal injury sustained",
        actionTag: "Causation Proven",
        propLabel: "Fatal Impact",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Conviction Under Section 103 BNS (Former IPC §302)",
        storyText:
          "Because Arjun intended death and no legal exception applies, he faces Death or Imprisonment for Life plus fine.",
        keyTakeaways: [
          "Applicable Law: BNS §103(1) for individual murder; §103(2) for mob lynching (post-1 July 2024).",
          "Pre-1 July 2024 crimes continue to be tried strictly under IPC §302.",
        ],
        screenCaption: "Sessions Court pronounces life/death penalty",
        actorLeftLabel: "Court",
        actorRightLabel: "Verdict",
        speechLeft: "Mens rea + causation proved.",
        speechRight: "Liable under §103 BNS!",
        actionTag: "Death / Life + Fine",
        propLabel: "Session Verdict",
      },
    ],
  },

  "IPC:378": {
    theme: "theft_take",
    scenarioTitle: "Illustration: Taking Z's Ring & The < ₹5,000 Rule",
    castLine: "Cast: Kabir (Taker) & Meera (Owner)",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Unattended Item on Meera's Desk",
        storyText:
          "Meera leaves her gold watch (worth ₹25,000) or silver ring (worth ₹3,500) on her office table while stepping out for tea. Kabir spots it alone.",
        keyTakeaways: [
          "Possession Test: Even though Meera stepped out, the watch remains in her lawful possession.",
          "Zero Consent: Meera never gave Kabir permission to touch or take the item.",
        ],
        screenCaption: "Meera steps away; item stays on table",
        actorLeftLabel: "Kabir",
        actorRightLabel: "Meera's Desk",
        speechLeft: "Nobody is watching that table...",
        speechRight: "Property in lawful possession",
        actionTag: "No Consent",
        propLabel: "Ring / Watch",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Dishonest Moving Is Enough — Even One Inch!",
        storyText:
          "Kabir slips the item into his pocket intending to keep it dishonestly and walks toward the exit. Theft completes the moment he moves it.",
        keyTakeaways: [
          "Core Rule: Even if Kabir is caught at the gate before leaving the building, 'moving' the property dishonestly already completed theft.",
          "Contrast with BNS §316 (Breach of Trust): If Meera had entrusted the watch to Kabir for repair and he kept it, that would be §316, not theft.",
        ],
        screenCaption: "Kabir moves & pockets property dishonestly",
        actorLeftLabel: "Kabir",
        actorRightLabel: "Meera",
        speechLeft: "In my pocket now, nobody knows!",
        speechRight: "Hey! My item is missing!",
        actionTag: "Dishonest Moving",
        propLabel: "Stolen Item",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Standard Jail vs. Community Service (< ₹5,000)",
        storyText:
          "For a ₹25,000 watch, Kabir faces up to 3 years' jail under BNS §303(2). If the stolen ring is under ₹5,000, Kabir is a first-timer, and returns it, community service applies!",
        keyTakeaways: [
          "Standard Theft: Up to 3 years imprisonment, or fine, or both (BNS §303(2)).",
          "New BNS Proviso: First-time offender stealing < ₹5,000 who returns/restores value gets community service or up to 1 year.",
        ],
        screenCaption: "Value & first-time restitution decides penalty",
        actorLeftLabel: "Magistrate",
        actorRightLabel: "Kabir",
        speechLeft: "Value < ₹5k & returned?",
        speechRight: "Community service order!",
        actionTag: "BNS §303(2)",
        propLabel: "Restitution",
      },
    ],
  },

  "IPC:420": {
    theme: "deceit_fraud",
    scenarioTitle: "Illustration: Selling Fake Brass Coins as Pure Gold",
    castLine: "Cast: Fake Trader (Rohan) & Buyer (Neha)",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Deceptive Representation From the Very Start",
        storyText:
          "Rohan polishes cheap brass biscuits to look like hallmarked 24K gold bars and tells Neha he needs urgent cash at half market price.",
        keyTakeaways: [
          "Fraudulent Inducement: Dishonest intention exists right at the moment the promise is made (distinguishing cheating from an ordinary civil breach of contract).",
          "Fake Assurance: Rohan shows forged purity stamps to win Neha's trust.",
        ],
        screenCaption: "Rohan displays counterfeit bars as pure gold",
        actorLeftLabel: "Rohan",
        actorRightLabel: "Neha",
        speechLeft: "Certified 24K gold—urgent discount!",
        speechRight: "Looks genuine! Let me check cash.",
        actionTag: "Deceitful Pitch",
        propLabel: "Fake Gold",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Victim Parts With ₹80,000 Because of the Lie",
        storyText:
          "Believing Rohan's lie, Neha transfers ₹80,000 cash into his hand. Later, a jeweller tests the bar and reveals it is worthless brass.",
        keyTakeaways: [
          "Delivery of Property: Unlike simple cheating (§318(2)), aggravated cheating (§318(4) BNS / former §420 IPC) requires the victim to actually deliver money, property, or valuable security.",
          "Causal Link: Neha paid only because she believed the false claim.",
        ],
        screenCaption: "Neha hands over money deceived by false claim",
        actorLeftLabel: "Rohan",
        actorRightLabel: "Neha",
        speechLeft: "Cash received—disappearing now!",
        speechRight: "Wait—the jeweller says this is brass!",
        actionTag: "Property Delivered",
        propLabel: "₹80,000 Cash",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Punishable Up to 7 Years Under BNS §318(4)",
        storyText:
          "Because Rohan dishonestly deceived Neha and induced her to deliver money, he is charged under BNS §318(4) (IPC §420 equivalent).",
        keyTakeaways: [
          "Elements Complete: Deception + Dishonest Inducement + Delivery of ₹80,000.",
          "Penalty: Up to 7 years imprisonment and fine (First Class Magistrate, Non-Bailable).",
        ],
        screenCaption: "Fraudulent inducement triggers §318(4) BNS",
        actorLeftLabel: "Prosecutor",
        actorRightLabel: "Court",
        speechLeft: "Dishonest intent proved from Day 1.",
        speechRight: "Up to 7 yrs under §318(4)!",
        actionTag: "BNS §318(4)",
        propLabel: "Conviction",
      },
    ],
  },

  "IPC:504": {
    theme: "violent_confrontation",
    scenarioTitle: "Illustration: Hurling Public Insults to Spark a Street Fight",
    castLine: "Cast: Suresh (Provoker) & Dev (Target)",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Heated Parking Argument in a Crowded Market",
        storyText:
          "After a minor scooter brush in a busy bazaar, a crowd gathers. Suresh decides he wants Dev to throw the first punch so Dev looks like the aggressor.",
        keyTakeaways: [
          "Public Setting: Surrounded by shoppers, any violent retaliation will immediately shatter public tranquillity.",
          "Specific Intent: Suresh's objective is to goad Dev into physical retaliation.",
        ],
        screenCaption: "Crowd gathers around minor market dispute",
        actorLeftLabel: "Suresh",
        actorRightLabel: "Dev",
        speechLeft: "Wait till I make him lose his cool...",
        speechRight: "Relax, nobody was hurt—let's move on.",
        actionTag: "Public Crowd",
        propLabel: "Bazaar Street",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Deliberate Humiliating Slurs Shaken in Dev's Face",
        storyText:
          "Suresh steps close and screams filthy personal abuses about Dev's family loudly in front of the bazaar, knowing this will likely provoke Dev to hit him.",
        keyTakeaways: [
          "Mere Rude Words Aren't Enough: The insult must be intentional AND likely to provoke the target to break public peace or commit another offence.",
          "Even if Dev stays calm and restrains himself, the offence is complete because Suresh knew provocation was likely!",
        ],
        screenCaption: "Deliberate abuse aimed to provoke breach of peace",
        actorLeftLabel: "Suresh",
        actorRightLabel: "Dev",
        speechLeft: "[Loud personal abuses in public!]",
        speechRight: "Stop! You're trying to start a riot!",
        actionTag: "Intent to Provoke",
        propLabel: "Public Peace Risk",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Guilty Under Section 352 BNS (Former IPC §504)",
        storyText:
          "Dev calls traffic police instead of fighting. Police book Suresh under BNS §352 for intentional insult with intent to provoke breach of peace.",
        keyTakeaways: [
          "Verbal Provocation Check: Completed the moment intentional insult risks disturbing public peace.",
          "Penalty: Up to 2 years imprisonment, or fine, or both under BNS §352 (IPC §504).",
        ],
        screenCaption: "Breach of peace prevented; §352 BNS invoked",
        actorLeftLabel: "Magistrate",
        actorRightLabel: "Suresh",
        speechLeft: "Likely to break public peace!",
        speechRight: "Booked under §352 BNS!",
        actionTag: "Up to 2 Yrs / Fine",
        propLabel: "Public Order",
      },
    ],
  },

  "IPC:120B": {
    theme: "conspiracy_secret",
    scenarioTitle: "Illustration: Secret Vault-Heist Plan Before Any Break-In",
    castLine: "Cast: Karan & Kabir (Co-Conspirators)",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Two Friends Plotting a Midnight Bank Robbery",
        storyText:
          "Inside a locked basement room, Karan and Kabir spread out the bank's blueprint and agree: Karan will cut the alarm wires while Kabir cracks the safe Friday night.",
        keyTakeaways: [
          "Two-Person Rule: At least two persons must share a meeting of minds to do an illegal act (or legal act by illegal means).",
          "Secret Agreement: Mere thinking inside one's head isn't conspiracy—communication & agreement are vital.",
        ],
        screenCaption: "Two minds agree secretly over heist blueprint",
        actorLeftLabel: "Karan",
        actorRightLabel: "Kabir",
        speechLeft: "I'll cut the wires at 2 AM Friday.",
        speechRight: "Agreed—then I open the vault.",
        actionTag: "Meeting of Minds",
        propLabel: "Secret Blueprint",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Tip-Off Leads Police to Intercept Before Friday!",
        storyText:
          "Police raid the basement on Thursday and recover encrypted chats and blueprints. Neither man has entered the bank yet, but they argue: 'We didn't steal a rupee yet!'",
        keyTakeaways: [
          "No Overt Act Needed for Serious Offences: Because the agreed crime (robbery) carries ≥ 2 years jail, the agreement ALONE completes criminal conspiracy!",
          "Note: For non-cognizable/minor illegality (<2 yrs), an overt act besides the agreement is required.",
        ],
        screenCaption: "Conspiracy is complete at the agreement itself",
        actorLeftLabel: "Accused",
        actorRightLabel: "Police",
        speechLeft: "We didn't even go near the bank yet!",
        speechRight: "Your blueprint agreement proves conspiracy!",
        actionTag: "Agreement = Offence",
        propLabel: "Chat Proof",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Punished Like Abettors Under Section 61 BNS",
        storyText:
          "Under BNS §61 (former IPC §120B), both Karan and Kabir face the exact same punishment bracket as abetting the planned robbery.",
        keyTakeaways: [
          "Vicarious Conspiracy Rule: Every conspirator is responsible for acts done by any co-conspirator in furtherance of the common agreement.",
          "Pre-1 July 2024 agreements fall under IPC §120B; post-cutoff under BNS §61.",
        ],
        screenCaption: "Joint conspiracy liability under §61 BNS",
        actorLeftLabel: "Court",
        actorRightLabel: "Verdict",
        speechLeft: "Target offence ≥ 2 yrs.",
        speechRight: "Liable under §61 BNS!",
        actionTag: "Abetment Parity",
        propLabel: "§61 BNS Order",
      },
    ],
  },

  "IPC:124A": {
    theme: "reputation_speech",
    scenarioTitle: "Illustration: Policy Criticism vs. Armed Secession Call",
    castLine: "Cast: Citizen Reporter vs. Insurgent Call",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Two Very Different Public Speeches",
        storyText:
          "Speaker A sharply criticizes fuel taxes and demands the ruling party resign peacefully in elections. Meanwhile, Speaker B circulates armed rebellion guides calling to break away a state.",
        keyTakeaways: [
          "Free Speech Safeguard: Harsh criticism of government policy without inciting violence or secession is NEVER an offence.",
          "Key Shift: BNS §152 deleted colonial 'sedition' (bringing 'hatred/contempt against Government').",
        ],
        screenCaption: "Lawful criticism contrasted with secessionist call",
        actorLeftLabel: "Speaker A (Legal)",
        actorRightLabel: "Speaker B (Armed)",
        speechLeft: "Scrap this tax policy! Vote peacefully!",
        speechRight: "Take up arms & break away from India!",
        actionTag: "Protected vs. Subversive",
        propLabel: "Speech Line",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Testing Intent Against Sovereignty & Integrity",
        storyText:
          "Prosecutors examine Speaker B's encrypted pamphlets & videos calling for violent insurrection and territorial separation—actions directly threatening India's sovereignty and unity.",
        keyTakeaways: [
          "Mens Rea Required: Act must be done 'purposely or knowingly' to excite secession, armed rebellion, or subversive activities.",
          "Explanation Safeguard: Lawful comments expressing disapprobation of Government measures to alter them lawfully remain fully protected.",
        ],
        screenCaption: "Armed rebellion & secession triggers §152 BNS",
        actorLeftLabel: "Explanation Shield",
        actorRightLabel: "Armed Incitement",
        speechLeft: "Fair dissent stays protected!",
        speechRight: "Armed secession violates §152!",
        actionTag: "Sovereignty Test",
        propLabel: "Constitutional Line",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Section 152 BNS Replaces Colonial IPC §124A",
        storyText:
          "Speaker A walks free under free speech protections. Speaker B faces prosecution under BNS §152 (Life or up to 7 years + fine).",
        keyTakeaways: [
          "No Retroactive Use: BNS §152 cannot be applied to pre-1 July 2024 acts (older §124A IPC prosecutions remain stayed by SC).",
        ],
        screenCaption: "Peaceful critic cleared; insurgent charged §152",
        actorLeftLabel: "Citizen A",
        actorRightLabel: "Insurgent B",
        speechLeft: "Lawful criticism: Acquitted!",
        speechRight: "Charged under §152 BNS!",
        actionTag: "BNS §152",
        propLabel: "Unity Protected",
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
          "Dowry Nexus: Cruelty must be connected directly with an unlawful dowry demand.",
        ],
        screenCaption: "Year 2 of marriage: repeated dowry coercion",
        actorLeftLabel: "In-Laws",
        actorRightLabel: "Ananya",
        speechLeft: "Bring ₹5 Lakhs from your father or else!",
        speechRight: "Please stop hurting me...",
        actionTag: "Within 7 Years",
        propLabel: "Dowry Demand",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Cruelty 'Soon Before Death' & Unnatural Demise",
        storyText:
          "Days after a fresh threat over dowry calls recorded by her sister, Ananya suffers fatal burn injuries at her matrimonial home under suspicious circumstances.",
        keyTakeaways: [
          "'Soon Before Death': Courts check whether there is a live, proximate link between the dowry harassment and the death (not necessarily the exact same hour).",
          "Mandatory Presumption (BSA §118 / IEA §113B): Once cruelty over dowry soon before death is proved, the Court SHALL presume they caused dowry death.",
        ],
        screenCaption: "Proximate cruelty triggers statutory presumption",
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
          "The burden shifts to the accused to rebut the presumption. Without credible rebuttal, minimum 7 years extending up to Life Imprisonment applies.",
        keyTakeaways: [
          "Exact Continuity: Elements remain identical between IPC §304B and BNS §80.",
          "Trial: Court of Session; Cognizable & Non-Bailable.",
        ],
        screenCaption: "Minimum 7 years to Life under §80 BNS",
        actorLeftLabel: "Session Court",
        actorRightLabel: "Accused",
        speechLeft: "All 4 ingredients proved.",
        speechRight: "Min. 7 yrs to Life (§80 BNS)",
        actionTag: "BNS §80",
        propLabel: "Sessions Verdict",
      },
    ],
  },

  // ── CrPC ↔ BNSS ────────────────────────────────────────────────────────────
  "CRPC:41A": {
    theme: "police_procedure",
    scenarioTitle: "Illustration: Arrest Safeguard for Offences Up to 7 Years",
    castLine: "Cast: Officer Rao & Citizen Aman",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Complaint Filed Carrying ≤ 7 Years Maximum Jail",
        storyText:
          "An FIR for cheating under 7 years is filed against Aman, a local shopkeeper with fixed address and zero flight risk. Officer Rao reaches his shop.",
        keyTakeaways: [
          "Golden Rule (Arnesh Kumar + BNSS §35): Arrest is NOT automatic just because an offence is cognizable!",
          "When maximum punishment is ≤ 7 years, police must test whether immediate arrest is truly necessary.",
        ],
        screenCaption: "Officer reaches cooperative citizen at shop",
        actorLeftLabel: "Officer Rao",
        actorRightLabel: "Aman",
        speechLeft: "An FIR is registered—punishment ≤ 7 yrs.",
        speechRight: "I won't flee, sir—I'll cooperate fully!",
        actionTag: "Offence ≤ 7 Yrs",
        propLabel: "Police Case",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Serving a Written BNSS §35(3) Notice Instead of Handcuffs",
        storyText:
          "Rather than arresting Aman on the spot, Officer Rao hands him a written Notice of Appearance requiring him to join questioning at 10 AM tomorrow. Aman signs & attends.",
        keyTakeaways: [
          "Immunity Rule: As long as Aman complies with the Notice terms, police SHALL NOT arrest him unless reasons are recorded in writing.",
          "New BNSS §35(7) Safeguard: For infirm persons or citizens aged 60+ facing < 3 yr offences, DSP rank prior permission is mandatory before arrest!",
        ],
        screenCaption: "Officer serves BNSS §35 Notice; no instant arrest",
        actorLeftLabel: "Officer Rao",
        actorRightLabel: "Aman",
        speechLeft: "Take this BNSS §35 Notice—appear at 10 AM.",
        speechRight: "Signed! I will appear tomorrow morning.",
        actionTag: "Notice Served",
        propLabel: "§35 Notice",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Cooperation Protects Liberty Under BNSS §35",
        storyText:
          "Aman cooperates with investigation without illegal detention. Any magistrate reviewing an unlawful arrest must check §35 compliance before granting remand.",
        keyTakeaways: [
          "Former CrPC §41A is now consolidated inside BNSS §35(3)–(7).",
          "Pre-1 July 2024 arrests continue under CrPC §41A scrutiny.",
        ],
        screenCaption: "Liberty protected via BNSS §35 notice",
        actorLeftLabel: "Magistrate",
        actorRightLabel: "Citizen",
        speechLeft: "Compliance verified!",
        speechRight: "Protected from arbitrary arrest",
        actionTag: "BNSS §35",
        propLabel: "Liberty Safe",
      },
    ],
  },

  "CRPC:154": {
    theme: "police_procedure",
    scenarioTitle: "Illustration: Robbery on a Moving Train & Zero FIR",
    castLine: "Cast: Priya (Victim) & Station House Officer",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Crime Committed Outside the Local Police Boundary",
        storyText:
          "Priya's bag & laptop are snatched while her night train crosses rural District A. She gets off 100 km ahead in City B at 3 AM and rushes to City B Police Station.",
        keyTakeaways: [
          "Old Bottleneck: Previously, informants were often turned away with 'Go back to District A police station!'—delaying evidence & CCTV preservation.",
          "BNSS §173 Fix: Expressly codifies Zero FIR right inside the statute!",
        ],
        screenCaption: "Priya reports highway/train crime in another city",
        actorLeftLabel: "Priya",
        actorRightLabel: "City B SHO",
        speechLeft: "My bag was snatched 100 km back on the train!",
        speechRight: "That spot lies in District A's border...",
        actionTag: "Cross-Border Crime",
        propLabel: "Jurisdiction Map",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Compulsory Zero FIR Registration (+ Electronic FIR!)",
        storyText:
          "Under BNSS §173(1), the SHO MUST record Priya's Zero FIR immediately irrespective of where the crime occurred, give her a free copy, and forward it to District A.",
        keyTakeaways: [
          "E-FIR Innovation: Priya can even submit the complaint electronically, and sign it within 3 days to convert it into an official FIR.",
          "Preliminary Enquiry Option: For offences carrying 3–7 years jail, DSP-approved 14-day preliminary enquiry is newly permitted before registering.",
        ],
        screenCaption: "Police record Zero FIR at once & forward copy",
        actorLeftLabel: "City B SHO",
        actorRightLabel: "Priya",
        speechLeft: "Zero FIR registered! Transferring to District A.",
        speechRight: "Thank you—got my free FIR copy!",
        actionTag: "Zero FIR Logged",
        propLabel: "e-FIR / Copy",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Timely Justice Without Territorial Excuses (BNSS §173)",
        storyText:
          "Crucial CCTV footage isn't lost to border delays. A police officer who illegally refuses to register an FIR in serious cognizable crimes risks prosecution under BNS §199.",
        keyTakeaways: [
          "CrPC §154 ➔ BNSS §173: Statutory Zero FIR + 3-day signed e-FIR + free informant copy.",
        ],
        screenCaption: "District A investigates immediately on transfer",
        actorLeftLabel: "City B Desk",
        actorRightLabel: "District A PS",
        speechLeft: "Case logged as Zero FIR.",
        speechRight: "Investigation starts right away!",
        actionTag: "BNSS §173",
        propLabel: "Case File",
      },
    ],
  },

  "CRPC:436A": {
    theme: "court_bail",
    scenarioTitle: "Illustration: First-Time Undertrial Detained for 4 Months",
    castLine: "Cast: Ravi (First-Time Accused), Jailer & Court",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Trial Pending While Undertrial Stays Behind Bars",
        storyText:
          "Ravi, who has NEVER been convicted of any crime before, is charged with an offence carrying a 1-year maximum jail term. Trial drags on for 4 full months while he stays in jail.",
        keyTakeaways: [
          "The Crisis: Indigent undertrials often sit in prison waiting for trial nearly as long as the maximum sentence itself!",
          "Important Metric: Maximum punishment = 12 months. Notice Ravi has served 4 months = exactly ONE-THIRD (1/3rd)!",
        ],
        screenCaption: "First-time undertrial completes 4 of 12 max months",
        actorLeftLabel: "Ravi (1st Offender)",
        actorRightLabel: "Sentence Bar",
        speechLeft: "4 months inside waiting for trial...",
        speechRight: "1/3rd of 12 months completed!",
        actionTag: "4/12 Months = 1/3",
        propLabel: "Time Meter",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "BNSS §479 Proviso Cuts Threshold From 1/2 to 1/3!",
        storyText:
          "Under old CrPC §436A, Ravi had to wait 6 months (one-half). Under the progressive BNSS §479(1) first-time offender proviso, the Jail Superintendent MUST apply to Court at 4 months!",
        keyTakeaways: [
          "Duty on Jail Superintendent: Prisoner doesn't even need an expensive lawyer—BNSS §479(3) requires the Jail Superintendent to move the bail application automatically.",
          "Exception: Does not apply to offences punishable with Death or Life Imprisonment.",
        ],
        screenCaption: "Jail Superintendent submits §479 release application",
        actorLeftLabel: "Jail Supdt.",
        actorRightLabel: "Magistrate",
        speechLeft: "Ravi finished 1/3rd as 1st-timer—filing §479 plea!",
        speechRight: "Verify no prior convictions—grant bond!",
        actionTag: "Mandatory Filing",
        propLabel: "BNSS §479(3)",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Mandatory Release on Personal Bond (BNSS §479)",
        storyText:
          "The Court orders Ravi's release on his personal bond! Furthermore, Supreme Court directions extend BNSS §479's beneficial 1/3rd threshold even to pending older trials.",
        keyTakeaways: [
          "Repeat Accused vs First-Timer: General rule remains 1/2 max term; first-time offender rule is 1/3 max term.",
        ],
        screenCaption: "Bail bond signed—undertrial walks free!",
        actorLeftLabel: "Court Order",
        actorRightLabel: "Ravi Released",
        speechLeft: "Detention ≥ 1/3rd max sentence!",
        speechRight: "Released on Personal Bond!",
        actionTag: "BNSS §479",
        propLabel: "Bail Order",
      },
    ],
  },

  "CRPC:167": {
    theme: "police_procedure",
    scenarioTitle: "Illustration: Staggered 15-Day Police Custody Over 40 Days",
    castLine: "Cast: Investigating Officer & Magistrate",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Witnesses & Cyber Forensics Surface in Week 4",
        storyText:
          "On Day 1 after arrest, police take 5 days of custody and send the accused to judicial custody. On Day 25, forensic lab cracks the accused's encrypted laptop revealing new leads.",
        keyTakeaways: [
          "Old CrPC §167 Problem: Police custody (max 15 days) could ONLY be taken within the very first 15 days from initial arrest!",
          "If crucial lab evidence arrived on Day 25, police couldn't seek even the unused 10 days of police custody.",
        ],
        screenCaption: "Day 25: Cyber forensics reveals new leads",
        actorLeftLabel: "IO (Day 25)",
        actorRightLabel: "Custody Clock",
        speechLeft: "Used only 5 of 15 days earlier; lab broke drive now!",
        speechRight: "Old rule blocked custody after Day 15!",
        actionTag: "Unused 10 Days",
        propLabel: "Day 25 Lead",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "BNSS §187 Permits Staggered Tranches Across 40/60 Days",
        storyText:
          "Under BNSS §187(2), police seek 4 more days of custody on Day 25 from the remaining 10-day quota. Total police custody STILL never exceeds 15 days in total!",
        keyTakeaways: [
          "Time Window: Police custody (≤15 days total) can be staggered across the initial 40 days (if max total detention is 60 days) or initial 60 days (if max is 90 days).",
          "Default Bail Intact: Overall 60/90-day investigation deadline for statutory default bail remains strictly protected!",
        ],
        screenCaption: "15-day custody split across Day 1-5 & Day 25-29",
        actorLeftLabel: "IO",
        actorRightLabel: "Magistrate",
        speechLeft: "Seeking 4 more days within initial 40 days!",
        speechRight: "Total stays ≤15 days—granted!",
        actionTag: "Staggered Custody",
        propLabel: "15 Days Total",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Balanced Remand Control Under BNSS §187",
        storyText:
          "Investigation succeeds without needless Day-1 custody hoarding, while total police custody stays capped at 15 days and default bail kicks in at 60/90 days.",
        keyTakeaways: [
          "Transitional Note: Cases where investigation started prior to 1 July 2024 follow CrPC §167 rules under BNSS §531 savings.",
        ],
        screenCaption: "Strict 15-day cap & 60/90-day default bail",
        actorLeftLabel: "Remand Rule",
        actorRightLabel: "Safeguard",
        speechLeft: "Max police custody: 15 days in parts.",
        speechRight: "60/90-day Default Bail stays!",
        actionTag: "BNSS §187",
        propLabel: "Remand Cap",
      },
    ],
  },

  // ── IEA ↔ BSA ──────────────────────────────────────────────────────────────
  "IEA:65B": {
    theme: "digital_evidence",
    scenarioTitle: "Illustration: Submitting a Café CCTV Clip Stored on a USB",
    castLine: "Cast: Café Owner, Defence Counsel & Judge",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Copying Security Camera Footage Onto a Pen Drive",
        storyText:
          "A robbery occurs outside a café. Police can't dismantle the café's main wall-mounted CCTV server, so the Café Owner exports the 10-minute clip onto a USB drive.",
        keyTakeaways: [
          "Secondary Electronic Record: Because the USB copy isn't the original hard-drive inside the DVR, it is a 'copy' (secondary electronic record).",
          "Real-World Trap: Simply handing over a pen drive without verification invites claims of video tampering.",
        ],
        screenCaption: "Café Owner copies DVR footage onto a USB stick",
        actorLeftLabel: "Café Owner",
        actorRightLabel: "Court",
        speechLeft: "Copied the clip from our DVR to this USB!",
        speechRight: "Is that the original DVR hard drive?",
        actionTag: "Copied Clip",
        propLabel: "USB Copy",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Defence Objects — Until BSA §63(4) Certificate Is Filed!",
        storyText:
          "Defence objects: 'No §63 certificate!' The Café Owner + Expert sign the statutory Schedule certificate detailing the device, hash value, and smooth working condition.",
        keyTakeaways: [
          "Hash Integrity Check: BSA §63 upgrades IEA §65B by explicitly covering semiconductor memory (SSDs/phones/cloud) AND requiring expert certification alongside hash value verification.",
          "Arjun Panditrao Rule: Filing a §63(4) certificate is mandatory whenever producing secondary digital copies!",
        ],
        screenCaption: "Signed §63(4) certificate + hash authenticates clip",
        actorLeftLabel: "Defence",
        actorRightLabel: "Hash + §63(4)",
        speechLeft: "Objection! Untested USB copy!",
        speechRight: "Verified! Signed §63(4) + SHA Hash attached!",
        actionTag: "Certified Copy",
        propLabel: "Hash Cert",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Clip Admitted Into Evidence Under BSA §63",
        storyText:
          "With the Schedule certificate verifying device ownership and hash value, the Judge marks the CCTV USB as admissible documentary evidence!",
        keyTakeaways: [
          "Pro Tip: Contrast with BSA §57! Had the Café Owner brought the original DVR itself, it would be PRIMARY evidence (no §63 cert required).",
        ],
        screenCaption: "Judge stamps USB evidence ADMISSIBLE!",
        actorLeftLabel: "Judge",
        actorRightLabel: "Exhibit P-1",
        speechLeft: "BSA §63(4) certificate compliant!",
        speechRight: "ADMITTED into evidence!",
        actionTag: "BSA §63",
        propLabel: "Admissible Stamp",
      },
    ],
  },

  "IEA:62": {
    theme: "digital_evidence",
    scenarioTitle: "Illustration: Producing the Original Smartphone vs. Server Broadcast",
    castLine: "Cast: Eyewitness, Cloud Mirror & Court",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Witness Records Incident Directly on Personal Phone",
        storyText:
          "Maya records a live street threat directly on her smartphone. Meanwhile, a news company automatically saves an identical broadcast stream simultaneously across two servers.",
        keyTakeaways: [
          "Primary Evidence Rule: Producing the original electronic file/device itself directly for Court inspection.",
          "2023 Digital Breakthrough: BSA §57 adds Explanations 4 to 7 explicitly recognizing electronic & multi-device files as Primary Evidence!",
        ],
        screenCaption: "Witness carries original phone & live server file",
        actorLeftLabel: "Maya's Phone",
        actorRightLabel: "Court Bench",
        speechLeft: "This is my phone that recorded it!",
        speechRight: "Inspecting original device...",
        actionTag: "Original Device",
        propLabel: "Live Phone",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Simultaneous Multi-Device Storage = Primary Evidence",
        storyText:
          "When Maya hands the original phone itself to the Court—or each file saved automatically at the same instant across primary/backup cloud nodes—each copy counts as Primary Evidence!",
        keyTakeaways: [
          "Explanations 4–7 of BSA §57: Cover simultaneous storage, electronic/digital records from proper custody, and video recordings!",
          "Crucial Benefit: Primary electronic evidence bypasses the strict §63 certificate hurdle needed for secondary copies.",
        ],
        screenCaption: "Original file / simultaneous node = Primary!",
        actorLeftLabel: "Original File",
        actorRightLabel: "BSA §57",
        speechLeft: "No middle-man transfer or tampering!",
        speechRight: "No §63 certificate needed!",
        actionTag: "Direct Primary",
        propLabel: "Original Check",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Admissible Per Se Under BSA §57 (IEA §62)",
        storyText:
          "Court accepts the original device directly under BSA §57 without calling for a §63(4) secondary-record certificate.",
        keyTakeaways: [
          "Golden Distinction: Original device / simultaneous stream = BSA §57 (Primary); Copied USB / WhatsApp export printout = BSA §63 (Needs Certificate).",
        ],
        screenCaption: "Primary evidence accepted directly!",
        actorLeftLabel: "Judge",
        actorRightLabel: "Record",
        speechLeft: "Original device verified.",
        speechRight: "Admitted under §57 BSA!",
        actionTag: "BSA §57",
        propLabel: "Primary Stamp",
      },
    ],
  },

  "IEA:24": {
    theme: "police_procedure",
    scenarioTitle: "Illustration: Confession Extracted by False Promise of Release",
    castLine: "Cast: Person in Authority & Accused",
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: "Interrogation Room Pressure & Inducement",
        storyText:
          "During questioning over missing office funds, the Senior Manager tells the clerk: 'Sign this written confession admitting guilt right now, and I promise we won't call the police.'",
        keyTakeaways: [
          "Three Pillars: (1) Inducement, threat, or promise; (2) Proceeding from a person in authority; (3) Relating to a temporal advantage or avoiding harm.",
          "Who Is in Authority? Not just police—even a senior employer, village sarpanch, or magistrate who can influence prosecution!",
        ],
        screenCaption: "Authority figure makes promise to extract confession",
        actorLeftLabel: "Manager",
        actorRightLabel: "Clerk",
        speechLeft: "Confess now & we'll let you go home free!",
        speechRight: "Okay... if I won't go to jail, I'll sign...",
        actionTag: "Promise Made",
        propLabel: "Signed Paper",
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: "Clerk Signs Only Because He Believed the Promise",
        storyText:
          "Despite the promise, the Manager hands the signed paper to the Court seeking conviction. The clerk points out it was NOT voluntary—it was traded for a promise.",
        keyTakeaways: [
          "Voluntariness Test: Confessions induced by fear or hope of temporal advantage are notoriously unreliable (an innocent person might sign to escape trouble).",
          "Standard of Proof: Even if it 'appears' to the Court that inducement caused it (less than strict proof beyond doubt), the confession fails!",
        ],
        screenCaption: "Non-voluntary confession challenged before Judge",
        actorLeftLabel: "Defence",
        actorRightLabel: "Judge",
        speechLeft: "Signed only due to Manager's promise!",
        speechRight: "Checking BSA §22 voluntariness...",
        actionTag: "Coerced / Induced",
        propLabel: "Tainted Statement",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: "Thrown Out as Irrelevant Under BSA §22 (IEA §24)",
        storyText:
          "The Judge rules the signed confession completely irrelevant and inadmissible under BSA §22 (plus adds explicit 'coercion' coverage!).",
        keyTakeaways: [
          "2023 BSA Update: Explicitly adds 'coercion' alongside inducement, threat, or promise in §22.",
        ],
        screenCaption: "Court rejects tainted confession under §22 BSA",
        actorLeftLabel: "Judge",
        actorRightLabel: "Statement",
        speechLeft: "Obtained by promise/coercion.",
        speechRight: "EXCLUDED under BSA §22!",
        actionTag: "Irrelevant & Out",
        propLabel: "Excluded Stamp",
      },
    ],
  },
};

// ═════════════════════════════════════════════════════════════════════════════
// SMART FALLBACK BUILDER FOR ALL OTHER SECTIONS (BASED ON TITLE & STATUTE DATA)
// Ensures every single section displays a concrete real-life illustration!
// ═════════════════════════════════════════════════════════════════════════════

function inferThemeFromMapping(item: SectionMapping): IllustrationTheme {
  const hay = `${item.title} ${item.src_wording || ""} ${item.tgt_wording || ""} ${item.changes_summary || ""}`.toLowerCase();

  if (hay.includes("electronic") || hay.includes("document") || hay.includes("evidence") || hay.includes("confession") || hay.includes("witness") || item.src_act.includes("IEA")) {
    return "digital_evidence";
  }
  if (hay.includes("bail") || hay.includes("undertrial") || hay.includes("bond") || hay.includes("custody") || hay.includes("detention")) {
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
  if (hay.includes("conspir") || hay.includes("unlawful assembly") || hay.includes("abet")) {
    return "conspiracy_secret";
  }
  if (hay.includes("dowry") || hay.includes("cruelty") || hay.includes("marriage") || hay.includes("woman") || hay.includes("modesty")) {
    return "family_dowry";
  }
  if (hay.includes("defam") || hay.includes("insult") || hay.includes("sovereignty") || hay.includes("sedition") || hay.includes("enmity") || hay.includes("religion")) {
    return "reputation_speech";
  }
  return "violent_confrontation";
}

function buildFallbackStory(item: SectionMapping): SectionIllustrationStory {
  const theme = inferThemeFromMapping(item);
  const srcRef = `${item.src_act} §${item.src_sec}`;
  const tgtRef = `${item.tgt_act} §${item.tgt_sec}`;
  const titleClean = item.title;

  const isProc = item.src_act.toUpperCase().includes("CRPC") || item.tgt_act.toUpperCase().includes("BNSS");
  const isEvid = item.src_act.toUpperCase().includes("IEA") || item.tgt_act.toUpperCase().includes("BSA");

  if (isProc) {
    return {
      theme,
      scenarioTitle: `Practical Illustration: ${titleClean}`,
      castLine: `Cast: Investigating Officer, Citizen & Magistrate (${srcRef} ➔ ${tgtRef})`,
      scenes: [
        {
          id: 0,
          chapter: "1. The Situation",
          headline: `Procedural Trigger Arises During Case Handling`,
          storyText: `Suppose a police officer or Magistrate must handle "${titleClean}" during investigation or trial. Under current law, the officer checks ${tgtRef} instead of former ${srcRef}.`,
          keyTakeaways: [
            `Real-Life Trigger: A dispute reaches the station or courtroom requiring statutory compliance on ${titleClean}.`,
            `Governing Provision: ${tgtRef} (formerly ${srcRef}).`,
          ],
          screenCaption: `Case stage invokes "${titleClean}"`,
          actorLeftLabel: "IO / Party",
          actorRightLabel: "Court / Citizen",
          speechLeft: `Stage reached: ${titleClean}.`,
          speechRight: `Check ${tgtRef} procedure!`,
          actionTag: "Stage Triggered",
          propLabel: `${tgtRef}`,
        },
        {
          id: 1,
          chapter: "2. Critical Step",
          headline: `Mandatory Safeguard Applied in Real Time`,
          storyText:
            item.procedural_shift ||
            item.changes_summary ||
            `The authority follows the exact sequence prescribed under ${tgtRef} to protect fairness and prevent procedural illegality.`,
          keyTakeaways: [
            item.tgt_wording
              ? `Statutory Rule: ${item.tgt_wording.slice(0, 150)}${item.tgt_wording.length > 150 ? "..." : ""}`
              : `Check timeline, written notice, or Magistrate authorization required by ${tgtRef}.`,
          ],
          screenCaption: `Officer executes ${tgtRef} compliance step`,
          actorLeftLabel: "Officer",
          actorRightLabel: "Safeguard",
          speechLeft: `Recording statutory steps now...`,
          speechRight: `Compliance checked cleanly!`,
          actionTag: "Rule Applied",
          propLabel: "Protocol Log",
        },
        {
          id: 2,
          chapter: "3. Legal Result",
          headline: `Valid Proceeding & Date Safeguard Check`,
          storyText:
            item.transitional_note ||
            `When steps follow ${tgtRef}, the proceeding stands legally valid. For proceedings begun before 1 July 2024, ${srcRef} rules apply under BNSS §531.`,
          keyTakeaways: [
            `New Standard: ${tgtRef} governs post-1 July 2024 steps.`,
            `Comparison: ${item.punishment_comparison || "Procedural validity upheld on compliance."}`,
          ],
          screenCaption: `Proceeding upheld under ${tgtRef}`,
          actorLeftLabel: "Magistrate",
          actorRightLabel: "Order",
          speechLeft: `${tgtRef} safeguard met.`,
          speechRight: `Valid under ${tgtRef}!`,
          actionTag: tgtRef,
          propLabel: "Court Order",
        },
      ],
    };
  }

  if (isEvid) {
    return {
      theme,
      scenarioTitle: `Courtroom Evidence Example: ${titleClean}`,
      castLine: `Cast: Party Offering Proof, Opponent & Trial Judge (${srcRef} ➔ ${tgtRef})`,
      scenes: [
        {
          id: 0,
          chapter: "1. The Situation",
          headline: `Party Tenders Key Proof in Trial`,
          storyText: `During trial, a party seeks to rely on proof governed by "${titleClean}". Opposing counsel scrutinizes whether ${tgtRef} (formerly ${srcRef}) is satisfied.`,
          keyTakeaways: [
            `Evidentiary Issue: Can this document, statement, or digital material be legally read in Court?`,
            `Rule Cited: ${tgtRef} (previously ${srcRef}).`,
          ],
          screenCaption: `Party submits proof for Court inspection`,
          actorLeftLabel: "Advocate",
          actorRightLabel: "Bench",
          speechLeft: `We tender this item under ${tgtRef}!`,
          speechRight: `Let's verify admissibility rules.`,
          actionTag: "Proof Tendered",
          propLabel: "Evidence Item",
        },
        {
          id: 1,
          chapter: "2. Critical Test",
          headline: `Satisfying Conditions Under ${tgtRef}`,
          storyText:
            item.changes_summary ||
            `The Judge applies the reliability conditions under ${tgtRef}—verifying custody, digital origin, or voluntariness before accepting it.`,
          keyTakeaways: [
            item.tgt_wording
              ? `Rule Check: ${item.tgt_wording.slice(0, 150)}${item.tgt_wording.length > 150 ? "..." : ""}`
              : `Reliability and procedural preconditions under ${tgtRef} are tested.`,
          ],
          screenCaption: `Judge applies ${tgtRef} admissibility test`,
          actorLeftLabel: "Objection",
          actorRightLabel: "Verification",
          speechLeft: `Does it meet ${tgtRef} conditions?`,
          speechRight: `Testing custody & authenticity...`,
          actionTag: "Rule Test",
          propLabel: "Check",
        },
        {
          id: 2,
          chapter: "3. Legal Result",
          headline: `Admitted or Excluded Under ${tgtRef}`,
          storyText:
            item.punishment_comparison ||
            `If all conditions of ${tgtRef} are satisfied, the Judge admits the proof on record; otherwise it stays inadmissible.`,
          keyTakeaways: [
            `Takeaway: Check whether proof qualifies as primary or needs certification under ${tgtRef}.`,
            item.transitional_note || `Pre-1 July 2024 trial filings follow ${srcRef}.`,
          ],
          screenCaption: `Judge rules on admissibility (${tgtRef})`,
          actorLeftLabel: "Judge",
          actorRightLabel: "Ruling",
          speechLeft: `Evidentiary standard checked.`,
          speechRight: `Ruled under ${tgtRef}!`,
          actionTag: tgtRef,
          propLabel: "Court Stamp",
        },
      ],
    };
  }

  // Substantive Offence fallback (IPC -> BNS)
  return {
    theme,
    scenarioTitle: `Fact Scenario Illustration: ${titleClean}`,
    castLine: `Cast: Person A (Actor) & Person Z (Affected Party)`,
    scenes: [
      {
        id: 0,
        chapter: "1. The Situation",
        headline: `How This Scenario Begins in Real Life`,
        storyText: `Suppose Person A encounters Person Z and forms the culpable intention or recklessness associated with "${titleClean}". At this stage, no excuse or lawful defence justifies A's conduct.`,
        keyTakeaways: [
          `Fact Pattern: Person A's conduct squarely enters the scenario addressed by ${tgtRef} (formerly ${srcRef}).`,
          `Core Question: Did A possess the required mental element & perform the prohibited act?`,
        ],
        screenCaption: `A approaches Z with culpable conduct`,
        actorLeftLabel: "Person A",
        actorRightLabel: "Person Z",
        speechLeft: `Acting unlawfully here...`,
        speechRight: `Wait—this violates my rights!`,
        actionTag: "Fact Setup",
        propLabel: `${titleClean.split(" ").slice(0, 2).join(" ")}`,
      },
      {
        id: 1,
        chapter: "2. Critical Act",
        headline: `What Person A Actually Does`,
        storyText:
          item.changes_summary ||
          `Person A commits the specific act described in "${titleClean}", fulfilling every statutory ingredient required under ${tgtRef}.`,
        keyTakeaways: [
          item.tgt_wording
            ? `Key Rule: ${item.tgt_wording.slice(0, 155)}${item.tgt_wording.length > 155 ? "..." : ""}`
            : `All physical and mental elements of ${tgtRef} stand satisfied.`,
          item.procedural_shift || `Trial & cognizability rules align with BNSS 2023.`,
        ],
        screenCaption: `Core act under ${tgtRef} occurs`,
        actorLeftLabel: "Person A",
        actorRightLabel: "Person Z",
        speechLeft: `Act completed!`,
        speechRight: `Harm / breach caused!`,
        actionTag: "Ingredients Met",
        propLabel: "Event Impact",
      },
      {
        id: 2,
        chapter: "3. Legal Result",
        headline: `Liability Under ${tgtRef} (Former ${srcRef})`,
        storyText: `Because Person A's act satisfies ${tgtRef} without legal exception, A incurs the punishment prescribed under the 2023 Sanhita.`,
        keyTakeaways: [
          `Punishment: ${item.punishment_comparison || "As prescribed under " + tgtRef + "."}`,
          item.transitional_note || `Acts before 1 July 2024 remain governed by ${srcRef} under BNS §358.`,
        ],
        screenCaption: `Court convicts under ${tgtRef}`,
        actorLeftLabel: "Court",
        actorRightLabel: "Person A",
        speechLeft: `All elements proven!`,
        speechRight: `Liable under ${tgtRef}!`,
        actionTag: tgtRef,
        propLabel: "Verdict",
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

  // Match base section (e.g. "378/379" -> "378", "41A" -> "41A")
  const primarySec = item.src_sec.split("/")[0]?.trim().toUpperCase() || "";
  const lookupKey = `${baseSrcPrefix}:${primarySec}`;

  if (CURATED_ILLUSTRATIONS[lookupKey]) {
    return CURATED_ILLUSTRATIONS[lookupKey]!;
  }

  return buildFallbackStory(item);
}
