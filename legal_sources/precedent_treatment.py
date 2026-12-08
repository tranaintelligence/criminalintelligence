"""Small, source-linked registry of reviewed Indian precedent-treatment entries.

This is deliberately a positive-only registry: a missing entry is unknown and
must never be interpreted as confirmation that a case remains good law.
"""

from __future__ import annotations

import re
from typing import Any


_PUTTASWAMY = {
    "case_name": "Justice K.S. Puttaswamy (Retd.) v. Union of India",
    "citation": "2017 INSC 801; (2017) 10 SCC 1",
    "court": "Supreme Court of India",
    "date": "24 August 2017",
    "bench": "Nine-judge Constitution Bench",
    "source_label": "Supreme Court of India — official judgment",
    "source_url": "https://api.sci.gov.in/supremecourt/2012/35071/35071_2012_Judgement_24-Aug-2017.pdf#page=355",
}

PRECEDENT_TREATMENT_RECORDS: list[dict[str, Any]] = [
    {
        "case_name": "Hamdard Dawakhana (Wakf) v. Union of India",
        "citations": ["AIR 1960 SC 554", "(1960) 2 SCR 671"],
        "aliases": ["Hamdard Dawakhana", "Hamdard Dawakhana v Union of India"],
        "treatments": [
            {
                "status": "distinguished",
                "status_label": "Distinguished on scope",
                "treatment_case": "Indian Express Newspapers (Bombay) Pvt. Ltd. v. Union of India",
                "treatment_citation": "1985 SCC (1) 641; 1985 SCR (2) 287",
                "court": "Supreme Court of India",
                "date": "6 December 1984",
                "bench": "Three-judge Bench",
                "scope": "For the commercial-advertising issue before it, the Court treated Hamdard Dawakhana as concerning advertisements for prohibited drugs and preventing self-medication. It declined to apply the broader observations to deny Article 19(1)(a) protection to all commercial advertisements.",
                "pinpoint": "Paragraphs 27–28 (reported pages 358–360); the Court discusses the limited issue and the observations at page 360.",
                "source_label": "Supreme Court of India — official judgment",
                "source_url": "https://api.sci.gov.in/jonew/judis/9409.pdf#page=52",
            }
        ],
    },
    {
        "case_name": "Kharak Singh v. State of Uttar Pradesh",
        "citations": ["AIR 1963 SC 1295", "(1964) 1 SCR 332"],
        "aliases": ["Kharak Singh", "Kharak Singh v State of UP", "Kharak Singh v State of Uttar Pradesh"],
        "treatments": [
            {
                "status": "partially_overruled",
                "status_label": "Overruled in part",
                "treatment_case": _PUTTASWAMY["case_name"],
                "treatment_citation": _PUTTASWAMY["citation"],
                "court": _PUTTASWAMY["court"],
                "date": _PUTTASWAMY["date"],
                "bench": _PUTTASWAMY["bench"],
                "scope": "The Kharak Singh majority's view that the Constitution does not protect a right to privacy was overruled. Other parts of the decision were not generally displaced by this finding.",
                "pinpoint": "Justice Nariman's opinion, conclusion paragraph 47; Justice Chandrachud's opinion, paragraph 94.",
                "source_label": _PUTTASWAMY["source_label"],
                "source_url": _PUTTASWAMY["source_url"],
            }
        ],
    },
    {
        "case_name": "M.P. Sharma v. Satish Chandra, District Magistrate, Delhi",
        "citations": ["AIR 1954 SC 300", "1954 SCR 1077"],
        "aliases": ["M.P. Sharma", "MP Sharma", "M.P. Sharma v Satish Chandra", "M P Sharma v Satish Chandra"],
        "treatments": [
            {
                "status": "partially_overruled",
                "status_label": "Overruled in part",
                "treatment_case": _PUTTASWAMY["case_name"],
                "treatment_citation": _PUTTASWAMY["citation"],
                "court": _PUTTASWAMY["court"],
                "date": _PUTTASWAMY["date"],
                "bench": _PUTTASWAMY["bench"],
                "scope": "M.P. Sharma was overruled only to the extent it indicated that privacy is not a right protected by the Constitution. The Puttaswamy opinion notes that M.P. Sharma addressed Article 20(3), not the full question of privacy under Part III.",
                "pinpoint": "Justice Chelameswar's opinion, paragraph 1; Justice Chandrachud's opinion, paragraphs 25–26; Justice Nariman's opinion, conclusion paragraph 47.",
                "source_label": _PUTTASWAMY["source_label"],
                "source_url": _PUTTASWAMY["source_url"],
            }
        ],
    },
]


def _normalize(value: str) -> str:
    value = value.lower().replace("&", " and ")
    return re.sub(r"[^a-z0-9]+", " ", value).strip()


def find_precedent_treatment(query: str) -> dict[str, Any]:
    """Return exact/alias matches or an explicit unknown result."""
    normalized = _normalize(query)
    if len(normalized) < 4:
        return {
            "query": query,
            "status": "unknown",
            "coverage": "limited_verified_registry",
            "message": "Enter a case name or citation to check the reviewed treatment registry.",
            "matches": [],
        }

    matches: list[dict[str, Any]] = []
    for record in PRECEDENT_TREATMENT_RECORDS:
        searchable = [record["case_name"], *record["citations"], *record["aliases"]]
        if any(
            normalized == _normalize(candidate)
            or (
                len(normalized) >= 7
                and (
                    normalized in _normalize(candidate)
                    or _normalize(candidate) in normalized
                )
            )
            for candidate in searchable
        ):
            matches.append({
                "case_name": record["case_name"],
                "citations": record["citations"],
                "treatments": record["treatments"],
            })

    if not matches:
        return {
            "query": query,
            "status": "unknown",
            "coverage": "limited_verified_registry",
            "message": "No reviewed treatment entry was found. This does not mean the case remains good law; check an up-to-date citator and later judgments.",
            "matches": [],
        }

    return {
        "query": query,
        "status": "treatment_found",
        "coverage": "limited_verified_registry",
        "message": "The registry found the following reviewed treatment. Check the linked judgment and its full context.",
        "matches": matches,
    }
