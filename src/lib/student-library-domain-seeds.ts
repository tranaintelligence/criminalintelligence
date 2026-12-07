import type { LibraryDomainFolder } from "./student-study-domains";

// Snapshot of legal_sources.study_enrichments.LIBRARY_DOMAIN_FOLDERS for offline use.
export const SEED_LIBRARY_DOMAIN_FOLDERS: LibraryDomainFolder[] = [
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
      }
    ]
  }
];
