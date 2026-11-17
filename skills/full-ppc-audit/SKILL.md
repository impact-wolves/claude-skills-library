---
name: full-ppc-audit
description: >
  Single-period state-of-account Amazon PPC audit, run on reports a seller exports themselves — the
  Sponsored Products bulk file (which bundles the Search Term Report and advertised-product data),
  the Business Report, and the Brand Analytics Search Query Performance (SQP) report. Analyses every
  campaign, keyword and search term and reports where spend is wasted, which keywords are paid for
  twice (self-competition), which campaigns are proven and ready for more budget, and which keywords
  you win or have no market share on. Produces a self-contained HTML audit dashboard plus plain-words
  findings, each pointing at a row in the seller's own file. No Seller Central access. Use when the
  user uploads those exports and wants a PPC audit, wasted-spend analysis, keyword-duplication check,
  budget reallocation, keyword market-share read, or an ACOS / TACOS / ROAS scorecard. Triggers on:
  "full PPC audit", "audit my ads", "am I bidding against myself", "keyword market share", "brand
  analytics", "bulk file audit".
---

# Full PPC Audit

Analyses every campaign, keyword and search term in the ad account and comes back with a named
answer: **where spend is being wasted, which keywords you're paying for twice, and which campaigns
are already proven and ready for more budget.**

This is a **single-period, state-of-account** audit modelled on the prospect audits the Impact
Wolves team runs for new leads — it runs on reports the seller exports themselves, not on internal
two-period comparison files, and it does not need Seller Central access.

---

## STEP 1 — Collect the inputs

Ask for these, exported for the **same date range** (a full recent month is ideal):

| File | What it carries | Role in the audit |
|------|-----------------|-------------------|
| **Sponsored Products bulk file** (`.xlsx`, multi-sheet) | Campaign / ad group / keyword / target structure, match types, bids, daily budgets, status **plus the Search Term Report and the advertised-product (ASIN-level) performance sheets** | Structure + budgets **and** per-search-term and per-ASIN performance — the waste, the winners, and where each keyword lives |
| **Business Report** (Detail Page Sales & Traffic by Child Item) | Sessions, page views, Buy Box %, units, total sales per ASIN | **Total sales** (for TACOS) + coverage + Buy Box |
| **Brand Analytics — Search Query Performance (SQP)** | Per search query: query volume, and your **impression / click / purchase share** of that query | **Keyword market share** — which terms you win and which you have no share on |

The bulk file is the IW multi-sheet export that **already bundles the Search Term Report and the
advertised-product (ASIN-level) data** — so those are not separate uploads. If a user's bulk export
does not include those sheets, ask them to add the Search Term Report and Advertised Product Report
alongside it; otherwise don't request them.

Also ask for the **target ACOS** (or the product contribution margin, so break-even ACOS can be
derived). If the user doesn't know, state the threshold you will use and label it an assumption.

SQP is optional-but-recommended: without it, run everything except the market-share read and say so.
If any file is missing, name the gap, run what you can, and label the sections you couldn't
complete. Never fabricate a number that isn't in the files.

**Normalising:** identify every column by its **header name**, not a fixed position (Amazon report
layouts vary). Confirm the date range on each file matches before combining them.

---

## STEP 2 — Account scorecard (single period)

Build the headline numbers first, each traced to a file:

- **Total revenue** (Business Report), **units**, average selling price.
- **SP spend** and **SP sales** (STR / Advertised Product Report), **ACOS** = SP spend ÷ SP sales.
- **TACOS** = SP spend ÷ total revenue. **ROAS** = SP sales ÷ SP spend. **% ad-driven** = SP sales ÷ total revenue.
- **Campaign structure counts** from the bulk file: total campaigns, enabled, and **actually spending**
  (appear in STR/Advertised Product with spend > 0). The gap between "enabled" and "spending" is
  usually the first story.

Flag each metric red / orange / green against the target (ACOS vs target ACOS; TACOS vs a sensible band).

---

## STEP 3 — The named reads

Produce all of these. Every line names the search term / keyword / campaign and the dollar figure it
came from. In the dashboard they group into two directions on the **Keywords** tab —
**① Opportunity for negations** (reads A + B) and **② Opportunity for scaling** (read D) — with the
full harvest list on the **STR** tab.

### A. Where spend is being wasted
From the Search Term Report:
1. **Zero-sale spend** — sum spend on search terms with **0 orders**. Report it as a dollar total
   **and as a % of SP spend**, then list the biggest zero-sale terms (term, campaign, spend, clicks).
2. **High-ACOS bleed** — search terms with orders but ACOS far above target (e.g. ≥ 2× target),
   ranked by spend.
3. **Generic vs specific** — split keyword spend into broad/generic head terms vs specific
   product-intent terms; report the generic share and its ACOS (generic terms usually carry the
   worst ACOS and the most waste).
4. **Irrelevant / off-format terms** not negated (wrong use-case, competitor brands, wrong format) —
   candidates for negative keywords, with the spend they've absorbed.

### B. Which keywords you're paying for twice (self-competition)
This is the signature finding. Work from the bulk file + STR:
1. **Keyword duplication** — count keywords whose **same text** appears in **more than one campaign/ad
   group**; report the duplicated share (% of keywords) and the **monthly dollars sitting in
   duplicated slots**.
2. **Same-ASIN / same-match auction conflicts** — count live keywords where the **same ASIN** is
   bidding on the **same keyword at the same match type** across multiple campaigns. These are the
   literal "bidding against yourself" cases.
3. **Branded-term sprawl** — how many campaigns carry the brand's own term (the account often bids up
   its own clicks across dozens of campaigns).
4. For the top conflicts, name the keyword, the competing campaigns, and the combined spend.

### C. Which campaigns are proven and ready for more budget
Find the efficient engines that are being starved:
1. **Proven + constrained** — campaigns/keywords at or below target ACOS with real order volume that
   are **budget-limited** (low daily budget relative to spend, or flagged budget-constrained). List
   campaign, ACOS, orders, current daily budget, and the headroom.
2. **Efficient buckets starved of budget** — e.g. branded defense or tight exact/ASIN-targeting
   campaigns running strong ACOS but receiving a small share of spend. Report the bucket's ACOS and
   its share of budget side by side.
3. Rank by *efficiency × unmet demand* so the user sees where the next dollar should go.

### D. Scaling opportunities — the STR harvest (benchmark)
From **broad, phrase and auto** campaigns, find every customer search term that clears **all three**
gates: its **ACOS is below the account-level ACOS**, it has **more than 2 orders** in the report, and
it is **not already running as its own exact-match keyword**. These converted efficiently on their own
and aren't yet controlled. For each, list: search term, source campaign, match type, clicks, orders,
sales, ACOS, and confirmation it isn't in the exact-match set. Graduating them to their own exact
keyword lets the account set the bid and defend rank instead of paying auto/broad to rediscover them.
This feeds the **② Opportunity for scaling** section on the Keywords tab (top candidates) and the
full **STR** tab.

---

## STEP 4 — Keyword market share (Brand Analytics / SQP)

From the Search Query Performance report, read where you own the market and where you're invisible:

1. **Where you win** — high-volume queries where your **purchase share** (and click share) is strong.
   These are already won; note them so PPC doesn't overspend buying clicks you'd get organically.
2. **Where you have little or no share** — high-volume queries where your purchase/click share is low
   or zero. These are the market gaps: real demand you're not capturing.
3. **Cross-reference with PPC:**
   - Terms you're **spending on but already win** (strong SQP share) → candidates to pull PPC back.
   - High-volume **gap terms you're not bidding on at all** → candidates for new, tightly-targeted
     campaigns (paired with the listing work if the gap is a relevance/conversion problem, not a bid one).

Rank by query volume × share gap so the biggest recoverable demand is at the top.

---

## STEP 5 — Structure & coverage read

Context that explains the three reads:

- **Campaign structure** — single-ASIN / one-keyword-per-campaign fragmentation, templated naming or
  mass same-day creation bursts (automation/agency tooling), uniform budgets/bid rules. Count and
  describe; don't assume a tool from a campaign name.
- **Coverage gaps** — converting ASINs in the Business Report that get **little or no ad support** in
  the Advertised Product Report (undefended organic revenue), and **wrong ASINs advertised** (spend on
  ASINs that don't convert).
- **Buy Box** — ASINs below ~90% Buy Box from the Business Report. A listing/Buy-Box problem is not a
  PPC problem — flag it before drawing any PPC conclusion on that ASIN.

---

## STEP 6 — Build the deliverable

Produce **both**:

1. **A self-contained interactive HTML dashboard** saved to `/mnt/user-data/outputs/` (e.g.
   `PPC_Audit_[Account]_[YYYY-MM-DD].html`) and presented to the user. Single file, no external
   dependencies except Google Fonts. Light theme, IW aesthetic:
   - Fonts: **Syne** (headers/labels) + **JetBrains Mono** (numbers).
   - Colour tokens: `--red #dc2626` (waste/miss), `--orange #d97706` (watch), `--green #16a34a`
     (efficient/ready), `--blue #2563eb` (info); backgrounds `--bg #f0f2f5`, `--surface #ffffff`.
   - **Tabs, in order:**
     1. **Scorecard** — revenue, SP spend/sales, ACOS, TACOS, ROAS, % ad-driven, campaign counts (total / enabled / spending).
     2. **ASINs & Brands** — per-ASIN ad sales, total sales, ACOS, **TACOS** and Buy Box, with expandable child rows; coverage gaps flagged.
     3. **PPC Breakdown** — match-type split, generic vs specific, branded vs non-branded CPC/ACOS, ASIN-targeting efficiency.
     4. **Keywords** — two sections: **① Opportunity for negations** (zero-sale / irrelevant spend + keyword duplication and same-ASIN auction conflicts) and **② Opportunity for scaling** (top STR harvest candidates).
     5. **STR** — the full scaling harvest: broad / phrase / auto search terms with >2 orders not yet in exact match, each with the "in exact?" check.
     6. **Market Share** — Brand Analytics / SQP: queries you win vs queries you have no share on, with the gap list.
     7. **Structure** — campaign counts, naming eras, budgets, automation evidence.
   - If no SQP file was supplied, omit the **Market Share** tab (don't leave it empty). There is **no
     Action-Plan tab** — recommendations live in the plain-words summary.
   - Every table sortable; every figure matches a row in the source files.
2. **A plain-words summary in chat** — lead with the single most expensive finding in one sentence
   (e.g. "£X/month is sitting in duplicated keywords"), then the named reads, then the action plan.
   This is the part the user reads first.

---

## STEP 7 — Closing recommendations (in the chat summary, not a dashboard tab)

Close the **plain-words summary** with the priorities — grouped into **Now** (stop the bleed: negate
zero-sale / irrelevant terms, collapse same-ASIN auction conflicts) and **Next** (reallocate: move
budget from waste into the proven-but-starved campaigns, and harvest the STR scaling candidates into
exact). Each states the finding, the evidence (the rows), and the move — framed as the recommended
option, not a directive. Keep targets observational; don't bury the user in prescriptive
"target TACOS ≤ X%" language. This is prose in the chat reply; the dashboard itself has no Action-Plan tab.

---

## Rules — never violate

1. **Single period.** This is a state-of-account audit. Do not invent an "old period" or comparison
   baseline — there is only one period of data.
2. **Every finding points at a row** — a named search term, keyword, campaign or ASIN, and a dollar
   figure from the file. No finding that would apply to any account.
3. **Never fabricate** a number, term or campaign. If a file is missing, name the gap and continue.
4. **Match type matters** — a keyword duplicated across different match types is different from the
   same-ASIN/same-match auction conflict; report them separately.
5. **Buy Box / listing before PPC** — if an ASIN is losing the Buy Box or converting poorly, flag it
   as a listing problem; raising bids won't fix it.
6. **Generic ≠ specific, branded ≠ non-branded** — always split spend these ways; blended ACOS hides
   where the waste and the efficiency actually live.
7. **Don't infer tooling from campaign names** — describe structure from the bulk file evidence only.
8. **Identify columns by header name**, never by fixed position.
