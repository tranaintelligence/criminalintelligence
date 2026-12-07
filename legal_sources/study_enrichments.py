"""
TRANA — Multi-Domain Study Enrichments, Sources, Expanded Judgments & Library Volumes
====================================================================================

Provides authoritative source attributions, expanded landmark judgment lists
(3+ precedents across all 16 legal domains), secondary practice problems with hints,
and structured non-criminal statute/treaty folders for the Legal Library.
"""

from __future__ import annotations

from typing import Any, Dict, List


DOMAIN_SOURCES_MAP: Dict[str, List[Dict[str, str]]] = {
    "criminal-law": [
        {"label": "India Code — Bharatiya Nyaya Sanhita (BNS), 2023", "url": "https://indiacode.gov.in/server/api/core/bitstreams/8007a80e-259b-429d-9ca4-1a2f474b5000/content"},
        {"label": "India Code — Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023", "url": "https://www.indiacode.nic.in/handle/123456789/21809"},
        {"label": "India Code — Bharatiya Sakshya Adhiniyam (BSA), 2023", "url": "https://www.indiacode.nic.in/handle/123456789/21810"},
        {"label": "Arnesh Kumar v. State of Bihar ((2014) 8 SCC 273) — SC Arrest Safeguards", "url": "https://indiankanoon.org/doc/2982624/"},
    ],
    "constitutional-law": [
        {"label": "Legislative Dept. — Constitution of India (Official Text)", "url": "https://legislative.gov.in/constitution-of-india/"},
        {"label": "Kesavananda Bharati v. State of Kerala (1973) — Basic Structure Ruling", "url": "https://indiankanoon.org/doc/257876/"},
        {"label": "Maneka Gandhi v. Union of India (1978) — Art. 21 Golden Triangle", "url": "https://indiankanoon.org/doc/1766147/"},
    ],
    "civil-law": [
        {"label": "India Code — Code of Civil Procedure, 1908", "url": "https://www.indiacode.nic.in/handle/123456789/2191"},
        {"label": "India Code — Indian Contract Act, 1872", "url": "https://www.indiacode.nic.in/handle/123456789/2182"},
        {"label": "India Code — Specific Relief Act, 1963 (Amended 2018)", "url": "https://www.indiacode.nic.in/handle/123456789/1601"},
    ],
    "administrative-law": [
        {"label": "India Code — Lokpal and Lokayuktas Act, 2013", "url": "https://www.indiacode.nic.in/handle/123456789/2130"},
        {"label": "A.K. Kraipak v. Union of India ((1969) 2 SCC 262) — Natural Justice", "url": "https://indiankanoon.org/doc/639803/"},
    ],
    "jurisprudence": [
        {"label": "Minerva Mills Ltd. v. Union of India ((1980) 3 SCC 625) — Constitutional Principles", "url": "https://indiankanoon.org/doc/1939993/"},
        {"label": "Bengal Immunity Co. Ltd. v. State of Bihar (AIR 1955 SC 661) — Art. 141 Stare Decisis", "url": "https://indiankanoon.org/doc/1305415/"},
    ],
    "law-structures": [
        {"label": "India Code — The Mediation Act, 2023", "url": "https://www.indiacode.nic.in/handle/123456789/2157"},
        {"label": "India Code — Arbitration and Conciliation Act, 1996", "url": "https://www.indiacode.nic.in/handle/123456789/1978"},
        {"label": "India Code — Legal Services Authorities Act, 1987 (Lok Adalat)", "url": "https://www.indiacode.nic.in/handle/123456789/1908"},
    ],
    "family-law": [
        {"label": "India Code — Hindu Marriage Act, 1955", "url": "https://www.indiacode.nic.in/handle/123456789/1592"},
        {"label": "India Code — Hindu Succession Act, 1956 (2005 Amendment)", "url": "https://www.indiacode.nic.in/handle/123456789/1630"},
        {"label": "Vineeta Sharma v. Rakesh Sharma ((2020) 9 SCC 1) — Coparcenary Ruling", "url": "https://indiankanoon.org/doc/67965481/"},
    ],
    "property-real-estate": [
        {"label": "India Code — Transfer of Property Act, 1882", "url": "https://www.indiacode.nic.in/handle/123456789/2338"},
        {"label": "India Code — Real Estate (Regulation & Development) Act, 2016 (RERA)", "url": "https://www.indiacode.nic.in/handle/123456789/2159"},
    ],
    "labour-employment": [
        {"label": "Ministry of Labour & Employment — Four Labour Codes Compendium", "url": "https://www.labour.gov.in/labour-codes"},
        {"label": "India Code — Industrial Relations Code, 2020", "url": "https://www.indiacode.nic.in/handle/123456789/15982"},
        {"label": "India Code — POSH Act, 2013 (Sexual Harassment at Workplace)", "url": "https://www.indiacode.nic.in/handle/123456789/2104"},
    ],
    "ip-law": [
        {"label": "India Code — The Patents Act, 1970", "url": "https://www.indiacode.nic.in/handle/123456789/1392"},
        {"label": "India Code — Trade Marks Act, 1999", "url": "https://www.indiacode.nic.in/handle/123456789/1993"},
        {"label": "India Code — The Copyright Act, 1957", "url": "https://www.indiacode.nic.in/handle/123456789/1363"},
    ],
    "tax-law": [
        {"label": "India Code — Income-tax Act, 1961", "url": "https://www.indiacode.nic.in/handle/123456789/2435"},
        {"label": "India Code — Central Goods and Services Tax (CGST) Act, 2017", "url": "https://www.indiacode.nic.in/handle/123456789/15689"},
    ],
    "banking-finance-ibc": [
        {"label": "IBBI Legal Framework — Insolvency & Bankruptcy Code, 2016", "url": "https://ibbi.gov.in/legal-framework/act"},
        {"label": "India Code — SARFAESI Act, 2002", "url": "https://www.indiacode.nic.in/handle/123456789/2006"},
        {"label": "India Code — Negotiable Instruments Act, 1881 (Sec. 138)", "url": "https://www.indiacode.nic.in/handle/123456789/2134"},
    ],
    "cyber-data-privacy": [
        {"label": "MeitY — Digital Personal Data Protection (DPDP) Act, 2023", "url": "https://www.meity.gov.in/content/digital-personal-data-protection-act-2023"},
        {"label": "India Code — Information Technology Act, 2000", "url": "https://www.indiacode.nic.in/handle/123456789/1999"},
    ],
    "media-entertainment": [
        {"label": "India Code — Cinematograph Act, 1952", "url": "https://www.indiacode.nic.in/handle/123456789/1553"},
        {"label": "India Code — Contempt of Courts Act, 1971", "url": "https://www.indiacode.nic.in/handle/123456789/1628"},
        {"label": "Shreya Singhal v. Union of India ((2015) 5 SCC 1) — Online Speech", "url": "https://indiankanoon.org/doc/110813550/"},
    ],
    "health-medical": [
        {"label": "India Code — Mental Healthcare Act, 2017", "url": "https://www.indiacode.nic.in/handle/123456789/2249"},
        {"label": "India Code — Medical Termination of Pregnancy Act, 1971 (PDF)", "url": "https://www.indiacode.nic.in/bitstream/123456789/6832/1/mtp-act-1971.pdf"},
        {"label": "Common Cause v. Union of India ((2018) 5 SCC 1) — Passive Euthanasia", "url": "https://indiankanoon.org/doc/184449972/"},
    ],
    "international-law": [
        {"label": "International Court of Justice — Official Statute of the ICJ", "url": "https://www.icj-cij.org/statute"},
        {"label": "UN Treaty Series — Vienna Convention on the Law of Treaties (1969)", "url": "https://legal.un.org/ilc/texts/instruments/english/conventions/1_1_1969.pdf"},
    ],
}


# Additional Landmark Judgments per Domain (appended so every domain has 3+ rich judgments)
DOMAIN_ADDITIONAL_JUDGMENTS: Dict[str, List[Dict[str, Any]]] = {
    "criminal-law": [
        {
            "id": "jotd-crim-arnesh",
            "case_name": "Arnesh Kumar v. State of Bihar",
            "bench": "Supreme Court of India (Chandramauli Kr. Prasad & Pinaki Chandra Ghose, JJ.)",
            "citation": "(2014) 8 SCC 273",
            "date": "2014",
            "summary": "Challenged routine mechanical arrests in offences punishable up to seven years (specifically Section 498A IPC), examining police compliance with mandatory notice of appearance provisions.",
            "legal_significance": "Mandated police officers to follow a mandatory checklist and issue Notice of Appearance (now codified in Section 35(3) BNSS 2023) before arresting for offences carrying up to 7 years imprisonment; magistrates must verify recorded satisfaction before authorizing remand.",
            "exam_application": "Cite directly whenever evaluating unlawful arrest or bail maintainability in ≤7-year offences under Section 35 BNSS.",
            "linked_sections": ["BNSS Sec. 35(3)", "CrPC Sec. 41A", "Constitution Art. 21"],
            "source_label": "Supreme Court of India / Indian Kanoon",
            "source_url": "https://indiankanoon.org/doc/2982624/",
        },
        {
            "id": "jotd-crim-antil",
            "case_name": "Satender Kumar Antil v. Central Bureau of Investigation",
            "bench": "Supreme Court of India (Sanjay Kishan Kaul & M.M. Sundresh, JJ.)",
            "citation": "(2022) 10 SCC 51",
            "date": "2022",
            "summary": "Laid down binding bail categorization guidelines across India to curb unnecessary pre-trial incarceration after filing of charge-sheet where the accused cooperated during investigation.",
            "legal_significance": "Classified offences into Categories A–D and directed that Category A offences (≤7 years) warrant appearance summons/bailable consideration without routine custody upon charge-sheet; urged consideration of a dedicated Bail Act and strict compliance with Sec. 41/41A CrPC (now Sec. 35 BNSS).",
            "exam_application": "Essential citation for bail strategy essays, moot memorials, and undertrial liberty arguments alongside Section 479 BNSS.",
            "linked_sections": ["BNSS Sec. 35", "BNSS Sec. 479", "BNSS Sec. 480"],
            "source_label": "Supreme Court / Indian Kanoon",
            "source_url": "https://indiankanoon.org/doc/157241280/",
        },
        {
            "id": "jotd-crim-lalita",
            "case_name": "Lalita Kumari v. Government of Uttar Pradesh",
            "bench": "Supreme Court of India (5-Judge Constitution Bench)",
            "citation": "(2014) 2 SCC 1",
            "date": "2013",
            "summary": "Resolved conflicting decisions on whether police have discretion to conduct a preliminary inquiry before registering an FIR when information discloses a cognizable offence.",
            "legal_significance": "Registration of FIR is mandatory under Section 154 CrPC (now Sec. 173 BNSS) if information discloses commission of a cognizable offence; limited preliminary inquiry (time-bound) is confined to narrow classes like matrimonial, commercial, medical negligence, and corruption cases.",
            "exam_application": "Pair with Section 173 BNSS Zero FIR / e-FIR reforms in procedural criminal law problems.",
            "linked_sections": ["BNSS Sec. 173", "CrPC Sec. 154", "Zero FIR"],
            "source_label": "Supreme Court Constitution Bench Archive",
            "source_url": "https://indiankanoon.org/doc/10239019/",
        },
    ],
    "constitutional-law": [
        {
            "id": "jotd-const-kesav",
            "case_name": "Kesavananda Bharati Sripadagalvaru v. State of Kerala",
            "bench": "Supreme Court of India (13-Judge Bench)",
            "citation": "(1973) 4 SCC 225",
            "date": "1973",
            "summary": "Historic 13-judge bench tested the constitutional validity of the 24th, 25th, and 29th Amendments and reconciled Parliament's Article 368 amending power with Fundamental Rights.",
            "legal_significance": "Formulated the Basic Structure Doctrine: Parliament possesses plenary amending power across all Articles including Part III, EXCEPT that it cannot destroy or alter the Basic Structure (supremacy of Constitution, secularism, democracy, judicial review, federalism).",
            "exam_application": "Anchor citation for every Article 368, 9th Schedule (I.R. Coelho), or judicial independence problem.",
            "linked_sections": ["Article 368", "Article 13", "Basic Structure"],
            "source_label": "Supreme Court of India Archive",
            "source_url": "https://indiankanoon.org/doc/257876/",
        },
        {
            "id": "jotd-const-puttaswamy",
            "case_name": "Justice K.S. Puttaswamy (Retd.) v. Union of India",
            "bench": "Supreme Court of India (9-Judge Constitution Bench)",
            "citation": "(2017) 10 SCC 1",
            "date": "2017",
            "summary": "Overruled M.P. Sharma (1954) and Kharak Singh (1962) to determine whether Privacy is a constitutionally protected Fundamental Right in India.",
            "legal_significance": "Unanimously held that the Right to Privacy is intrinsic to life and personal liberty under Article 21 and Part III values of dignity and autonomy. Established the 3-fold restriction standard: Legality, Legitimate State Aim, and Proportionality.",
            "exam_application": "Essential for Article 21 privacy, surveillance, DPDP Act, bodily autonomy, and proportionality essays.",
            "linked_sections": ["Article 21", "Article 14", "Proportionality Test"],
            "source_label": "Supreme Court 9-Judge Ruling",
            "source_url": "https://indiankanoon.org/doc/127517806/",
        },
    ],
    "civil-law": [
        {
            "id": "jotd-civil-mcmehta",
            "case_name": "M.C. Mehta v. Union of India (Oleum Gas Leak Case)",
            "bench": "Supreme Court of India (5-Judge Constitution Bench)",
            "citation": "(1987) 1 SCC 395",
            "date": "1986",
            "summary": "Following an oleum gas leak from Shriram Foods and Fertilisers in Delhi, the Court re-examined whether the English rule of Strict Liability (Rylands v. Fletcher) adequately protects Indian citizens.",
            "legal_significance": "Formulated Absolute Liability in Indian tort jurisprudence: enterprises engaged in hazardous or inherently dangerous activities bear absolute, non-delegable liability without any Rylands exceptions, and compensation scales with enterprise financial capacity.",
            "exam_application": "Contrast directly with Rylands v. Fletcher strict liability exceptions in all Law of Torts questions.",
            "linked_sections": ["Absolute Liability", "Constitution Art. 21", "Tort Law"],
            "source_label": "Supreme Court of India / Indian Kanoon",
            "source_url": "https://indiankanoon.org/doc/1486949/",
        },
        {
            "id": "jotd-civil-satyabrata",
            "case_name": "Satyabrata Ghose v. Mugneeram Bangur & Co.",
            "bench": "Supreme Court of India (B.K. Mukherjea, J.)",
            "citation": "AIR 1954 SC 44",
            "date": "1953",
            "summary": "A wartime requisition order delayed residential development of land plots, and the seller contended the sale agreement stood frustrated under Section 56 of the Indian Contract Act.",
            "legal_significance": "Held Section 56 covers practical/supervening impossibility going to the root of the contract—not literal physical impossibility alone—yet mere temporary delay or commercial hardship cannot discharge contractual performance unless the foundational object collapses.",
            "exam_application": "Leading authority on Doctrine of Frustration (Sec. 56) vs. Force Majeure clauses (Sec. 32).",
            "linked_sections": ["Contract Act Sec. 56", "Contract Act Sec. 32", "Supervening Impossibility"],
            "source_label": "Supreme Court of India Archive",
            "source_url": "https://indiankanoon.org/doc/1208297/",
        },
    ],
    "administrative-law": [
        {
            "id": "jotd-admin-kraipak",
            "case_name": "A.K. Kraipak v. Union of India",
            "bench": "Supreme Court of India (5-Judge Constitution Bench)",
            "citation": "(1969) 2 SCC 262",
            "date": "1969",
            "summary": "The acting Inspector General of Forests served as a member of a selection board interviewing candidates for Indian Forest Service appointments while simultaneously being a rival candidate himself.",
            "legal_significance": "Collapsed the rigid divide between administrative and quasi-judicial decisions: whenever an administrative action results in civil consequences, principles of natural justice—especially Nemo Judex in Causa Sua (rule against bias)—strictly apply.",
            "exam_application": "Foundational case on real likelihood of bias and natural justice in administrative boards.",
            "linked_sections": ["Nemo Judex in Causa Sua", "Bias Rule", "Natural Justice"],
            "source_label": "Supreme Court of India Archive",
            "source_url": "https://indiankanoon.org/doc/639803/",
        },
        {
            "id": "jotd-admin-delhilaws",
            "case_name": "In Re: The Delhi Laws Act, 1912",
            "bench": "Supreme Court of India (7-Judge Special Reference)",
            "citation": "AIR 1951 SC 332",
            "date": "1951",
            "summary": "Presidential reference under Article 143 testing the permissible scope of delegated legislation conferred by Parliament upon Central Government executives to extend or adapt enactments.",
            "legal_significance": "Established constitutional limits of Delegated Legislation in India: the Legislature may delegate ancillary rule-making and adaptation details, but CANNOT abdicate 'essential legislative functions' (declaring policy and fixing intelligible standards) or repeal existing substantive laws without limits.",
            "exam_application": "Essential for excessive delegation and ultra vires rule-making questions.",
            "linked_sections": ["Delegated Legislation", "Essential Legislative Function", "Art. 143"],
            "source_label": "Supreme Court Special Reference Archive",
            "source_url": "https://indiankanoon.org/doc/933202/",
        },
    ],
    "jurisprudence": [
        {
            "id": "jotd-juris-salomon",
            "case_name": "Salomon v. A. Salomon & Co. Ltd.",
            "bench": "House of Lords (Lord Halsbury, LC)",
            "citation": "[1897] AC 22",
            "date": "1896",
            "summary": "A sole leather merchant incorporated a limited company with himself and 6 family members holding shares and took secured debentures; upon insolvency, unsecured creditors claimed the company was a mere alias.",
            "legal_significance": "Canonical jurisprudence authority establishing Separate Legal Personality: once validly incorporated, a juristic corporate entity possesses legal rights and liabilities completely distinct from its human promoters and shareholders (subject to narrow veil-piercing).",
            "exam_application": "Pair with Indian Idol / Corporate Personality jurisprudence (Shriomani Gurdwara Prabandhak Committee v. Som Nath Dass).",
            "linked_sections": ["Juristic Personality", "Corporate Veil", "Legal Rights"],
            "source_label": "Case Reference — Salomon v A Salomon [1897] AC 22",
            "source_url": "https://en.wikipedia.org/wiki/Salomon_v_A_Salomon_%26_Co_Ltd",
        },
        {
            "id": "jotd-juris-golak",
            "case_name": "Minerva Mills Ltd. v. Union of India",
            "bench": "Supreme Court of India (5-Judge Constitution Bench)",
            "citation": "(1980) 3 SCC 625",
            "date": "1980",
            "summary": "Tested Clauses (4) & (5) of the 42nd Amendment seeking unlimited amending power above judicial review and absolute primacy of DPSPs over Part III rights.",
            "legal_significance": "Demonstrated Dworkinian / principled constitutional synthesis: judicial review and harmony/balance between Part III Fundamental Rights and Part IV Directive Principles form unamendable bedrock of the Constitution.",
            "exam_application": "Illustrates Hartian vs Dworkinian legal reasoning and constitutional norm hierarchy in Jurisprudence essays.",
            "linked_sections": ["Legal Positivism vs Principles", "Art. 368", "Judicial Review"],
            "source_label": "Supreme Court of India Archive",
            "source_url": "https://indiankanoon.org/doc/1939993/",
        },
    ],
    "law-structures": [
        {
            "id": "jotd-struct-lck",
            "case_name": "L. Chandra Kumar v. Union of India",
            "bench": "Supreme Court of India (7-Judge Constitution Bench)",
            "citation": "(1997) 3 SCC 261",
            "date": "1997",
            "summary": "Challenged Clause 2(d) of Article 323A and Clause 3(d) of Article 323B which excluded High Court writ jurisdiction over Administrative and Statutory Tribunals.",
            "legal_significance": "Held that High Courts' judicial review power under Articles 226/227 is inviolable Basic Structure. Tribunals may examine constitutional vires (other than their own parent statute) as supplemental courts of first instance, always subject to scrutiny by a Division Bench of the High Court.",
            "exam_application": "Mandatory cornerstone when diagramming Tribunal vs High Court structural hierarchy.",
            "linked_sections": ["Arts. 226 & 227", "Arts. 323A & 323B", "Tribunal Architecture"],
            "source_label": "Supreme Court 7-Judge Archive",
            "source_url": "https://indiankanoon.org/doc/1152518/",
        },
        {
            "id": "jotd-struct-afcons",
            "case_name": "Afcons Infrastructure Ltd. v. Cherian Varkey Construction Co.",
            "bench": "Supreme Court of India (R.V. Raveendran, J.)",
            "citation": "(2010) 8 SCC 24",
            "date": "2010",
            "summary": "Clarified procedural architecture under Section 89 of the Code of Civil Procedure for referring pending civil disputes to Arbitration, Conciliation, Lok Adalat, or Mediation.",
            "legal_significance": "Mapped which civil disputes are suitable vs unsuitable for ADR multi-door referral and clarified that Arbitration/Conciliation requires mutual consent whereas Judicial Settlement, Mediation, and Lok Adalat referrals can be ordered by courts post-pleadings.",
            "exam_application": "Essential for illustrating ADR Multi-Door Justice structure alongside the Mediation Act, 2023.",
            "linked_sections": ["CPC Sec. 89", "Arbitration Act 1996", "Mediation Act 2023"],
            "source_label": "Supreme Court of India Archive",
            "source_url": "https://indiankanoon.org/doc/1875345/",
        },
    ],
    "family-law": [
        {
            "id": "jotd-fam-vineeta",
            "case_name": "Vineeta Sharma v. Rakesh Sharma",
            "bench": "Supreme Court of India (3-Judge Bench)",
            "citation": "(2020) 9 SCC 1",
            "date": "2020",
            "summary": "Resolved conflict between Prakash v. Phulavati and Danamma on whether a living father on 9 September 2005 was required for a daughter to claim Mitakshara coparcenary rights.",
            "legal_significance": "Affirmed that amended Section 6 HSA confers coparcenary status on daughters by birth retroactively from 9.9.2005—living father on that cut-off date is completely unnecessary.",
            "exam_application": "Top-priority citation in all Hindu joint family partition and succession problems.",
            "linked_sections": ["HSA Sec. 6", "Mitakshara Coparcenary", "Constitution Art. 14"],
            "source_label": "Supreme Court of India Official Judgment",
            "source_url": "https://indiankanoon.org/doc/67965481/",
        },
        {
            "id": "jotd-fam-rajnesh",
            "case_name": "Rajnesh v. Neha",
            "bench": "Supreme Court of India (Indu Malhotra & R. Subhash Reddy, JJ.)",
            "citation": "(2021) 2 SCC 324",
            "date": "2020",
            "summary": "Addressed inconsistent overlapping maintenance awards across CrPC, HMA, Hindu Adoptions & Maintenance Act, and PWDVA alongside delayed enforcement.",
            "legal_significance": "Issued pan-India binding guidelines: mandatory Affidavit of Disclosure of Assets and Liabilities, offsetting overlapping awards instead of duplications, maintenance payable from date of filing application, and swift execution mechanisms.",
            "exam_application": "Essential for Section 144 BNSS (125 CrPC) and Section 24/25 HMA maintenance problems.",
            "linked_sections": ["BNSS Sec. 144", "HMA Sec. 24", "PWDVA"],
            "source_label": "Supreme Court of India Archive",
            "source_url": "https://indiankanoon.org/doc/157933144/",
        },
    ],
    "property-real-estate": [
        {
            "id": "jotd-prop-imperia",
            "case_name": "Imperia Structures Ltd. v. Anil Patni",
            "bench": "Supreme Court of India (U.U. Lalit & Vineet Saran, JJ.)",
            "citation": "(2020) 10 SCC 783",
            "date": "2020",
            "summary": "Real estate developer contended that once a housing project fell within RERA registration, aggrieved homebuyers were barred from seeking refund and compensation before Consumer Commissions.",
            "legal_significance": "Held remedies under RERA 2016 and the Consumer Protection Act are concurrent and additional (Section 88 RERA); an allottee retains the choice of forum to claim delayed-possession refund with interest.",
            "exam_application": "Key authority on multi-forum homebuyer remedies across RERA, Consumer Forums, and IBC Sec. 5(8)(f).",
            "linked_sections": ["RERA Sec. 18 & 88", "RERA Sec. 79", "Consumer Protection Act"],
            "source_label": "Supreme Court of India Archive",
            "source_url": "https://indiankanoon.org/doc/162447205/",
        },
        {
            "id": "jotd-prop-bellamy",
            "case_name": "Bellamy v. Sabine / Jayaram Mudaliar v. Ayyaswami",
            "bench": "Supreme Court of India (M.H. Beg, J.)",
            "citation": "AIR 1973 SC 569",
            "date": "1972",
            "summary": "Clarified the jurisprudential rationale and scope of Section 52 of the Transfer of Property Act governing transfers of immovable property during pending litigation.",
            "legal_significance": "Explained that Lis Pendens rests not merely on constructive notice, but on public policy necessity that litigants must not overreach the Court by alienating the subject property pendente lite, binding even bona fide purchasers to the decree.",
            "exam_application": "Quote alongside Section 52 TPA when analyzing pendente lite transfers in title disputes.",
            "linked_sections": ["TPA Sec. 52", "Lis Pendens", "Registration"],
            "source_label": "Supreme Court of India Archive",
            "source_url": "https://indiankanoon.org/doc/1240559/",
        },
    ],
    "labour-employment": [
        {
            "id": "jotd-lab-bangalore",
            "case_name": "Bangalore Water Supply & Sewerage Board v. A. Rajappa",
            "bench": "Supreme Court of India (7-Judge Constitution Bench)",
            "citation": "(1978) 2 SCC 213",
            "date": "1978",
            "summary": "Defined the boundary of 'Industry' under Section 2(j) of the Industrial Disputes Act, determining whether charitable, municipal, hospital, and educational undertakings fall within labour protections.",
            "legal_significance": "Formulated the 'Triple Test' for Industry: (1) Systematic activity, (2) Organized by cooperation between employer and employee, (3) For production/distribution of goods or services satisfying human wants—excluding strict sovereign functions only.",
            "exam_application": "Must-cite baseline before analyzing the Industrial Relations Code 2020 definition of 'Industry'.",
            "linked_sections": ["ID Act Sec. 2(j)", "IR Code 2020 Sec. 2(p)", "Triple Test"],
            "source_label": "Supreme Court 7-Judge Archive",
            "source_url": "https://indiankanoon.org/doc/1472053/",
        },
        {
            "id": "jotd-lab-aureliano",
            "case_name": "Aureliano Fernandes v. State of Goa",
            "bench": "Supreme Court of India (A.S. Bopanna & Hima Kohli, JJ.)",
            "citation": "(2024) 1 SCC 632",
            "date": "2023",
            "summary": "Exposed widespread non-constitution of Internal Committees (ICs) across public bodies, ministries, and workplaces a full decade after enactment of the POSH Act, 2013.",
            "legal_significance": "Issued mandatory nationwide directions to all Union/State Ministries, universities, bar councils, and private employers to audit IC constitution, display ICC details prominently, conduct sensitization workshops, and uphold Audi Alteram Partem during inquiries.",
            "exam_application": "Modern enforcement companion to Vishaka (1997) in POSH workplace compliance questions.",
            "linked_sections": ["POSH Act Sec. 4 & 11", "Natural Justice", "Workplace Compliance"],
            "source_label": "Supreme Court of India / Indian Kanoon",
            "source_url": "https://indiankanoon.org/doc/38950634/",
        },
    ],
    "ip-law": [
        {
            "id": "jotd-ip-ebc",
            "case_name": "Eastern Book Company v. D.B. Modak",
            "bench": "Supreme Court of India (B.N. Agrawal & P.P. Naolekar, JJ.)",
            "citation": "(2008) 1 SCC 1",
            "date": "2007",
            "summary": "SCC publisher sued CD-ROM publishers for reproducing copy-edited Supreme Court judgments, paragraph numbering, cross-references, and original headnotes.",
            "legal_significance": "While raw Supreme Court judgments remain government works without copyright (Sec. 52(1)(q)), original copy-editing, headnotes, and internal cross-referencing involving 'skill and judgment' (modicum of creativity beyond pure sweat of the brow) qualify for independent copyright protection.",
            "exam_application": "Defines India's copyright originality threshold alongside CCH Canadian.",
            "linked_sections": ["Copyright Act Sec. 13", "Copyright Act Sec. 52(1)(q)", "Originality"],
            "source_label": "Supreme Court of India Archive",
            "source_url": "https://indiankanoon.org/doc/1490935/",
        },
        {
            "id": "jotd-ip-rameshwari",
            "case_name": "Chancellor, Masters & Scholars of Univ. of Oxford v. Rameshwari Photocopy",
            "bench": "Delhi High Court (Division Bench)",
            "citation": "2016 SCC OnLine Del 6229",
            "date": "2016",
            "summary": "Academic publishers sought to restrain Delhi University and its campus photocopy shop from compiling printed reading course-packs from copyrighted textbooks.",
            "legal_significance": "Interpreted Section 52(1)(i) broadly as an independent educational user right, holding that reproduction of copyrighted material by a teacher or pupil in the course of educational instruction does not constitute infringement regardless of quantitative limits so long as justified by instructional purpose.",
            "exam_application": "Cornerstone authority on Fair Dealing and Access to Knowledge exceptions in India.",
            "linked_sections": ["Copyright Act Sec. 52(1)(i)", "Fair Dealing", "Educational Use"],
            "source_label": "Delhi High Court Official Archive",
            "source_url": "https://indiankanoon.org/doc/52512264/",
        },
    ],
    "tax-law": [
        {
            "id": "jotd-tax-mohit",
            "case_name": "Union of India v. Mohit Minerals Pvt. Ltd.",
            "bench": "Supreme Court of India (3-Judge Bench)",
            "citation": "(2022) 10 SCC 700",
            "date": "2022",
            "summary": "Importers challenged IGST levy on ocean freight under reverse charge on CIF imports and questioned whether GST Council recommendations bind Parliament and States absolutely.",
            "legal_significance": "Held GST Council decisions under Article 279A have persuasive value grounded in cooperative federalism, not mandatory binding legislative command—affirming simultaneous legislative autonomy of Union and States under Article 246A while striking down double taxation on ocean freight.",
            "exam_application": "Core constitutional GST authority linking cooperative federalism with indirect taxation.",
            "linked_sections": ["Arts. 246A & 279A", "IGST Act", "Cooperative Federalism"],
            "source_label": "Supreme Court of India / Indian Kanoon",
            "source_url": "https://indiankanoon.org/doc/177708082/",
        },
        {
            "id": "jotd-tax-dilip",
            "case_name": "Commissioner of Customs (Import) v. Dilip Kumar & Co.",
            "bench": "Supreme Court of India (5-Judge Constitution Bench)",
            "citation": "(2018) 9 SCC 1",
            "date": "2018",
            "summary": "Resolved conflict over how ambiguity in a tax exemption notification should be interpreted—favouring the taxpayer (assessee) or the tax revenue department.",
            "legal_significance": "Taxing statutes must be strictly construed with any ambiguity in charging provisions resolved in favour of the assessee; HOWEVER, an exemption notification is an exception and must be strictly construed in favour of the Revenue (overruling Sun Export).",
            "exam_application": "Classic statutory interpretation principle for Direct and Indirect Tax answers.",
            "linked_sections": ["Strict Construction", "Tax Exemption", "Art. 265"],
            "source_label": "Supreme Court 5-Judge Judgment",
            "source_url": "https://indiankanoon.org/doc/32719344/",
        },
    ],
    "banking-finance-ibc": [
        {
            "id": "jotd-ibc-essar",
            "case_name": "Committee of Creditors of Essar Steel India Ltd. v. Satish Kumar Gupta",
            "bench": "Supreme Court of India (3-Judge Bench)",
            "citation": "(2020) 8 SCC 531",
            "date": "2019",
            "summary": "Addressed NCLAT's interference with CoC-approved resolution distribution between secured financial creditors and operational creditors, plus the mandatory 330-day CIRP timeline.",
            "legal_significance": "Affirmed that the Commercial Wisdom of the CoC is supreme and non-justiciable beyond Sec. 30(2) compliance; equitable treatment does not mandate identical payout percentages; struck down the word 'mandatorily' before 330 days where litigation causes delay.",
            "exam_application": "Mandatory authority for CoC commercial wisdom and Section 53/30(2) IBC analysis.",
            "linked_sections": ["IBC Sec. 30(2)", "IBC Sec. 12", "CoC Wisdom"],
            "source_label": "IBBI Legal Framework — IBC 2016",
            "source_url": "https://ibbi.gov.in/legal-framework/act",
        },
        {
            "id": "jotd-ibc-ghanashyam",
            "case_name": "Ghanashyam Mishra & Sons Pvt. Ltd. v. Edelweiss ARC",
            "bench": "Supreme Court of India (3-Judge Bench)",
            "citation": "(2021) 9 SCC 657",
            "date": "2021",
            "summary": "Determined whether State/Central government tax and statutory demands omitted from an approved resolution plan can be freshly enforced post-CIRP takeover.",
            "legal_significance": "Cemented the 'Clean Slate Doctrine' under Section 31 IBC: once a resolution plan receives NCLT approval, all undecided claims (including statutory/tax dues owed to governments) not forming part of the plan stand permanently extinguished.",
            "exam_application": "Pair with Section 31 IBC when advising successful resolution applicants on legacy liabilities.",
            "linked_sections": ["IBC Sec. 31(1)", "Clean Slate Principle", "Tax Claims"],
            "source_label": "Supreme Court / Indian Kanoon",
            "source_url": "https://indiankanoon.org/doc/144133469/",
        },
    ],
    "cyber-data-privacy": [
        {
            "id": "jotd-cyber-anuradha",
            "case_name": "Anuradha Bhasin v. Union of India",
            "bench": "Supreme Court of India (N.V. Ramana, R. Subhash Reddy & B.R. Gavai, JJ.)",
            "citation": "(2020) 3 SCC 637",
            "date": "2020",
            "summary": "Tested prolonged internet shutdowns and communication blackouts under the Telecom Suspension Rules, 2017 and Section 144 CrPC.",
            "legal_significance": "Declared freedom of expression and trade/commerce through the internet constitutionally protected under Article 19(1)(a) & 19(1)(g). Indefinite suspension is impermissible; every shutdown order must be published, reasoned, reviewed every 7 days, and pass strict proportionality.",
            "exam_application": "Connects digital access rights with Telecom Rules, Section 69A IT Act, and proportionality.",
            "linked_sections": ["Arts. 19(1)(a)/(g)", "IT Act Sec. 69A", "Proportionality"],
            "source_label": "Supreme Court of India / Indian Kanoon",
            "source_url": "https://indiankanoon.org/doc/82461587/",
        },
        {
            "id": "jotd-cyber-arjun",
            "case_name": "Arjun Panditrao Khotkar v. Kailash Kushanrao Gorantyal",
            "bench": "Supreme Court of India (3-Judge Bench)",
            "citation": "(2020) 7 SCC 1",
            "date": "2020",
            "summary": "Clarified conflicting precedents (Anvar P.V. vs Shafhi Mohammad) regarding whether the certificate under Section 65B(4) Evidence Act (now Sec. 63(4) BSA 2023) is mandatory.",
            "legal_significance": "Held that the Section 65B(4) (now Sec. 63 BSA) written certificate is a mandatory condition precedent for admitting secondary electronic records, EXCEPT when the original physical electronic device itself is produced in court (primary evidence).",
            "exam_application": "Direct bridge between Cyber Law digital forensics and BSA 2023 Section 63 admissibility.",
            "linked_sections": ["BSA Sec. 63", "IEA Sec. 65B", "Electronic Evidence"],
            "source_label": "Supreme Court of India Archive",
            "source_url": "https://indiankanoon.org/doc/172125849/",
        },
    ],
    "media-entertainment": [
        {
            "id": "jotd-media-rajagopal",
            "case_name": "R. Rajagopal v. State of Tamil Nadu (Auto Shankar Case)",
            "bench": "Supreme Court of India (B.P. Jeevan Reddy, J.)",
            "citation": "(1994) 6 SCC 632",
            "date": "1994",
            "summary": "Prison authorities attempted to stop a weekly magazine from publishing the serial autobiography of a condemned prisoner detailing corrupt links with officials.",
            "legal_significance": "Established a decisive constitutional shield against State prior restraint of publication. Public officials cannot obtain prior injunctions against critical reporting of public acts, and press cannot be punished for publishing matters based on public records (New York Times v. Sullivan reckless-disregard standard).",
            "exam_application": "Primary authority balancing press freedom, privacy, and defamation injunctions.",
            "linked_sections": ["Constitution Art. 19(1)(a)", "Prior Restraint", "Art. 21 Privacy"],
            "source_label": "Supreme Court of India Archive",
            "source_url": "https://indiankanoon.org/doc/501107/",
        },
        {
            "id": "jotd-media-abbas",
            "case_name": "K.A. Abbas v. Union of India",
            "bench": "Supreme Court of India (5-Judge Constitution Bench)",
            "citation": "(1970) 2 SCC 780",
            "date": "1970",
            "summary": "Filmmaker challenged pre-censorship by the Central Board of Film Certification (CBFC) under the Cinematograph Act, 1952 as violative of Article 19(1)(a).",
            "legal_significance": "Upheld limited prior classification/certification exclusively for motion pictures given cinema's potent audio-visual mass impact compared to print, while requiring clear artistic standards, context-sensitive holistic judging, and speedy appellate safeguards.",
            "exam_application": "Explains why cinema permits CBFC pre-certification while print media bans pre-censorship.",
            "linked_sections": ["Cinematograph Act 1952", "Art. 19(2)", "Film Certification"],
            "source_label": "Supreme Court of India Archive",
            "source_url": "https://indiankanoon.org/doc/1719619/",
        },
    ],
    "health-medical": [
        {
            "id": "jotd-health-jacob",
            "case_name": "Jacob Mathew v. State of Punjab",
            "bench": "Supreme Court of India (3-Judge Bench)",
            "citation": "(2005) 6 SCC 1",
            "date": "2005",
            "summary": "Examined when an unsuccessful medical treatment or oxygen cylinder failure resulting in death triggers criminal prosecution against doctors under negligence provisions.",
            "legal_significance": "Distinguished civil negligence (Bolam standard) from criminal negligence requiring a high 'gross' degree of recklessness; barred routine arrest or prosecution of doctors without first obtaining an independent, credible opinion from a qualified government medical specialist.",
            "exam_application": "Essential criminal-medical safeguard citation alongside BNS Sec. 106.",
            "linked_sections": ["BNS Sec. 106", "Bolam Test", "Criminal Negligence"],
            "source_label": "Supreme Court of India Archive",
            "source_url": "https://indiankanoon.org/doc/871062/",
        },
        {
            "id": "jotd-health-samira",
            "case_name": "Samira Kohli v. Dr. Prabha Manchanda",
            "bench": "Supreme Court of India (B.N. Agrawal & R.V. Raveendran, JJ.)",
            "citation": "(2008) 2 SCC 1",
            "date": "2008",
            "summary": "A patient consented to a diagnostic laparoscopy, but during anaesthesia the surgeon obtained consent from the patient's waiting mother to perform an irreversible abdominal hysterectomy.",
            "legal_significance": "Laid down India's canonical rules of 'Real and Informed Consent': consent for diagnostic procedures does NOT authorize radical surgical organ removal unless an immediate life-threatening emergency makes consent impossible; surrogate consent by a relative is invalid when the adult patient can recover from anaesthesia and decide.",
            "exam_application": "Authoritative civil liability & battery/consent ruling in Medical Law.",
            "linked_sections": ["Informed Consent", "Consumer Act 2019", "Patient Autonomy"],
            "source_label": "Supreme Court of India Archive",
            "source_url": "https://indiankanoon.org/doc/438423/",
        },
    ],
    "international-law": [
        {
            "id": "jotd-intl-vishaka",
            "case_name": "Vishaka v. State of Rajasthan (International Norms Incorporation)",
            "bench": "Supreme Court of India (Verma, CJI)",
            "citation": "(1997) 6 SCC 241",
            "date": "1997",
            "summary": "Addressed how international human rights treaties signed by India (CEDAW) operate domestically when domestic municipal legislation leaves a statutory vacuum.",
            "legal_significance": "Invoking Article 51(c) and Article 253, held that international conventions and norms not inconsistent with Fundamental Rights and in harmony with their spirit must be read into Articles 14, 15, 19, and 21 to enlarge domestic rights protection.",
            "exam_application": "Classic illustration of how Indian courts reconcile Dualism with international human rights treaties.",
            "linked_sections": ["Constitution Art. 51(c)", "Constitution Art. 253", "CEDAW"],
            "source_label": "Supreme Court of India Archive",
            "source_url": "https://indiankanoon.org/doc/1031794/",
        },
        {
            "id": "jotd-intl-nicaragua",
            "case_name": "Military & Paramilitary Activities in and against Nicaragua (Nicaragua v. USA)",
            "bench": "International Court of Justice (Merits)",
            "citation": "ICJ Reports 1986, p. 14",
            "date": "1986",
            "summary": "ICJ examined whether prohibitions on the use of force and non-intervention existed independently as Customary International Law alongside the UN Charter despite a US multilateral treaty reservation.",
            "legal_significance": "Confirmed treaties and customary international law retain parallel independent existence; defined the high 'effective control' attribution test for non-state proxies and ruled that lawful self-defence under Art. 51 requires a prior 'armed attack' satisfying necessity and proportionality.",
            "exam_application": "Foundational ICJ ruling on Customary International Law, Use of Force, and State Responsibility.",
            "linked_sections": ["UN Charter Art. 2(4) & 51", "ICJ Statute Art. 38", "State Attribution"],
            "source_label": "International Court of Justice Official Reports",
            "source_url": "https://www.icj-cij.org/case/70",
        },
    ],
}


# Second interactive Practice Problem per domain + Hint pointers for ALL domains
DOMAIN_SECOND_PROBLEMS: Dict[str, Dict[str, Any]] = {
    "criminal-law": {
        "id": "dlq-crim-2",
        "date": "2026-12-04",
        "topic": "First-Time Theft Restitution & Community Service",
        "scenario": "A 22-year-old university student with zero prior convictions steals a bicycle valued at ₹4,200 out of sudden need, is apprehended the next day, and voluntarily restores the undamaged bicycle to the owner during trial. Which special statutory consequence under BNS 2023 can the Magistrate pass upon conviction?",
        "hint": "Check the Proviso added under Section 303(2) BNS 2023 regarding property value below ₹5,000 and restitution.",
        "options": [
            "Mandatory minimum 3 years rigorous imprisonment without exceptions.",
            "Since value is under ₹5,000, it is a first-time conviction, and property is restored, Section 303(2) Proviso permits punishment with community service, fine, or imprisonment up to 1 year.",
            "Only a Court of Session may sentence low-value theft.",
            "The IPC Sec. 379 community service rule overrides BNS 2023.",
        ],
        "correct_index": 1,
        "explanation": "Section 303(2) Proviso of BNS 2023 introduced community service for first-time offenders stealing property under ₹5,000 upon return or restitution.",
        "applicable_section": "BNS Section 303(2) Proviso",
        "related_act": "BNS 2023",
        "source_label": "India Code • Bharatiya Nyaya Sanhita, 2023",
        "source_url": "https://indiacode.gov.in/server/api/core/bitstreams/8007a80e-259b-429d-9ca4-1a2f474b5000/content",
    },
    "constitutional-law": {
        "id": "dlq-const-2",
        "date": "2026-12-04",
        "topic": "President's Rule (Art. 356) Floor Test Standard",
        "scenario": "Based solely on an opposition press statement and without summoning the Legislative Assembly for a floor test, a Governor recommends dismissing an elected State ministry under Article 356. Following S.R. Bommai v. Union of India (1994), how will the Supreme Court review this Proclamation?",
        "hint": "Recall whether Article 356 Proclamations are immune from judicial review and where majority must be tested.",
        "options": [
            "Completely non-justiciable under Article 74(2).",
            "Subject to judicial review for mala fides or extraneous material; assembly majority must be tested on the floor of the House, not Governor's private chamber assessment.",
            "Valid automatically for 3 years without Parliamentary ratification.",
            "Reviewable solely by the Election Commission.",
        ],
        "correct_index": 1,
        "explanation": "In S.R. Bommai (1994), a 9-judge bench held Art. 356 Proclamations justiciable on objective material and mandated that legislative majority be proved strictly on the Floor of the House.",
        "applicable_section": "Article 356 • S.R. Bommai (1994)",
        "related_act": "Constitution of India",
        "source_label": "Supreme Court Constitution Bench Archive",
        "source_url": "https://indiankanoon.org/doc/60799/",
    },
    "civil-law": {
        "id": "dlq-civil-2",
        "date": "2026-12-04",
        "topic": "Specific Performance Post-2018 Amendment",
        "scenario": "A purchaser signs a valid registered agreement to buy commercial office space and proves continuous readiness and willingness under Section 16(c) Specific Relief Act. The seller refuses delivery and offers cash compensation instead. Post the 2018 SRA Amendment, is specific performance discretionary or mandatory?",
        "hint": "Check the wording shift in Section 10 of the Specific Relief Act, 1963 via the 2018 Amendment.",
        "options": [
            "Purely discretionary whenever money damages exist.",
            "Post-2018 Amendment, Section 10 mandates courts to enforce specific performance subject strictly to statutory bars under Sections 11(2), 14, and 16.",
            "Specific performance applies solely to agricultural leases.",
            "Substituted performance prevents buyers from claiming any relief.",
        ],
        "correct_index": 1,
        "explanation": "The Specific Relief (Amendment) Act, 2018 removed general judicial discretion under Section 10 and made specific performance the general rule rather than an equitable exception.",
        "applicable_section": "Specific Relief Act Secs. 10 & 16",
        "related_act": "Specific Relief Act, 1963",
        "source_label": "India Code • Specific Relief Act, 1963",
        "source_url": "https://www.indiacode.nic.in/handle/123456789/1601",
    },
    "administrative-law": {
        "id": "dlq-admin-2",
        "date": "2026-12-04",
        "topic": "Promissory Estoppel Against State Policy Promises",
        "scenario": "A State government publishes an industrial policy promising 5-year electricity duty exemption to new solar plants. Relying on the representation, a company invests ₹40 crore, after which the government abruptly withdraws the exemption without proving overriding public necessity. Can the company invoke Promissory Estoppel?",
        "hint": "Apply Motilal Padampat Sugar Mills (1979) on detrimental reliance and public-interest exceptions.",
        "options": [
            "Never; equitable estoppel never binds executive departments.",
            "Yes; under Motilal Padampat Sugar Mills, the State is bound by unequivocal promises acted upon to detriment unless it proves overriding public interest making enforcement inequitable.",
            "Only if the Governor countersigns the factory lease.",
            "Yes, even if the promised exemption directly violated an express Parliamentary statutory prohibition.",
        ],
        "correct_index": 1,
        "explanation": "Promissory Estoppel prevents arbitrary governmental reversal where a party altered its position relying on an unequivocal policy representation, barring proven superior public interest or statutory illegality.",
        "applicable_section": "Promissory Estoppel • Motilal Padampat",
        "related_act": "Administrative Law",
        "source_label": "Supreme Court of India Archive",
        "source_url": "https://indiankanoon.org/doc/1240560/",
    },
    "jurisprudence": {
        "id": "dlq-juris-2",
        "date": "2026-12-04",
        "topic": "Corpus & Animus in Legal Possession",
        "scenario": "A shopper picks up a lost diamond ring off the public floor of a large retail shop and hands it temporarily to the store manager to locate the true owner. Years later, no owner claims it. Between the finder and the shop owner, who holds superior possessory right in common law?",
        "hint": "Recall Bridges v. Hawkesworth (1851) vs. South Staffordshire Water Co. v. Sharman (1896) on public-access space vs. embedded/private control.",
        "options": [
            "The shop owner holds prior animus over every lost item dropped in public aisles.",
            "Under Bridges v. Hawkesworth, a shop open to the general public lacked specific prior possessory custody over lost items on the open floor, giving the honest finder superior title against everyone except the true owner.",
            "Both forfeit the ring to local municipal police.",
            "Salmond treats lost rings as incorporeal hereditaments.",
        ],
        "correct_index": 1,
        "explanation": "Bridges v. Hawkesworth illustrates the interplay of Corpus and Animus: an occupier lacks manifest intent to control items accidentally dropped in publicly accessible shop floors (unlike items attached to or beneath private land as in Sharman).",
        "applicable_section": "Salmond on Possession • Finder's Title",
        "related_act": "Jurisprudence",
        "source_label": "Supreme Court Art. 141 & Legal Principles (Minerva Mills)",
        "source_url": "https://indiankanoon.org/doc/1939993/",
    },
    "law-structures": {
        "id": "dlq-struct-2",
        "date": "2026-12-04",
        "topic": "Lok Adalat Award vs Arbitral Challenge Structure",
        "scenario": "After signing a voluntary compromise settlement before a Lok Adalat under the Legal Services Authorities Act, 1987, one party later develops second thoughts and attempts to file a regular civil First Appeal under Section 96 CPC against the Lok Adalat award. Is such an appeal maintainable?",
        "hint": "Check Section 21(2) of the Legal Services Authorities Act, 1987 and State of Punjab v. Jalour Singh.",
        "options": [
            "Yes, Lok Adalat awards carry an automatic First Appeal to the High Court.",
            "No; Section 21(2) makes every Lok Adalat award final, deemed a civil decree, and completely non-appealable before any court (challengeable solely under Arts. 226/227 on fraud/lack of consent).",
            "Yes, within 90 days before a District Magistrate.",
            "Lok Adalat awards require arbitral confirmation under Sec. 34.",
        ],
        "correct_index": 1,
        "explanation": "Under Sec. 21(2) LSA Act and State of Punjab v. Jalour Singh (2008), a Lok Adalat award passes by consent and bars ordinary statutory appeals; only extraordinary Art. 226/227 writ petitions on very limited grounds like fraud lie.",
        "applicable_section": "LSA Act 1987 Sec. 21(2) • ADR Architecture",
        "related_act": "Legal Services Authorities Act, 1987",
        "source_label": "India Code • Legal Services Authorities Act, 1987",
        "source_url": "https://www.indiacode.nic.in/handle/123456789/1908",
    },
    "family-law": {
        "id": "dlq-fam-2",
        "date": "2026-12-04",
        "topic": "Cruelty & Mental Agony Under HMA Sec. 13",
        "scenario": "A spouse repeatedly makes unsubstantiated public allegations of illicit infidelity and files multiple false criminal complaints purely to humiliate the partner at their workplace, causing severe mental trauma. Can this sustain a decree of divorce under Section 13(1)(ia) HMA?",
        "hint": "Apply Samar Ghosh v. Jaya Ghosh (2007) and K. Srinivas Rao on mental cruelty.",
        "options": [
            "No; Section 13(1)(ia) requires proven physical assault.",
            "Yes; sustained reckless character assassination and false criminal prosecutions destroying mutual trust constitute 'mental cruelty' justifying divorce.",
            "Only if the marriage has lasted over 25 years.",
            "False allegations can only be raised under the Special Marriage Act.",
        ],
        "correct_index": 1,
        "explanation": "In Samar Ghosh v. Jaya Ghosh and K. Srinivas Rao v. D.A. Deepa, the Supreme Court clarified that persistent false allegations and vindictive litigation harming reputation amount to mental cruelty.",
        "applicable_section": "HMA Sec. 13(1)(ia) • Samar Ghosh",
        "related_act": "Hindu Marriage Act, 1955",
        "source_label": "India Code • Hindu Marriage Act, 1955",
        "source_url": "https://www.indiacode.nic.in/handle/123456789/1592",
    },
    "property-real-estate": {
        "id": "dlq-prop-2",
        "date": "2026-12-04",
        "topic": "Clog on Equity of Redemption (Sec. 60 TPA)",
        "scenario": "A usufructuary mortgage deed contains a clause stating that if the borrower fails to repay principal within exactly 10 years, the mortgage will automatically convert into an irrevocable absolute sale in the lender's favour. In Year 12, the borrower tenders full principal and seeks redemption. Will the court allow redemption?",
        "hint": "Remember the maxim 'Once a mortgage, always a mortgage' under Section 60 TPA.",
        "options": [
            "No; contractual foreclosure clauses permanently kill redemption rights.",
            "Yes; under Section 60 TPA (and Stanley v. Wilde / Murarilal), any stipulation barring or converting a mortgage into an irredeemable sale upon default is void as a 'clog on the equity of redemption'.",
            "Redemption applies solely to equitable mortgages by deposit of title deeds.",
            "Borrowers lose redemption rights automatically after 5 years.",
        ],
        "correct_index": 1,
        "explanation": "Section 60 confers an indefeasible statutory right of redemption exercisable at any time after principal becomes due until extinguished by act of parties post-mortgage or a court foreclosure decree.",
        "applicable_section": "Transfer of Property Act Sec. 60",
        "related_act": "Transfer of Property Act, 1882",
        "source_label": "India Code • Transfer of Property Act, 1882",
        "source_url": "https://www.indiacode.nic.in/handle/123456789/2338",
    },
    "labour-employment": {
        "id": "dlq-lab-2",
        "date": "2026-12-04",
        "topic": "Retrenchment Safeguard Compliance (Sec. 25F ID Act)",
        "scenario": "A manufacturing factory terminates 12 permanent machinists who worked continuously for 4 years to cut overhead costs, offering neither one month's prior written notice/wages nor retrenchment compensation on the date of termination. What is the legal effect of violating mandatory preconditions?",
        "hint": "Check Section 25F ID Act / Section 70 Industrial Relations Code consequences in Anoop Sharma.",
        "options": [
            "Termination remains valid; workers may sue solely for ₹1,000 penalty.",
            "Compliance with notice/pay and retrenchment compensation (15 days average pay per completed year) is a mandatory condition precedent; failure renders retrenchment void ab initio.",
            "Factories under 500 workers are completely exempt from notice.",
            "Compensation can be withheld indefinitely without labour court sanction.",
        ],
        "correct_index": 1,
        "explanation": "Payment of notice wages and statutory retrenchment compensation concurrently at termination is a mandatory condition precedent (Anoop Sharma v. Public Health Division).",
        "applicable_section": "ID Act Sec. 25F / IR Code Sec. 70",
        "related_act": "Industrial Relations Code, 2020",
        "source_label": "India Code • Industrial Relations Code, 2020",
        "source_url": "https://www.indiacode.nic.in/handle/123456789/15982",
    },
    "ip-law": {
        "id": "dlq-ip-2",
        "date": "2026-12-04",
        "topic": "Compulsory Licensing Standard (Sec. 84 Patents Act)",
        "scenario": "Five years after a foreign pharmaceutical patent is granted in India for a life-saving cancer drug, the patentee supplies less than 2% of domestic patient demand and prices it at ₹2.8 lakh per month, prompting an Indian generic maker to apply for a compulsory license after failing reasonable voluntary license talks. Which statutory ground supports grant?",
        "hint": "Look at all three disjunctive grounds under Section 84(1)(a)-(c) of the Patents Act, 1970.",
        "options": [
            "Compulsory licenses cannot be granted until 20 years expire.",
            "Under Section 84(1) Patents Act (as applied in Bayer Corp. v. Natco Pharma), after 3 years any interested party can obtain a compulsory license if reasonable public requirements are unmet OR the invention is unavailable at a reasonably affordable price.",
            "Foreign patentees are immune from compulsory licenses under TRIPS.",
            "Only the Supreme Court may grant compulsory licenses.",
        ],
        "correct_index": 1,
        "explanation": "Bayer v. Natco (Bom HC / IPAB) upheld India's first compulsory license under Section 84 where the drug reached <2% of patients and exceeded affordable pricing, consistent with TRIPS Article 31.",
        "applicable_section": "Patents Act Sec. 84 • Bayer v. Natco",
        "related_act": "Patents Act, 1970",
        "source_label": "India Code • The Patents Act, 1970",
        "source_url": "https://www.indiacode.nic.in/handle/123456789/1392",
    },
    "tax-law": {
        "id": "dlq-tax-2",
        "date": "2026-12-04",
        "topic": "Reassessment Notice Safeguards (Sec. 148A Income Tax)",
        "scenario": "An Assessing Officer issues a reassessment notice reopening an assessee's completed income tax return for 4 years earlier without conducting the prior inquiry or granting the mandatory show-cause opportunity under Section 148A of the Income Tax Act. Is the reassessment notice sustainable?",
        "hint": "Examine the mandatory post-Finance Act 2021 procedure in Section 148A and Union of India v. Ashish Agarwal.",
        "options": [
            "Yes, Section 148A procedures are purely optional directory memos.",
            "No; post-2021 Finance Act reforms, prior inquiry, show-cause opportunity (Sec. 148A(b)), consideration of reply, and a reasoned Sec. 148A(d) order with higher approval are mandatory preconditions before issuing a Sec. 148 notice.",
            "Reopening notices can be issued verbally without limitation.",
            "Assessees must pay 100% disputed tax before questioning notice jurisdiction.",
        ],
        "correct_index": 1,
        "explanation": "Section 148A introduced statutory natural justice safeguards before reopening assessments; bypassing the mandatory show-cause hearing and reasoned order renders the Sec. 148 notice vulnerable to Article 226 quashing.",
        "applicable_section": "Income Tax Act Secs. 148 & 148A",
        "related_act": "Income Tax Act, 1961",
        "source_label": "India Code • Income-tax Act, 1961",
        "source_url": "https://www.indiacode.nic.in/handle/123456789/2435",
    },
    "banking-finance-ibc": {
        "id": "dlq-ibc-2",
        "date": "2026-12-04",
        "topic": "Operational Creditor Dispute Bar (Mobilox Test)",
        "scenario": "A logistics vendor files a Section 9 IBC insolvency application against a buyer over ₹1.2 crore unpaid freight. Three months BEFORE receiving the Section 8 demand notice, the buyer had already sent formal emails disputing damaged cargo and withholding payment. Should NCLT admit Section 9 CIRP?",
        "hint": "Apply Mobilox Innovations Pvt. Ltd. v. Kirusa Software (2018) regarding 'pre-existing dispute'.",
        "options": [
            "Yes, NCLT acts as a summary debt recovery court and ignores cargo emails.",
            "No; under Mobilox Innovations, once a plausible, genuine pre-existing dispute (neither patently feeble nor an unsupported assertion) predating the Section 8 demand notice is shown, NCLT MUST reject the Section 9 application.",
            "Yes, unless a High Court decree already resolved the cargo claim.",
            "Operational creditors do not require absence of dispute under Sec. 9.",
        ],
        "correct_index": 1,
        "explanation": "IBC cannot be misused as a coercive recovery tool against solvent companies over genuine commercial disputes: pre-existing dispute prior to Section 8 demand notice requires rejection of Section 9 CIRP.",
        "applicable_section": "IBC Secs. 8 & 9 • Mobilox Innovations",
        "related_act": "Insolvency & Bankruptcy Code, 2016",
        "source_label": "IBBI Legal Framework • IBC 2016",
        "source_url": "https://ibbi.gov.in/legal-framework/act",
    },
    "cyber-data-privacy": {
        "id": "dlq-cyber-2",
        "date": "2026-12-04",
        "topic": "Intermediary Due Diligence & Loss of Safe Harbour",
        "scenario": "A social media platform alters user-uploaded financial advice videos via automated monetization algorithms, adds misleading promotional titles, and refuses to respond to a duly served High Court takedown order for 45 days. Can the platform still claim Section 79(1) IT Act Safe Harbour?",
        "hint": "Check both passive-conduit neutrality (Sec. 79(2)) and compliance with Court orders (Sec. 79(3)(b)).",
        "options": [
            "Yes, Section 79 provides unconditional permanent immunity.",
            "No; Section 79 fails on two grounds—actively initiating/modifying content breaks passive intermediary neutrality under Sec. 79(2), and failing to act expeditiously on a Court takedown order forfeits immunity under Sec. 79(3)(b).",
            "Only telecom ISPs fall under Section 79.",
            "Section 79 was repealed by the DPDP Act 2023.",
        ],
        "correct_index": 1,
        "explanation": "Safe harbour under Section 79 is strictly conditional: platforms must function neutrally without initiating or modifying transmissions and must comply expeditiously with court orders or notified due diligence rules.",
        "applicable_section": "IT Act Sec. 79(2)-(3) & IT Rules 2021",
        "related_act": "Information Technology Act, 2000",
        "source_label": "India Code • Information Technology Act, 2000",
        "source_url": "https://www.indiacode.nic.in/handle/123456789/1999",
    },
    "media-entertainment": {
        "id": "dlq-media-2",
        "date": "2026-12-04",
        "topic": "Truth & Good Faith in Criminal Contempt",
        "scenario": "An investigative newspaper publishes audited court administrative procurement documents revealing irregularity by a judicial clerk, strictly accompanied by genuine affidavits and public-interest verification without scandalizing adjudicatory fairness. Under the 2006 Amendment to the Contempt of Courts Act, 1971, what statutory defence applies?",
        "hint": "Examine Section 13(b) added by the Contempt of Courts (Amendment) Act, 2006.",
        "options": [
            "Truth can never be raised as a defence in contempt proceedings.",
            "Section 13(b) allows Courts to permit justification by truth as a valid defence if satisfied it is in public interest and the request is bona fide.",
            "Journalists hold blanket statutory immunity from all contempt actions.",
            "Only Parliament may try newspaper contempt.",
        ],
        "correct_index": 1,
        "explanation": "Section 13(b) Contempt of Courts Act permits truth as a defence in contempt proceedings when invoked bona fide and in public interest (applied in Indirect Tax Practitioners Association v. R.K. Jain).",
        "applicable_section": "Contempt of Courts Act Sec. 13(b)",
        "related_act": "Contempt of Courts Act, 1971",
        "source_label": "India Code • Contempt of Courts Act, 1971",
        "source_url": "https://www.indiacode.nic.in/handle/123456789/1628",
    },
    "health-medical": {
        "id": "dlq-health-2",
        "date": "2026-12-04",
        "topic": "Emergency Care Duty of Private Hospitals",
        "scenario": "A road-accident victim bleeding profusely is brought to a private hospital emergency room, which refuses immediate life-saving stabilization demanding prior police FIR registration and a ₹1,00,000 advance deposit. What binding constitutional principle governs all hospitals?",
        "hint": "Recall Pt. Parmanand Katara v. Union of India (1989) under Article 21 Right to Life.",
        "options": [
            "Private hospitals hold zero legal duty toward unregistered accident victims.",
            "Under Pt. Parmanand Katara (1989), preservation of human life is paramount under Article 21; every hospital and doctor—public or private—must provide immediate emergency stabilization without delaying for police/legal formalities.",
            "Doctors must wait until a Magistrate signs a medical-legal form.",
            "Only Army hospitals owe emergency stabilization duties.",
        ],
        "correct_index": 1,
        "explanation": "Parmanand Katara affirmed that saving life precedes procedural police formalities, reinforced by the Clinical Establishments Act and Motor Vehicles Act Golden Hour emergency provisions.",
        "applicable_section": "Art. 21 • Pt. Parmanand Katara (1989)",
        "related_act": "Health & Medical Law",
        "source_label": "Pt. Parmanand Katara v. Union of India (1989) — SC Judgment",
        "source_url": "https://indiankanoon.org/doc/498126/",
    },
    "international-law": {
        "id": "dlq-intl-2",
        "date": "2026-12-04",
        "topic": "Diplomatic Bag & Embassy Inviolability (VCDR 1961)",
        "scenario": "Suspecting smuggling, local customs authorities of a receiving State forcibly enter a foreign embassy chancery without the Ambassador's consent and slice open a sealed diplomatic pouch marked with visible external diplomatic seals. Which provisions of the Vienna Convention on Diplomatic Relations, 1961 are violated?",
        "hint": "Inspect Articles 22 (Premises Inviolability) and 27(3) (Diplomatic Bag) of VCDR 1961.",
        "options": [
            "None; customs rules override diplomatic immunity automatically.",
            "Breaches both Article 22 (inviolability of mission premises—receiving agents cannot enter without consent of Head of Mission) and Article 27(3) ('The diplomatic bag shall not be opened or detained').",
            "Only breaches WTO tariff rules.",
            "Valid if approved by municipal traffic police.",
        ],
        "correct_index": 1,
        "explanation": "Under Articles 22 and 27 VCDR 1961 (upheld by the ICJ in Tehran Hostages), mission premises and diplomatic bags enjoy absolute inviolability; the only lawful remedy for abuse is declaring diplomats persona non grata (Art. 9).",
        "applicable_section": "VCDR 1961 Articles 9, 22 & 27",
        "related_act": "Vienna Convention on Diplomatic Relations, 1961",
        "source_label": "UN Treaty Collection • VCDR 1961",
        "source_url": "https://legal.un.org/ilc/texts/instruments/english/conventions/9_1_1961.pdf",
    },
}


# Structured Library Volumes for the 15 Non-Criminal Domains (kept separate from Criminal Law Folder)
LIBRARY_DOMAIN_FOLDERS: List[Dict[str, Any]] = [
    {
        "domain_id": "constitutional-law",
        "folder_title": "Constitutional Law",
        "accent": "purple",
        "description": "Supreme constitutional charter, Fundamental Rights, Directive Principles, Federalism & Emergency provisions.",
        "source_label": "Legislative Dept., Ministry of Law & Justice",
        "source_url": "https://legislative.gov.in/constitution-of-india/",
        "volumes": [
            {
                "id": "const-1950",
                "short_name": "Constitution of India",
                "full_name": "The Constitution of India, 1950",
                "year": 1950,
                "status": "Supreme Law",
                "official_url": "https://legislative.gov.in/constitution-of-india/",
                "summary": "Supreme grundnorm establishing Fundamental Rights (Part III), DPSPs (Part IV), Union & State Executive/Judiciary, Schedule VII Federal Lists, and Amendment Procedure (Art. 368).",
                "key_provisions": [
                    {
                        "ref": "Article 13",
                        "title": "Laws inconsistent with Fundamental Rights",
                        "text": "All laws in force in India immediately before commencement of this Constitution, insofar as they are inconsistent with Part III, shall to the extent of inconsistency be void. The State shall not make any law taking away or abridging Part III rights."
                    },
                    {
                        "ref": "Article 14",
                        "title": "Equality before law",
                        "text": "The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India."
                    },
                    {
                        "ref": "Article 19(1)(a)",
                        "title": "Freedom of speech and expression",
                        "text": "All citizens shall have the right to freedom of speech and expression, subject to reasonable restrictions under Article 19(2) on eight enumerated grounds."
                    },
                    {
                        "ref": "Article 21",
                        "title": "Protection of life and personal liberty",
                        "text": "No person shall be deprived of his life or personal liberty except according to procedure established by law (fair, just, and reasonable under Maneka Gandhi)."
                    },
                    {
                        "ref": "Article 32 & 226",
                        "title": "Constitutional Writ Remedies",
                        "text": "Empowers the Supreme Court (Art. 32) and High Courts (Art. 226) to issue Habeas Corpus, Mandamus, Prohibition, Quo Warranto, and Certiorari writs."
                    }
                ]
            },
            {
                "id": "const-federalism-emergency",
                "short_name": "Federalism & Emergency",
                "full_name": "Legislative Relations, Federalism & Emergency Provisions",
                "year": 1950,
                "status": "Constitutional Framework",
                "official_url": "https://legislative.gov.in/constitution-of-india/",
                "summary": "A focused guide to Union–State legislative relations, the distribution of powers, and the Constitution’s separate national, State, and financial emergency frameworks. Check the consolidated Constitution and current judgments when studying their operation.",
                "key_provisions": [
                    {
                        "ref": "Articles 245–254",
                        "title": "Legislative relations",
                        "text": "Articles 245–254 set out the territorial reach and distribution of legislative power, including the Union, State and Concurrent Lists and rules for repugnancy on concurrent subjects."
                    },
                    {
                        "ref": "Seventh Schedule",
                        "title": "Union, State and Concurrent Lists",
                        "text": "The Seventh Schedule groups legislative subjects into Union, State and Concurrent Lists; Article 246 allocates Parliament and State Legislature competence across those lists."
                    },
                    {
                        "ref": "Articles 352, 356 & 360",
                        "title": "Distinct emergency provisions",
                        "text": "The Constitution provides separate frameworks for a national emergency, failure of constitutional machinery in a State, and a financial emergency. Their grounds and procedures should be studied separately."
                    }
                ]
            }
        ]
    },
    {
        "domain_id": "civil-law",
        "folder_title": "Civil Law",
        "accent": "sky",
        "description": "Civil procedure, commercial agreements, specific performance, limitation periods, and tortious remedies.",
        "source_label": "India Code — Code of Civil Procedure, 1908",
        "source_url": "https://www.indiacode.nic.in/handle/123456789/2191",
        "volumes": [
            {
                "id": "cpc-1908",
                "short_name": "CPC 1908",
                "full_name": "Code of Civil Procedure, 1908",
                "year": 1908,
                "status": "In Force",
                "official_url": "https://www.indiacode.nic.in/handle/123456789/2191",
                "summary": "Governs civil court jurisdiction (Sec. 9), Res Judicata (Sec. 11), pleadings (Orders VI-VIII), temporary injunctions (Order XXXIX), appeals, and decree execution.",
                "key_provisions": [
                    {
                        "ref": "Section 9",
                        "title": "Courts to try all civil suits unless barred",
                        "text": "The Courts shall have jurisdiction to try all suits of a civil nature excepting suits of which their cognizance is either expressly or impliedly barred."
                    },
                    {
                        "ref": "Section 11",
                        "title": "Res Judicata",
                        "text": "No Court shall try any suit or issue in which the matter directly and substantially in issue has been heard and finally decided by a competent former court between the same parties."
                    },
                    {
                        "ref": "Order XXXIX Rules 1-2",
                        "title": "Temporary Injunctions",
                        "text": "Empowers Civil Courts to grant interim protection upon satisfying the trinity test: Prima Facie Case, Balance of Convenience, and Irreparable Injury."
                    }
                ]
            },
            {
                "id": "ica-1872",
                "short_name": "Contract Act 1872",
                "full_name": "Indian Contract Act, 1872",
                "year": 1872,
                "status": "In Force",
                "official_url": "https://www.indiacode.nic.in/handle/123456789/2182",
                "summary": "Foundational statute defining proposal, acceptance, consideration, free consent (Secs. 13-22), void agreements, frustration (Sec. 56), damages (Secs. 73-74), indemnity, guarantee, bailment, and agency.",
                "key_provisions": [
                    {
                        "ref": "Section 10",
                        "title": "What agreements are contracts",
                        "text": "All agreements are contracts if made by free consent of competent parties, for lawful consideration and lawful object, and not expressly declared void."
                    },
                    {
                        "ref": "Section 56",
                        "title": "Agreement to do impossible act (Frustration)",
                        "text": "A contract to do an act which, after the contract is made, becomes impossible or unlawful by reason of an event the promisor could not prevent, becomes void."
                    },
                    {
                        "ref": "Section 73",
                        "title": "Compensation for loss or damage caused by breach",
                        "text": "Recoverable compensation covers natural loss or contemplated special loss, excluding remote and indirect damage, subject to duty of mitigation."
                    }
                ]
            },
            {
                "id": "sra-1963",
                "short_name": "Specific Relief Act 1963",
                "full_name": "Specific Relief Act, 1963 (Amended 2018)",
                "year": 1963,
                "status": "In Force",
                "official_url": "https://www.indiacode.nic.in/handle/123456789/1601",
                "summary": "Provides equitable civil remedies including recovery of possession, mandatory specific performance of contracts (2018 Amendment), injunctions, and declaratory decrees.",
                "key_provisions": [
                    {
                        "ref": "Section 10 (Amended 2018)",
                        "title": "Specific performance in respect of contracts",
                        "text": "The specific performance of a contract shall be enforced by the court subject to the provisions contained in Sections 11(2), 14, and 16."
                    },
                    {
                        "ref": "Section 20A",
                        "title": "Special provisions for infrastructure projects",
                        "text": "Prohibits granting civil injunctions in specified infrastructure project suits if doing so would impede or delay progress/completion of the project."
                    }
                ]
            },
            {
                "id": "limitation-act-1963",
                "short_name": "Limitation Act 1963",
                "full_name": "The Limitation Act, 1963",
                "year": 1963,
                "status": "In Force",
                "official_url": "https://indiacode.gov.in/server/api/core/bitstreams/8c2f3bc0-5daf-4d11-971f-ad5f9b78b74b/content",
                "summary": "A practical companion to the CPC covering prescribed periods, computation of time, exclusion of time, and the effect of limitation on suits, appeals, and applications.",
                "key_provisions": [
                    {
                        "ref": "Section 3",
                        "title": "Bar of limitation",
                        "text": "Courts must dismiss suits, appeals, and applications filed after the prescribed limitation period, subject to provisions of the Act."
                    },
                    {
                        "ref": "Section 5",
                        "title": "Extension in certain cases",
                        "text": "Section 5 permits delay to be condoned for certain appeals and applications on sufficient cause; it does not extend the prescribed period for suits."
                    },
                    {
                        "ref": "Sections 12–14",
                        "title": "Computation and exclusion of time",
                        "text": "The Act provides rules for excluding specified periods, including time spent bona fide in proceedings before a court without jurisdiction."
                    }
                ]
            }
        ]
    },
    {
        "domain_id": "administrative-law",
        "folder_title": "Administrative Law",
        "accent": "indigo",
        "description": "Principles of natural justice, administrative rule-making limits, Ombudsman/Lokpal, and Tribunal accountability.",
        "source_label": "India Code — Lokpal and Lokayuktas Act, 2013",
        "source_url": "https://www.indiacode.nic.in/handle/123456789/2130",
        "volumes": [
            {
                "id": "lokpal-2013",
                "short_name": "Lokpal Act 2013",
                "full_name": "Lokpal and Lokayuktas Act, 2013",
                "year": 2013,
                "status": "In Force",
                "official_url": "https://www.indiacode.nic.in/handle/123456789/2130",
                "summary": "Establishes independent anti-corruption Ombudsman mechanisms (Lokpal at Union, Lokayuktas in States) to inquire into allegations against public functionaries.",
                "key_provisions": [
                    {
                        "ref": "Principle I",
                        "title": "Audi Alteram Partem & Reasoned Decisions",
                        "text": "No administrative decision entailing adverse civil consequences may pass without prior notice, fair disclosure of material, hearing opportunity, and recorded reasons."
                    },
                    {
                        "ref": "Principle II",
                        "title": "Nemo Judex in Causa Sua",
                        "text": "Adjudicators and selection boards must be free from pecuniary, personal, or official bias tested via real likelihood of bias."
                    }
                ]
            },
            {
                "id": "administrative-tribunals-act-1985",
                "short_name": "Administrative Tribunals Act",
                "full_name": "Administrative Tribunals Act, 1985",
                "year": 1985,
                "status": "In Force",
                "official_url": "https://indiacode.gov.in/server/api/core/bitstreams/bb38f33e-9219-47d2-b593-37ae4840cd0b/content",
                "summary": "A forum-focused module on the establishment, jurisdiction, procedure, and review of administrative tribunals, using the Central Administrative Tribunal as the statutory example.",
                "key_provisions": [
                    {
                        "ref": "Sections 4–5",
                        "title": "Establishment and benches",
                        "text": "The Act provides for establishing administrative tribunals and their benches, composition, and appointment framework."
                    },
                    {
                        "ref": "Section 14",
                        "title": "Central Administrative Tribunal jurisdiction",
                        "text": "Section 14 defines the Central Administrative Tribunal’s jurisdiction over specified service matters concerning covered public services and posts."
                    },
                    {
                        "ref": "Sections 19–22",
                        "title": "Applications and procedure",
                        "text": "The Act sets out how applications are made, relevant limitation and exhaustion rules, and the tribunal’s procedure and powers."
                    }
                ]
            }
        ]
    },
    {
        "domain_id": "jurisprudence",
        "folder_title": "Jurisprudence",
        "accent": "fuchsia",
        "description": "Canonical texts on Analytical Positivism, Natural Law, Hohfeldian Jural Relations, and Precedent Theory.",
        "source_label": "Supreme Court Art. 141 — Bengal Immunity & Minerva Mills",
        "source_url": "https://indiankanoon.org/doc/1939993/",
        "volumes": [
            {
                "id": "juris-canon",
                "short_name": "Jurisprudential Canons",
                "full_name": "Analytical & Constitutional Jurisprudence Compendium",
                "year": 1950,
                "status": "Academic Reference",
                "official_url": "https://indiankanoon.org/doc/1305415/",
                "summary": "Synthesizes Austin, H.L.A. Hart (Primary/Secondary Rules), Kelsen (Grundnorm), Roscoe Pound (Social Engineering), Hohfeldian Correlatives, and Article 141 Precedent.",
                "key_provisions": [
                    {
                        "ref": "Hohfeld Table",
                        "title": "Jural Correlatives",
                        "text": "Right ↔ Duty | Privilege (Liberty) ↔ No-right | Power ↔ Liability | Immunity ↔ Disability."
                    },
                    {
                        "ref": "Article 141",
                        "title": "Binding Precedent (Stare Decisis)",
                        "text": "The law declared by the Supreme Court (ratio decidendi) shall be binding on all courts within the territory of India (Bengal Immunity, 1955)."
                    }
                ]
            },
            {
                "id": "juris-interpretation-precedent",
                "short_name": "Interpretation & Precedent",
                "full_name": "Legal Interpretation and Judicial Precedent",
                "year": 1950,
                "status": "Academic Module",
                "official_url": "https://legislative.gov.in/constitution-of-india/",
                "summary": "A study module on reading legal texts, identifying a judgment’s binding rule, and tracing how precedent fits into India’s constitutional court structure.",
                "key_provisions": [
                    {
                        "ref": "Article 141",
                        "title": "Binding precedent",
                        "text": "The law declared by the Supreme Court is binding on all courts within the territory of India."
                    },
                    {
                        "ref": "Ratio decidendi",
                        "title": "Identifying the rule of a case",
                        "text": "A case note should identify the legal rule necessary to the decision, the material facts, and how later courts have treated that rule."
                    },
                    {
                        "ref": "Interpretive methods",
                        "title": "Text, context and purpose",
                        "text": "Compare textual, contextual, and purposive readings of a provision; explain which words and statutory setting support the interpretation."
                    }
                ]
            }
        ]
    },
    {
        "domain_id": "law-structures",
        "folder_title": "Various Law Structures",
        "accent": "emerald",
        "description": "Indian Unified Judicial Hierarchy, Statutory Tribunals, Legal Services / Lok Adalats & Mediation Act 2023.",
        "source_label": "India Code — Legal Services Authorities & ADR Statutes",
        "source_url": "https://www.indiacode.nic.in/handle/123456789/1908",
        "volumes": [
            {
                "id": "mediation-2023",
                "short_name": "Mediation Act 2023",
                "full_name": "The Mediation Act, 2023",
                "year": 2023,
                "status": "In Force",
                "official_url": "https://www.indiacode.nic.in/handle/123456789/2157",
                "summary": "Codifies institutional, court-annexed, online, and community mediation across India, creating the Mediation Council of India and enforcing mediated settlements like decrees.",
                "key_provisions": [
                    {
                        "ref": "Section 27",
                        "title": "Enforcement of Mediated Settlement Agreement",
                        "text": "A mediated settlement agreement signed by parties and authenticated by the mediator is final, binding, and enforceable in the same manner as a judgment or decree of a court."
                    },
                    {
                        "ref": "Section 18",
                        "title": "Time-Limit for Mediation Completion",
                        "text": "Mediation proceedings shall be completed within 120 days from first appearance, extendable by parties up to a further 60 days."
                    }
                ]
            },
            {
                "id": "arbitration-1996",
                "short_name": "Arbitration Act 1996",
                "full_name": "Arbitration and Conciliation Act, 1996",
                "year": 1996,
                "status": "In Force",
                "official_url": "https://www.indiacode.nic.in/handle/123456789/1978",
                "summary": "Governs domestic arbitration, international commercial arbitration, interim court measures (Sec. 9), Kompetenz-Kompetenz (Sec. 16), and narrow award setting-aside (Sec. 34).",
                "key_provisions": [
                    {
                        "ref": "Section 16",
                        "title": "Competence of Arbitral Tribunal (Kompetenz-Kompetenz)",
                        "text": "The arbitral tribunal may rule on its own jurisdiction, including any objections with respect to existence or validity of the arbitration agreement."
                    },
                    {
                        "ref": "Section 34",
                        "title": "Application for setting aside arbitral award",
                        "text": "Courts do NOT sit in appellate review over merits; awards may only be set aside on narrow statutory grounds such as incapacity, invalid agreement, natural justice violation, or patent illegality (domestic)."
                    }
                ]
            },
            {
                "id": "legal-services-lok-adalats-1987",
                "short_name": "Legal Services & Lok Adalats",
                "full_name": "Legal Services Authorities Act, 1987",
                "year": 1987,
                "status": "In Force",
                "official_url": "https://indiacode.gov.in/server/api/core/bitstreams/b411dce1-4e3c-41ce-8d19-3fb1f2e735a3/content",
                "summary": "A practical guide to the statutory legal-services authority network, eligibility for legal services, and the role and effect of Lok Adalat awards.",
                "key_provisions": [
                    {
                        "ref": "Sections 3–11B",
                        "title": "Legal services authority network",
                        "text": "The Act establishes national, State, High Court, district, and taluk-level legal services authorities and committees with defined functions."
                    },
                    {
                        "ref": "Sections 12–13",
                        "title": "Criteria and entitlement",
                        "text": "These sections set out categories eligible for legal services and the authority’s decision on entitlement."
                    },
                    {
                        "ref": "Section 21",
                        "title": "Lok Adalat award",
                        "text": "The Act sets out the effect of an award made by a Lok Adalat and its treatment as a decree of a civil court."
                    }
                ]
            }
        ]
    },
    {
        "domain_id": "family-law",
        "folder_title": "Family Law",
        "accent": "rose",
        "description": "Matrimonial statutes, Hindu Coparcenary Succession, Special Marriage Act, Adoption & Maintenance.",
        "source_label": "India Code — Hindu Marriage Act & Family Statutes",
        "source_url": "https://www.indiacode.nic.in/handle/123456789/1592",
        "volumes": [
            {
                "id": "hma-1955",
                "short_name": "HMA 1955",
                "full_name": "Hindu Marriage Act, 1955",
                "year": 1955,
                "status": "In Force",
                "official_url": "https://www.indiacode.nic.in/handle/123456789/1592",
                "summary": "Regulates conditions for valid marriage (Sec. 5), restitution of conjugal rights (Sec. 9), judicial separation, nullity (Secs. 11-12), fault/mutual consent divorce (Secs. 13-13B), and maintenance.",
                "key_provisions": [
                    {
                        "ref": "Section 13(1)",
                        "title": "Fault Grounds of Divorce",
                        "text": "Includes adultery, cruelty (physical or mental per Samar Ghosh), desertion for continuous 2 years, conversion, unsoundness of mind, and renunciation."
                    },
                    {
                        "ref": "Section 16(3)",
                        "title": "Legitimacy & Property Rights of Children of Void Marriages",
                        "text": "Conferred statutory legitimacy on children of void/voidable marriages; entitled to parents' separate and notional partition share (Revanasiddappa, 2023)."
                    }
                ]
            },
            {
                "id": "hsa-1956",
                "short_name": "HSA 1956",
                "full_name": "Hindu Succession Act, 1956 (2005 Amendment)",
                "year": 1956,
                "status": "In Force",
                "official_url": "https://www.indiacode.nic.in/handle/123456789/1630",
                "summary": "Codifies intestate succession among Hindus, equal birthright coparcenary for daughters (Sec. 6), and absolute property rights of women (Sec. 14).",
                "key_provisions": [
                    {
                        "ref": "Section 6",
                        "title": "Devolution of interest in coparcenary property",
                        "text": "The daughter of a coparcener shall by birth become a coparcener in her own right in the same manner as the son, irrespective of whether father was alive on 9.9.2005 (Vineeta Sharma)."
                    },
                    {
                        "ref": "Section 14(1)",
                        "title": "Property of a female Hindu to be her absolute property",
                        "text": "Any property possessed by a female Hindu shall be held by her as full owner thereof and not as a limited owner."
                    }
                ]
            },
            {
                "id": "special-marriage-act-1954",
                "short_name": "Special Marriage Act",
                "full_name": "The Special Marriage Act, 1954",
                "year": 1954,
                "status": "In Force",
                "official_url": "https://indiacode.gov.in/server/api/core/bitstreams/ec3f21c1-cdda-4c2f-a290-f877dab8b380/content",
                "summary": "A separate volume on civil solemnization and registration of marriages under the Special Marriage Act, with a map of the statutory process and its consequences.",
                "key_provisions": [
                    {
                        "ref": "Section 4",
                        "title": "Conditions for solemnization",
                        "text": "Section 4 lists the conditions for solemnizing a marriage under this Act; study each condition from the current consolidated text."
                    },
                    {
                        "ref": "Sections 5–8",
                        "title": "Notice and objections",
                        "text": "These sections cover notice of an intended marriage, the marriage notice book, objections, and the Marriage Officer’s inquiry process."
                    },
                    {
                        "ref": "Sections 13 & 21",
                        "title": "Certificate and succession",
                        "text": "Section 13 addresses the marriage certificate; Section 21 addresses succession to property, subject to the Act’s related provisions."
                    }
                ]
            }
        ]
    },
    {
        "domain_id": "property-real-estate",
        "folder_title": "Property & Real Estate Law",
        "accent": "amber",
        "description": "Inter vivos conveyancing, mortgages, leases, Lis Pendens, Registration, and RERA housing accountability.",
        "source_label": "India Code — Transfer of Property Act & RERA",
        "source_url": "https://www.indiacode.nic.in/handle/123456789/2338",
        "volumes": [
            {
                "id": "tpa-1882",
                "short_name": "TPA 1882",
                "full_name": "Transfer of Property Act, 1882",
                "year": 1882,
                "status": "In Force",
                "official_url": "https://www.indiacode.nic.in/handle/123456789/2338",
                "summary": "Governs transfers between living persons: Rule Against Perpetuity (Sec. 14), Ostensible Owner (Sec. 41), Lis Pendens (Sec. 52), Part Performance (Sec. 53A), Sales (Sec. 54), Mortgages (Sec. 58), and Leases (Sec. 105).",
                "key_provisions": [
                    {
                        "ref": "Section 52",
                        "title": "Transfer of property pending suit (Lis Pendens)",
                        "text": "Property directly in issue in a pending non-collusive suit cannot be transferred to affect any party's rights under the eventual decree."
                    },
                    {
                        "ref": "Section 54 & 60",
                        "title": "Sale Registration & Equity of Redemption",
                        "text": "Immovable property ≥₹100 transfers only via registered instrument (Suraj Lamp); mortgagors possess an inextinguishable right of redemption."
                    }
                ]
            },
            {
                "id": "rera-2016",
                "short_name": "RERA 2016",
                "full_name": "Real Estate (Regulation and Development) Act, 2016",
                "year": 2016,
                "status": "In Force",
                "official_url": "https://www.indiacode.nic.in/handle/123456789/2159",
                "summary": "Protects homebuyers with mandatory project registration, 70% escrow account mandate, structural defect liability (5 years), and interest/refund remedies under Sec. 18.",
                "key_provisions": [
                    {
                        "ref": "Section 4(2)(l)(D)",
                        "title": "70% Escrow Deposit Mandate",
                        "text": "70% of amounts realized from allottees must be retained in a dedicated scheduled bank account exclusively for land and construction costs."
                    },
                    {
                        "ref": "Section 18",
                        "title": "Return of amount and compensation",
                        "text": "Entitles allottees to full refund with prescribed interest OR monthly delay interest where promoters fail to complete possession by agreed timeline."
                    }
                ]
            },
            {
                "id": "registration-act-1908",
                "short_name": "Registration Act 1908",
                "full_name": "The Registration Act, 1908",
                "year": 1908,
                "status": "In Force",
                "official_url": "https://indiacode.gov.in/server/api/core/bitstreams/68fce2b6-753d-4b78-8552-27a40a4336fe/content",
                "summary": "A document-focused module covering the registration establishment, registrable documents, presentation periods, and place of registration; State amendments can affect local practice.",
                "key_provisions": [
                    {
                        "ref": "Sections 17–18",
                        "title": "Compulsory and optional registration",
                        "text": "The Act distinguishes documents for which registration is compulsory from documents whose registration is optional, subject to the statutory text and other applicable laws."
                    },
                    {
                        "ref": "Sections 23–26",
                        "title": "Time for presentation",
                        "text": "These provisions address the time for presenting documents and certain situations involving delay or execution outside India."
                    },
                    {
                        "ref": "Sections 28–31",
                        "title": "Place of registration",
                        "text": "The Act sets rules for the proper registration office based on the document and the location of relevant property or parties."
                    }
                ]
            }
        ]
    },
    {
        "domain_id": "labour-employment",
        "folder_title": "Labour & Employment Law",
        "accent": "teal",
        "description": "Four Consolidated Labour Codes, POSH workplace compliance, industrial retrenchment, and social security.",
        "source_label": "Ministry of Labour & Employment — Four Labour Codes",
        "source_url": "https://www.labour.gov.in/labour-codes",
        "volumes": [
            {
                "id": "wages-2019",
                "short_name": "Labour Codes",
                "full_name": "Consolidated Labour Codes (Wages 2019, IR, SS & OSHWC 2020)",
                "year": 2020,
                "status": "Enacted Codes",
                "official_url": "https://www.indiacode.nic.in/handle/123456789/13631",
                "summary": "Rationalizes 29 central labour laws into 4 Codes establishing uniform 50% Wage structure, gig/platform social security, and 300-worker Standing Orders threshold.",
                "key_provisions": [
                    {
                        "ref": "Code on Wages Sec. 2(y)",
                        "title": "50% Ceiling on Excluded Allowances",
                        "text": "Where allowances exceed 50% of total remuneration, excess value is deemed part of statutory 'wages' for PF/gratuity calculation."
                    },
                    {
                        "ref": "IR Code Sec. 77",
                        "title": "Prior Permission for Lay-off / Closure",
                        "text": "Raised statutory establishment threshold from 100 to 300 workers requiring prior appropriate government permission."
                    }
                ]
            },
            {
                "id": "posh-2013",
                "short_name": "POSH Act 2013",
                "full_name": "Sexual Harassment of Women at Workplace Act, 2013",
                "year": 2013,
                "status": "In Force",
                "official_url": "https://www.indiacode.nic.in/handle/123456789/2104",
                "summary": "Statutory enactment codifying Vishaka Guidelines across physical and virtual workplaces with mandatory Internal Complaints Committees.",
                "key_provisions": [
                    {
                        "ref": "Section 4",
                        "title": "Constitution of Internal Committee",
                        "text": "Mandatory for every workplace employing 10 or more workers, chaired by a senior woman employee with an external NGO/legal expert."
                    }
                ]
            },
            {
                "id": "social-security-code-2020",
                "short_name": "Social Security Code",
                "full_name": "Code on Social Security, 2020",
                "year": 2020,
                "status": "Commencement varies by provision",
                "official_url": "https://indiacode.gov.in/server/api/core/bitstreams/0d5654a4-6119-4ef2-98d5-2a2fecd979dc/content",
                "summary": "A guided map of the Code’s social-security organisations and subject chapters, including provident fund, employees’ state insurance, gratuity, maternity benefits, and unorganised-worker provisions. Verify commencement notifications for the provision being studied.",
                "key_provisions": [
                    {
                        "ref": "Section 1",
                        "title": "Commencement and application",
                        "text": "The Code provides for commencement by notification, and different provisions may commence on different dates; check the latest Gazette notification for operative status."
                    },
                    {
                        "ref": "Chapters III–IV",
                        "title": "Provident fund and employee insurance",
                        "text": "The Code contains separate chapters addressing provident-fund and employees’ state-insurance frameworks, including contributions and benefits."
                    },
                    {
                        "ref": "Chapter IX",
                        "title": "Unorganised, gig and platform workers",
                        "text": "The Code includes provisions concerning social security for unorganised workers and schemes for gig and platform workers."
                    }
                ]
            }
        ]
    },
    {
        "domain_id": "ip-law",
        "folder_title": "Intellectual Property (IP) Law",
        "accent": "violet",
        "description": "Patents, Trade Marks, Copyrights, Geographical Indications, Industrial Designs & TRIPS safeguards.",
        "source_label": "India Code — Patents, Trade Marks & Copyright Statutes",
        "source_url": "https://www.indiacode.nic.in/handle/123456789/1392",
        "volumes": [
            {
                "id": "patents-1970",
                "short_name": "Patents Act 1970",
                "full_name": "The Patents Act, 1970",
                "year": 1970,
                "status": "In Force",
                "official_url": "https://www.indiacode.nic.in/handle/123456789/1392",
                "summary": "Governs 20-year patent grants, strict Sec. 3 exclusions (including Sec. 3(d) anti-evergreening & Sec. 3(k) software per se), and Sec. 84 Compulsory Licensing.",
                "key_provisions": [
                    {
                        "ref": "Section 3(d)",
                        "title": "Anti-Evergreening Therapeutic Efficacy Standard",
                        "text": "New forms or derivatives of known substances are unpatentable absent significant enhancement in known therapeutic efficacy (Novartis AG, 2013)."
                    },
                    {
                        "ref": "Section 84",
                        "title": "Compulsory Licences",
                        "text": "After 3 years from grant, compulsory licence may issue if reasonable public requirements are unmet or price is unaffordable."
                    }
                ]
            },
            {
                "id": "tm-1999",
                "short_name": "Trade Marks & Copyright",
                "full_name": "Trade Marks Act, 1999 & Copyright Act, 1957",
                "year": 1999,
                "status": "In Force",
                "official_url": "https://www.indiacode.nic.in/handle/123456789/1993",
                "summary": "Protects brand distinctiveness, passing off (Sec. 27), well-known marks, original literary/musical works, fair dealing (Sec. 52), and author royalties.",
                "key_provisions": [
                    {
                        "ref": "TM Sec. 27 & 29",
                        "title": "Passing Off vs Statutory Infringement",
                        "text": "Infringement protects registered proprietors; Passing Off preserves common-law goodwill in unregistered marks."
                    },
                    {
                        "ref": "Copyright Sec. 52",
                        "title": "Fair Dealing & Educational Exception",
                        "text": "Permits criticism, review, reporting, and instructional reproduction (Rameshwari Photocopy, 2016)."
                    }
                ]
            },
            {
                "id": "copyright-act-1957",
                "short_name": "Copyright Act 1957",
                "full_name": "The Copyright Act, 1957",
                "year": 1957,
                "status": "In Force",
                "official_url": "https://indiacode.gov.in/server/api/core/bitstreams/696240f0-b1ef-42f3-972d-9d03b1a6066f/content",
                "summary": "A standalone guide to copyrightable works, the bundle of rights, ownership and assignment, duration, infringement, and statutory exceptions.",
                "key_provisions": [
                    {
                        "ref": "Sections 13–16",
                        "title": "Works and copyright",
                        "text": "The Act identifies categories of works in which copyright may subsist and sets out the meaning of copyright and limits on its existence."
                    },
                    {
                        "ref": "Sections 17–21",
                        "title": "Ownership and assignment",
                        "text": "These provisions address first ownership, assignment, transmission, and an author’s ability to relinquish copyright."
                    },
                    {
                        "ref": "Section 52",
                        "title": "Acts not constituting infringement",
                        "text": "Section 52 lists specified uses that do not constitute copyright infringement; apply the exact statutory conditions to each example."
                    }
                ]
            }
        ]
    },
    {
        "domain_id": "tax-law",
        "folder_title": "Tax Law",
        "accent": "emerald",
        "description": "Direct taxation (Income Tax Act 1961), Indirect GST statutes (CGST/IGST), GAAR & Constitutional Tax Architecture.",
        "source_label": "India Code — Income-tax Act, 1961 & CGST Act, 2017",
        "source_url": "https://www.indiacode.nic.in/handle/123456789/2435",
        "volumes": [
            {
                "id": "it-act-1961",
                "short_name": "Income Tax Act 1961",
                "full_name": "Income-tax Act, 1961",
                "year": 1961,
                "status": "In Force",
                "official_url": "https://www.indiacode.nic.in/handle/123456789/2435",
                "summary": "Governs residential tax incidence (Secs. 5-9), 5 heads of income, GAAR anti-avoidance (Secs. 95-102), reassessment hearing safeguards (Sec. 148A), and ITAT appeals.",
                "key_provisions": [
                    {
                        "ref": "Section 148A",
                        "title": "Conducting inquiry & hearing before reassessment",
                        "text": "Mandates prior notice, opportunity to be heard, and reasoned sanction order before reopening past returns."
                    }
                ]
            },
            {
                "id": "cgst-2017",
                "short_name": "CGST / IGST 2017",
                "full_name": "Central Goods and Services Tax Act, 2017",
                "year": 2017,
                "status": "In Force",
                "official_url": "https://www.indiacode.nic.in/handle/123456789/15689",
                "summary": "Destination-based indirect tax unifying Union/State supplies under Articles 246A & 279A GST Council, governing Supply (Sec. 7) and Input Tax Credit (Sec. 16).",
                "key_provisions": [
                    {
                        "ref": "Article 265 & 246A",
                        "title": "Authority of Law & Simultaneous GST Competence",
                        "text": "No tax without enacted statute (Art. 265); Union and States simultaneously legislate on GST (Mohit Minerals, 2022)."
                    }
                ]
            },
            {
                "id": "igst-act-2017",
                "short_name": "IGST Act 2017",
                "full_name": "Integrated Goods and Services Tax Act, 2017",
                "year": 2017,
                "status": "In Force",
                "official_url": "https://indiacode.gov.in/server/api/core/bitstreams/c34dadd9-0609-4cd5-89c5-2f6750daa70b/content",
                "summary": "A focused module on inter-State supplies, place-of-supply rules, zero-rated supplies, and the relationship between IGST and the CGST/SGST framework.",
                "key_provisions": [
                    {
                        "ref": "Sections 5–7",
                        "title": "Levy and inter-State supply",
                        "text": "The Act provides for levy of integrated tax and identifies inter-State supply, read with the Act’s definitions and place-of-supply provisions."
                    },
                    {
                        "ref": "Sections 10–13",
                        "title": "Place of supply",
                        "text": "These sections provide place-of-supply rules for goods and services; classify the transaction before determining the applicable rule."
                    },
                    {
                        "ref": "Section 16",
                        "title": "Zero-rated supply",
                        "text": "Section 16 addresses zero-rated supplies, including exports and supplies to a Special Economic Zone, subject to statutory conditions."
                    }
                ]
            }
        ]
    },
    {
        "domain_id": "banking-finance-ibc",
        "folder_title": "Banking, Finance & Bankruptcy Law",
        "accent": "sky",
        "description": "Insolvency & Bankruptcy Code 2016, SARFAESI asset recovery, Negotiable Instruments Sec. 138, RBI & FEMA.",
        "source_label": "IBBI Legal Framework — IBC, 2016",
        "source_url": "https://ibbi.gov.in/legal-framework/act",
        "volumes": [
            {
                "id": "ibc-2016",
                "short_name": "IBC 2016",
                "full_name": "Insolvency and Bankruptcy Code, 2016",
                "year": 2016,
                "status": "In Force",
                "official_url": "https://ibbi.gov.in/legal-framework/act",
                "summary": "Time-bound creditor-in-control resolution via NCLT/NCLAT: CIRP triggers (Secs. 7/9), Moratorium (Sec. 14), Clean Slate approval (Sec. 31), and Sec. 53 Waterfall.",
                "key_provisions": [
                    {
                        "ref": "Section 14",
                        "title": "Moratorium",
                        "text": "Halts suits, SARFAESI enforcement, and essential service disconnection during CIRP."
                    },
                    {
                        "ref": "Section 53",
                        "title": "Distribution of Assets (Waterfall)",
                        "text": "Prioritizes CIRP costs → 24-month workmen dues & relinquishing secured creditors → employees → unsecured financial creditors → government dues."
                    }
                ]
            },
            {
                "id": "sarfaesi-ni",
                "short_name": "SARFAESI & NI Act",
                "full_name": "SARFAESI Act, 2002 & Negotiable Instruments Act (Sec. 138)",
                "year": 2002,
                "status": "In Force",
                "official_url": "https://www.indiacode.nic.in/handle/123456789/2006",
                "summary": "Empowers banks/FIs to enforce security interests post-NPA without civil suits via DRT oversight and penalizes cheque dishonour via Sec. 138 timelines.",
                "key_provisions": [
                    {
                        "ref": "SARFAESI Sec. 13(2)/(4)",
                        "title": "Enforcement of Security Interest",
                        "text": "60-day statutory demand notice post-NPA classification entitles secured creditor to take possession/management subject to DRT Sec. 17 appeal."
                    },
                    {
                        "ref": "NI Act Sec. 138",
                        "title": "Dishonour of Cheque",
                        "text": "Demand notice within 30 days of return memo; 15 days cure period; complaint within 30 days thereafter."
                    }
                ]
            },
            {
                "id": "fema-1999",
                "short_name": "FEMA 1999",
                "full_name": "Foreign Exchange Management Act, 1999",
                "year": 1999,
                "status": "In Force",
                "official_url": "https://indiacode.gov.in/server/api/core/bitstreams/8024e4a4-c5b7-4f53-9326-0f9591087b39/content",
                "summary": "A separate volume on India’s foreign-exchange management framework, distinguishing current-account and capital-account transactions and the roles of authorised persons and the Reserve Bank.",
                "key_provisions": [
                    {
                        "ref": "Sections 3–4",
                        "title": "Dealing in and holding foreign exchange",
                        "text": "The Act regulates dealings in and holding of foreign exchange except as permitted under the Act, rules, regulations, or general or special permission."
                    },
                    {
                        "ref": "Sections 5–6",
                        "title": "Current and capital account transactions",
                        "text": "The Act treats current-account and capital-account transactions separately and provides distinct regulatory frameworks for each."
                    },
                    {
                        "ref": "Sections 10–12",
                        "title": "Authorised persons and RBI powers",
                        "text": "These provisions address authorised persons and the Reserve Bank’s direction and inspection powers."
                    }
                ]
            }
        ]
    },
    {
        "domain_id": "cyber-data-privacy",
        "folder_title": "Cyber & Data Privacy Law",
        "accent": "cyan",
        "description": "Digital Personal Data Protection Act 2023, Information Technology Act 2000 & Intermediary Guidelines.",
        "source_label": "MeitY — DPDP Act 2023 & IT Act 2000",
        "source_url": "https://www.meity.gov.in/content/digital-personal-data-protection-act-2023",
        "volumes": [
            {
                "id": "dpdp-2023",
                "short_name": "DPDP Act 2023",
                "full_name": "Digital Personal Data Protection Act, 2023",
                "year": 2023,
                "status": "Enacted",
                "official_url": "https://www.meity.gov.in/content/digital-personal-data-protection-act-2023",
                "summary": "Governs digital personal data processing based on affirmative consent (Sec. 6), fiduciary security duties (Sec. 8), child safety (Sec. 9), and Data Protection Board penalties up to ₹250 Cr.",
                "key_provisions": [
                    {
                        "ref": "Section 6 & 9",
                        "title": "Consent Standard & Child Protection",
                        "text": "Consent must be free, specific, informed, unconditional, and unambiguous; processing children's data requires verifiable parental consent with zero behavioural ad tracking."
                    },
                    {
                        "ref": "Section 33 & Schedule",
                        "title": "Civil Penalties",
                        "text": "DPBI may levy up to ₹250 Cr for failing to maintain reasonable security safeguards preventing personal data breaches."
                    }
                ]
            },
            {
                "id": "it-cyber-2000",
                "short_name": "IT Act Sec. 79",
                "full_name": "Information Technology Act, 2000 (Safe Harbour & Blocking)",
                "year": 2000,
                "status": "In Force",
                "official_url": "https://www.indiacode.nic.in/handle/123456789/1999",
                "summary": "Regulates cyber offences, website blocking safeguards (Sec. 69A), and conditional intermediary safe harbour read down in Shreya Singhal (2015).",
                "key_provisions": [
                    {
                        "ref": "Section 79(3)(b)",
                        "title": "Actual Knowledge Takedown Standard",
                        "text": "Intermediaries forfeit safe harbour only if failing to remove content after actual knowledge via Court order or reasoned Government notification (Shreya Singhal)."
                    }
                ]
            },
            {
                "id": "cert-in-directions-2022",
                "short_name": "CERT-In Cyber Directions",
                "full_name": "CERT-In Directions under IT Act section 70B(6)",
                "year": 2022,
                "status": "Directions dated 28 April 2022",
                "official_url": "https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf",
                "summary": "A source-led module on the 2022 CERT-In directions, covering incident reporting, information security practices, and record-keeping requirements. Applicability and later extensions should be checked against current CERT-In notices.",
                "key_provisions": [
                    {
                        "ref": "Section 70B(6)",
                        "title": "Direction-making authority",
                        "text": "The Information Technology Act authorizes CERT-In to call for information and issue directions to covered entities for carrying out its statutory cybersecurity functions."
                    },
                    {
                        "ref": "Incident reporting",
                        "title": "Reportable cybersecurity incidents",
                        "text": "The Directions require specified entities to report listed cyber incidents within the stated period; consult the current Directions and official FAQs for scope and deadlines."
                    },
                    {
                        "ref": "Logs and time synchronization",
                        "title": "Operational record-keeping",
                        "text": "The Directions include requirements concerning ICT system clock synchronization and maintenance of logs; check the primary text for the applicable details."
                    }
                ]
            }
        ]
    },
    {
        "domain_id": "media-entertainment",
        "folder_title": "Media & Entertainment Law",
        "accent": "pink",
        "description": "Press autonomy, OTT digital ethics codes, film certification, defamation (BNS 356) & publicity rights.",
        "source_label": "India Code — Cinematograph Act & Contempt Act",
        "source_url": "https://www.indiacode.nic.in/handle/123456789/1553",
        "volumes": [
            {
                "id": "it-rules-2021",
                "short_name": "IT Rules & Cinematograph",
                "full_name": "IT Digital Media Ethics Rules 2021 & Cinematograph Act",
                "year": 2021,
                "status": "In Force",
                "official_url": "https://www.indiacode.nic.in/handle/123456789/1553",
                "summary": "Establishes the 3-tier self-regulatory grievance mechanism for digital news and OTT curated content alongside film certification norms and criminal defamation (BNS 356).",
                "key_provisions": [
                    {
                        "ref": "Part III IT Rules",
                        "title": "Three-Tier OTT Ethics Structure",
                        "text": "Level I Publisher Grievance Officer → Level II Self-Regulatory Body (Retired Judge) → Level III MIB Oversight Mechanism."
                    },
                    {
                        "ref": "BNS Sec. 356",
                        "title": "Criminal Defamation",
                        "text": "Replaces IPC 499-500, upholding Article 21 reputation balance (Subramanian Swamy) while adding community service as sentencing alternative."
                    }
                ]
            },
            {
                "id": "cinematograph-act-1952",
                "short_name": "Cinematograph Act",
                "full_name": "Cinematograph Act, 1952 (as amended in 2023)",
                "year": 1952,
                "status": "In Force",
                "official_url": "https://indiacode.gov.in/server/api/core/bitstreams/8d434fe8-1b21-4a33-8acd-d85b76f32416/content",
                "summary": "A separate film-law volume on certification, certification principles, and the recording and exhibition restrictions added to the Act; the consolidated text includes the 2023 amendment.",
                "key_provisions": [
                    {
                        "ref": "Sections 4–5B",
                        "title": "Film certification",
                        "text": "The Act provides the process for applying for certification and principles relevant to certification and public exhibition."
                    },
                    {
                        "ref": "Sections 6AA–6AB",
                        "title": "Unauthorized recording and exhibition",
                        "text": "The 2023 amendment inserted prohibitions relating to unauthorized recording and exhibition of infringing copies of films; study the statutory definitions and exceptions with the text."
                    },
                    {
                        "ref": "Section 7",
                        "title": "Penalties",
                        "text": "Section 7 sets out penalties for contraventions specified by the Act."
                    }
                ]
            }
        ]
    },
    {
        "domain_id": "health-medical",
        "folder_title": "Health & Medical Law",
        "accent": "teal",
        "description": "Medical negligence, informed consent, MTP reproductive autonomy, Mental Healthcare & Organ Transplantation.",
        "source_label": "India Code — Mental Healthcare Act & MTP Act",
        "source_url": "https://www.indiacode.nic.in/handle/123456789/2249",
        "volumes": [
            {
                "id": "mtp-mha",
                "short_name": "MTP & Mental Health",
                "full_name": "MTP Act (2021 Amendment) & Mental Healthcare Act, 2017",
                "year": 2017,
                "status": "In Force",
                "official_url": "https://www.indiacode.nic.in/bitstream/123456789/6832/1/mtp-act-1971.pdf",
                "summary": "Protects reproductive autonomy up to 24 weeks (X v. Principal Secretary, 2022), patient advance directives, and mental healthcare rights.",
                "key_provisions": [
                    {
                        "ref": "MTP Sec. 3 (Amended 2021)",
                        "title": "Safe Termination & Equal Access",
                        "text": "Extends gestational limit up to 24 weeks for enumerated categories and affirms equal access regardless of marital status under Art. 14 & 21."
                    },
                    {
                        "ref": "Mental Healthcare Sec. 115",
                        "title": "Severe Stress Presumption",
                        "text": "Presumes any person attempting suicide acted under severe stress, guaranteeing care/treatment rather than criminal trial."
                    }
                ]
            },
            {
                "id": "thota-1994",
                "short_name": "Organ & Tissue Transplantation",
                "full_name": "Transplantation of Human Organs and Tissues Act, 1994",
                "year": 1994,
                "status": "State application and rules matter",
                "official_url": "https://ksotto.kerala.gov.in/wp-content/uploads/2024/09/THOTA_1994.pdf",
                "summary": "A focused academic guide to the statutory framework for removal, storage, and transplantation of human organs and tissues and the prohibition of commercial dealings. Application and procedures can depend on State adoption and local rules.",
                "key_provisions": [
                    {
                        "ref": "Sections 3–5",
                        "title": "Donation and removal",
                        "text": "The Act sets conditions for removal of organs and tissues from living persons and deceased persons for therapeutic purposes."
                    },
                    {
                        "ref": "Section 9",
                        "title": "Authorisation for certain transplants",
                        "text": "The Act provides an authorisation framework for specified transplantation cases; study the committee’s role and statutory safeguards from the current text and rules."
                    },
                    {
                        "ref": "Sections 18–19",
                        "title": "Offences and commercial dealings",
                        "text": "The Act provides penalties for unauthorized removal and commercial dealings in human organs or tissues."
                    }
                ]
            }
        ]
    },
    {
        "domain_id": "international-law",
        "folder_title": "International Law",
        "accent": "indigo",
        "description": "UN Charter, ICJ Statute, Vienna Convention on Treaties (VCLT), Law of the Sea (UNCLOS) & Diplomatic Immunity.",
        "source_label": "UN Treaty Collection — VCLT 1969 & ICJ Statute",
        "source_url": "https://legal.un.org/ilc/texts/instruments/english/conventions/1_1_1969.pdf",
        "volumes": [
            {
                "id": "vclt-unclos",
                "short_name": "ICJ, VCLT & UNCLOS",
                "full_name": "ICJ Statute, VCLT 1969 & UNCLOS 1982 Compendium",
                "year": 1969,
                "status": "International Treaties",
                "official_url": "https://www.icj-cij.org/statute",
                "summary": "Canonical public international law treaties defining sources (Art. 38), treaty bindingness & Jus Cogens (VCLT), and oceanic zones (12nm Territorial Sea / 200nm EEZ).",
                "key_provisions": [
                    {
                        "ref": "ICJ Art. 38(1)",
                        "title": "Formal Sources of International Law",
                        "text": "International Conventions, International Custom (State Practice + Opinio Juris), General Principles of Law, and Subsidiary Judicial/Scholarly Teachings."
                    },
                    {
                        "ref": "VCLT Art. 53",
                        "title": "Peremptory Norms (Jus Cogens)",
                        "text": "Any treaty conflicting with a peremptory norm of general international law from which no derogation is permitted is void."
                    },
                    {
                        "ref": "UNCLOS Arts. 3 & 57",
                        "title": "Territorial Sea (12 nm) & EEZ (200 nm)",
                        "text": "Defines coastal State sovereignty over 12nm Territorial Sea (subject to innocent passage) and sovereign resource exploration rights up to 200nm EEZ."
                    }
                ]
            },
            {
                "id": "un-charter-1945",
                "short_name": "UN Charter",
                "full_name": "Charter of the United Nations, 1945",
                "year": 1945,
                "status": "International Treaty",
                "official_url": "https://www.un.org/en/about-us/un-charter/full-text",
                "summary": "A foundational text for the purposes and principles of the United Nations, peaceful settlement of disputes, Security Council action, and the Charter’s collective-security framework.",
                "key_provisions": [
                    {
                        "ref": "Articles 1–2",
                        "title": "Purposes and principles",
                        "text": "The Charter sets out the United Nations’ purposes and principles, including sovereign equality, good-faith performance of Charter obligations, peaceful settlement, and limits on the threat or use of force."
                    },
                    {
                        "ref": "Articles 25 & 33",
                        "title": "Security Council decisions and peaceful settlement",
                        "text": "Article 25 concerns Members’ agreement to accept and carry out Security Council decisions; Article 33 lists peaceful means for settling disputes likely to endanger peace and security."
                    },
                    {
                        "ref": "Article 51",
                        "title": "Self-defence",
                        "text": "The Charter preserves the inherent right of individual or collective self-defence if an armed attack occurs, subject to its terms and the Security Council framework."
                    }
                ]
            }
        ]
    }
]
