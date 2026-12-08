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
];

// Additional field-specific central Acts surfaced by the bare-act coverage audit.
// These volumes link to official/current texts; key-provision summaries are not
// fabricated here where the checked-in library does not maintain the full text.
const ADDITIONAL_FIELD_ACTS: Record<string, Array<{ id: string; short_name: string; full_name: string; year: number; url: string; summary: string }>> = {
  "administrative-law": [
    { id: "rti-act-2005", short_name: "RTI Act 2005", full_name: "Right to Information Act, 2005", year: 2005, url: "https://www.indiacode.nic.in/handle/123456789/2065", summary: "Central statute governing access to information held by public authorities, exemptions, appeals, and Information Commissions. Consult current amendments and rules." },
  ],
  "law-structures": [
    { id: "advocates-act-1961", short_name: "Advocates Act 1961", full_name: "Advocates Act, 1961", year: 1961, url: "https://www.indiacode.nic.in/handle/123456789/1631", summary: "Governs State Bar Councils, Bar Council of India, advocate enrolment, right to practise, and disciplinary processes." },
  ],
  "ip-law": [
    { id: "trade-marks-act-1999", short_name: "Trade Marks Act 1999", full_name: "Trade Marks Act, 1999", year: 1999, url: "https://www.indiacode.nic.in/handle/123456789/1993", summary: "Standalone bare-act reference for registration, opposition, infringement, defences, and remedies for trade marks." },
    { id: "gi-act-1999", short_name: "GI Act 1999", full_name: "Geographical Indications of Goods (Registration and Protection) Act, 1999", year: 1999, url: "https://www.indiacode.nic.in/handle/123456789/1982", summary: "Provides registration and protection for geographical indications and authorised users of goods originating in a territory." },
    { id: "designs-act-2000", short_name: "Designs Act 2000", full_name: "Designs Act, 2000", year: 2000, url: "https://www.indiacode.nic.in/handle/123456789/1998", summary: "Governs registration and protection of new or original industrial designs applied to articles." },
  ],
  "banking-finance-ibc": [
    { id: "banking-regulation-act-1949", short_name: "Banking Regulation Act 1949", full_name: "Banking Regulation Act, 1949", year: 1949, url: "https://upload.indiacode.nic.in/showfile?actid=AC_CEN_2_11_00002_194910_1517807317779&filename=a1949-10.pdf&type=actfile", summary: "Primary central statute for regulation of banking companies, licensing, operations, and Reserve Bank supervisory powers. The linked consolidated act identifies its as-of date." },
    { id: "negotiable-instruments-act-1881", short_name: "Negotiable Instruments Act 1881", full_name: "Negotiable Instruments Act, 1881", year: 1881, url: "https://www.indiacode.nic.in/handle/123456789/2187", summary: "Governs promissory notes, bills of exchange, cheques, and statutory consequences including cheque dishonour." },
    { id: "reserve-bank-india-act-1934", short_name: "RBI Act 1934", full_name: "Reserve Bank of India Act, 1934", year: 1934, url: "https://www.indiacode.nic.in/handle/123456789/2398", summary: "Constitutes the Reserve Bank of India and provides its principal statutory monetary and regulatory framework." },
  ],
  "cyber-data-privacy": [
    { id: "information-technology-act-2000", short_name: "IT Act 2000", full_name: "Information Technology Act, 2000", year: 2000, url: "https://www.indiacode.nic.in/handle/123456789/1999", summary: "Core statute for electronic records and signatures, intermediary liability, and specified cyber offences. Check current amendments and rules." },
  ],
  "media-entertainment": [
    { id: "press-council-act-1978", short_name: "Press Council Act 1978", full_name: "Press Council Act, 1978", year: 1978, url: "https://www.indiacode.nic.in/handle/123456789/1512", summary: "Establishes the Press Council of India and its statutory functions concerning press standards and freedom." },
  ],
};

for (const folder of SEED_LIBRARY_DOMAIN_FOLDERS) {
  const additions = ADDITIONAL_FIELD_ACTS[folder.domain_id] || [];
  for (const act of additions) {
    if (folder.volumes.some((volume) => volume.id === act.id)) continue;
    folder.volumes.push({
      ...act,
      status: "Official text linked",
      official_url: act.url,
      source_label: "India Code — official legislation portal",
      summary: `${act.summary} The official full-text source opens in the source portal.`,
      key_provisions: [],
    });
  }
}
