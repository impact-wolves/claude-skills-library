# Modules 0–7: Excel Market Research Analysis

These modules are universal — they run for ALL optimization paths (Listing Images, A+ Content, Listing Video).

Each module must output: TABLE (markdown pipe format) + BULLET SUMMARY (3–5 bullets) + BRIEF CONCLUSION (2–3 sentences).

---

## MODULE 0 — FILE VERIFICATION

Verify all 6 required sheets exist with EXACT names:
- Brand Analytics
- POE Positive
- POE Negative
- Customer Review AI Summary
- Demographics
- Bullet Points

Output TABLE:
| Sheet Name | Status |
| --- | --- |
| Brand Analytics | Found / Missing |
| ... | ... |

If all found: confirm and proceed to Module 1.
If any missing: list the missing sheet names and STOP. Do not guess or proceed.
If a sheet name is slightly different, flag it and ask the user to confirm before proceeding.

---

## MODULE 1 — BRAND ANALYTICS

Extract from the Brand Analytics sheet:
- Search Query
- Impressions ASIN Share %
- Clicks ASIN Share %
- Purchases ASIN Count

Clean the data: remove blank rows, deduplicate, normalize percentages. Sort by Purchases ASIN Count (descending). Select Top 5 queries.

Output TABLE:
| # | Search Query | Imp. Share | Click Share | Purch. ASIN Count | Stands Out | Image Hint |

Then BULLET SUMMARY (3–5 bullets interpreting buyability drivers).
Then BRIEF CONCLUSION (2–3 sentences on Brand Analytics insights).

---

## MODULE 2 — POE POSITIVE

Extract from POE Positive sheet:
- Topic name
- % Mentions (parent topic level percentage)

Convert decimals to percentages. Select Top 7 topics. Filter out clearly irrelevant topics (e.g. food/taste topics if product is not food).

Output TABLE:
| # | Topic | % Mentions | Image Hint |

Then BULLET SUMMARY (3–5 bullets).
Then BRIEF CONCLUSION (2–3 sentences, POE Positive implications only).

---

## MODULE 3 — POE NEGATIVE

Extract from POE Negative sheet:
- Topic name
- % Mentions (parent topic level)

Select Top 7. Filter out clearly irrelevant topics.

Output TABLE:
| # | Topic | % Mentions | Image Hint |

Then BULLET SUMMARY (3–5 bullets).
Then BRIEF CONCLUSION (2–3 sentences, POE Negative implications only).

---

## MODULE 4 — CUSTOMER REVIEW AI SUMMARY

Compare Our Listing vs all Competitors from the Customer Review AI Summary sheet.
Parse topic names and mention counts (the number in brackets).
Aggregate competitor mentions across all competitors.

Output TABLE:
| Topic | Comp. Mentions (avg) | Our Mentions | Expectation Gap | Image Hint |

Use these gap indicators:
- 🔴 = major gap
- 🟡 = moderate gap
- 🟢 = opportunity (we lead)

Then BULLET SUMMARY (3–5 bullets).
Then BRIEF CONCLUSION (2–3 sentences, Review AI implications only).

---

## MODULE 5 — DEMOGRAPHICS

Extract from Demographics sheet (top band for each segment):
- Age group
- Gender
- Education
- Household Income
- Marital Status

Exclude "Information Not Available" rows from ranking.

Output TABLE:
| Segment | Top Band | % of Customers | Image Hint |

Then BULLET SUMMARY describing the ideal buyer persona.
Then BRIEF CONCLUSION (2–3 sentences).

---

## MODULE 6 — BULLET ANALYSIS

Extract claims from:
- Our listing bullets (and title if available)
- All competitor bullets (each competitor separately)

Cross-reference claims against review themes and POE data.

Output TABLE:
| Claim | In Our Listing | In Competitor | In Reviews | Visual Gap | Image Requirement |

Use ✅ / ❌ for presence.

Then BULLET SUMMARY (3–5 bullets on gaps and opportunities).
Then BRIEF CONCLUSION (2–3 sentences).

---

## MODULE 7 — PRIORITY MAPPING

Aggregate all signals from Modules 1–6.

TAG DEFINITIONS:
- **CTR Driver** — search intent signal (Brand Analytics)
- **CVR Risk** — objection or failure concern (POE Negative)
- **Expectation Gap** — review-driven doubt (Review AI Summary)
- **Differentiator** — unique claim vs competitors (Bullet Analysis)
- **Trust Builder** — credibility or proof signal
- **Conversion Expectation** — positive experience buyers expect (POE Positive)
- **Occasion Fit** — demographic or use-case context
- **Visual Validation Gap** — claimed benefit not yet proven visually

PRIORITY TIERS:
- **P1** = Appears in 4+ signal sources — must be addressed
- **P2** = Appears in 2–3 signal sources — strongly recommended
- **P3** = Single signal — supportive, lower urgency

Output THREE TABLES:

P1 Table:
| Requirement | Signal Source | Tags |

P2 Table:
| Requirement | Signal Source | Tags |

P3 Table:
| Requirement | Signal Source | Tags |

Then AGGREGATED GAP BANK (bullet list of all identified gaps across all modules).
Then BRIEF CONCLUSION (2–3 sentences).

---

**After Module 7 is complete, present the user with the three optimization path options (see main SKILL.md).**
