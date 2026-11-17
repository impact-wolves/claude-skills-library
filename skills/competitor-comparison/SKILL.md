---
name: competitor-comparison
description: >
  Builds the Impact Wolves "Competitor & Market-Share Analysis" — an interactive HTML dashboard that
  shows where a brand's hero ASIN stands against its competitor field: where we stand (share of the
  organic keyword market), the 12-month share trend, the year-over-year organic rank change, the
  Data Dive keyword rank matrix (every keyword, every competitor, colour-coded), and ad
  cannibalization (paid spend on terms we already own organically). Runs on reports the seller
  exports themselves — Helium 10 Cerebro, Keepa and Xray — no Seller Central access. Reuses a fixed
  HTML template; never redesigns it. Use whenever the user wants a competitor comparison, market
  share / share of voice, "where do we stand vs competitors", a Data Dive, a keyword rank matrix, a
  rank-change read, or a cannibalization check. Triggers on: "competitor comparison", "market
  share", "data dive", "rank matrix", "share of voice", "cannibalization", "who's winning the
  keywords".
---

# Competitor Comparison — Market-Share Analysis

Answers one question for a brand's hero ASIN: **how much of the organic keyword market do we win
versus the field, where are we losing ground, and where is paid spend wasted on terms we already
own?** The deliverable is a single self-contained interactive HTML dashboard.

Nothing connects to Seller Central — it runs on exports the seller pulls themselves.

---

## REUSE THE TEMPLATE — do not reinvent

The format is fixed. Reuse `sample-market-analysis.html` in this folder: keep **all of its CSS, its
JavaScript, its tab structure and its colour system** exactly. The HTML is fully data-driven from a
single embedded JavaScript object, `const D = {…}`. To build a report for a new account you **only
replace the `D` payload** (and the header title/subtitle) with that account's data — nothing else.
This keeps every report identical in look and behaviour across brands.

---

## STEP 1 — Collect the inputs

| Input | Source | Feeds |
|-------|--------|-------|
| **Cerebro reverse-ASIN export** (current) — your hero ASIN **plus the competitor ASINs**, with each keyword's organic rank per ASIN and the sponsored/ad rank for your ASIN | Helium 10 Cerebro | Where We Stand, Data Dive matrix, totals, Cannibalization |
| **Cerebro from ~12 months ago** (or H10 historical) for your ASIN | Helium 10 | Rank Change (YoY) |
| **Category BSR history** for your ASIN, last 12 months | Keepa | Share Trend |
| **Field revenue snapshot** (your ASIN + competitors) | Helium 10 Xray | Share Trend revenue bars |

Also confirm: the **hero ASIN**, the **competitor set** (which ASINs are the field), and the
**relevance niche** (which generic keywords count — see Step 3). If an input is missing, build the
tabs you can and say which tab is incomplete. Never invent ranks, revenue or BSR.

---

## STEP 2 — The five tabs (locked order)

1. **Where We Stand** — the verdict (breadth vs depth read) + 4 cards: our position (#N of field, % of
   category SV), keywords ranked, our top-10 keywords (the depth metric), subcategory BSR YoY.
2. **Share Trend (12 months)** — the Keepa monthly-average subcategory BSR line (inverted: up = better)
   as the share proxy, plus Xray revenue-share bars for the field.
3. **Rank Change (YoY)** — this-year vs last-year organic ranks: 4 cards (top-10 keywords, fell off
   page 1, fell out of top 10, page-1 keywords), a **losers** table (head terms that slipped or were
   lost) and a **gainers** table.
4. **Keyword Rank Matrix — Data Dive** — a totals-by-product table, then the keyword-by-keyword matrix
   (top ~55 keywords by search volume), one rank cell per competitor, colour-coded. Your ASIN shows
   **two columns: Ad rank (italic) and Organic**, so paid-carrying-organic gaps are visible.
5. **Cannibalization** — keywords where you rank organic top-15 **and** run a visible ad on the same
   term; the overlap tier and the suggested-bid column; action guidance in the finding card.

---

## STEP 3 — The math and conventions (locked)

- **Rank colour bands** (matrix + totals): green = rank ≤ 10 (top-10), teal = 11–48 (rest of page 1),
  amber = 49+ (page 2+), muted `·` = not ranked.
- **Page-1** = organic rank ≤ 48. **Top-10** = rank ≤ 10 (the depth metric that drives clicks/sales).
- **SV captured (page-1)** for an ASIN = sum of search volume of the keywords where it ranks page-1.
- **Share %** = an ASIN's SV captured ÷ the sum of SV captured across the whole field × 100. Weight by
  search volume — this is what neutralises the reverse-ASIN bias; never switch to a raw keyword count
  for the headline share.
- **Relevance filter** — the matrix keeps **generic category keywords only**. Exclude competitor/brand
  search terms and off-category mega-terms (for plant food: drop "bloom", "kelp", brand names). State
  that the matrix is filtered to relevant generic terms.
- **Cannibalization tier** — HIGH when organic rank is strong (top ~10) and a visible ad runs on the
  same term; the ad is likely paying for clicks organic would win for free.

---

## STEP 4 — Build and deliver

1. Copy `sample-market-analysis.html`. Replace the `D` payload with the account's data (schema below),
   and update the header `<h1>` / subtitle and the SAMPLE banner (remove it for a real client report).
2. Keep all CSS/JS/tabs unchanged. Save to `/mnt/user-data/outputs/<Brand>_Market_Analysis.html` and
   present it.
3. **Plain-words summary in chat** — lead with the headline (position in the field and the one thing
   that changed), then depth-vs-breadth, the biggest rank losses, and the cannibalization saving. Keep
   recommendations observational, not directives.

### `D` payload schema (keys the template reads)
```
marketplace, our_asin, our_name, niche, tot_kw, tot_sv,
order:[asin,…]                       // field order, leader first
names:{asin:display name}            // "(us)" / "(leader)" suffixes drive highlighting
totals:{asin:{name,ranked,page1,top10,sv_captured,sv_pct,sv_t10,sv_t10_pct}}
rows:[{kw,sv,relv,ranks:{asin:rank|null},our_sp}]   // relv = relevance %, our_sp = your ad rank
gaps:[…]                             // recoverable high-SV terms
bsr:[{m:"YYYY-MM",fert:rank}], bsr_first,bsr_last,bsr_best,bsr_worst
xray:[{asin,brand,price,bsr,rev,ours,share}]
cannib:[{kw,sv,org,spr,bid,tier}]    // org=organic rank, spr=ad rank
trend:{summary:{…},losers:[{kw,sv,r25,r26,kind}],gainers:[…]}
```

---

## Rules — never violate

1. **Reuse the template** — keep its CSS, JS and tab structure; only the `D` payload and header change.
2. **Never invent** a rank, revenue, BSR or ad position. Missing input → say the tab is incomplete.
3. **Weight share by search volume**; the headline is SV-weighted page-1 share, never a raw keyword count.
4. **Exclude brand/competitor and off-category terms** from the rank matrix; it is generic-term only.
5. **Every number traces to an export** (Cerebro / Keepa / Xray). Name the source on each tab.
6. **Cannibalization is a flag, not a cut** — recommend bid-down/harvest and measure, never a blind pause.
