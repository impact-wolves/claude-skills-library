# Competitor Comparison — plain-English guide

This guide explains, from zero, how to run the **Competitor Comparison** skill. Its job is to show **where your product stands against your competitors** in Amazon's search results — not by guessing, but from real data you export yourself.

In plain words, it answers:
- **Where do we stand?** Out of you and your competitors, who wins the most of the keyword "market," and are you near the top or the middle?
- **Which way are we trending?** Over the last 12 months, are we gaining or losing ground?
- **What did we lose this year?** Which important keywords slipped in the rankings?
- **Who ranks where, keyword by keyword?** (This is the big grid we call the **Data Dive**.)
- **Where are our ads wasting money?** Keywords where we rank well for free **and** still pay for ads on the same term.

You never share your Amazon login. You pull a few research exports and give them to Claude.

---

## A few words first (so nothing is confusing)

- **Organic rank** = where your product shows up in Amazon search **for free** (not an ad). Rank #1 is the top. Lower number = better.
- **Page 1** = the first page of results. Most shoppers never go past it.
- **Market share (here)** = of all the search traffic in your category, how much lands on *your* product versus competitors — measured by adding up the search volume of the keywords where each product sits on page 1.
- **Breadth vs depth** = "breadth" is ranking on *many* keywords; "depth" is ranking in the *top few* spots. You can be wide but shallow (on page 1 for lots of words, but rarely in the top 3 where the sales are). This skill makes that gap obvious.

You don't need to memorise these — the report explains itself — but they'll help the first time.

---

## What you get back

A single web-page report (an `.html` file you open in any browser) with five tabs:

1. **Where We Stand** — your position in the field (e.g. "#3 of 8"), your share %, how many keywords you rank on (breadth) versus how many top-10 spots you hold (depth), and whether your category rank went up or down this year. A plain-English verdict sits at the top.
2. **Share Trend (12 months)** — a line showing your sales-rank trend over the year (your "share" going up or down), plus bars comparing estimated revenue across the field.
3. **Rank Change (Year over Year)** — what rankings you gained and lost compared with a year ago, with the biggest losses called out.
4. **Keyword Rank Matrix — the Data Dive** — a big grid: every important keyword down the side, every competitor across the top, and each cell shows that product's rank, colour-coded. Your product shows two columns — your **ad** rank and your **organic** rank — side by side.
5. **Cannibalization** — keywords where you already rank near the top for free **and** run an ad on the same term, so the ad may be paying for clicks you'd get anyway.

There's also a short plain-English summary in the chat.

**Colour key for ranks:** green = top-10 (great), teal = positions 11–48 (rest of page 1), amber = 49+ (page 2 or worse), and a grey dot `·` = not ranked at all.

---

## The files you need — and exactly how to get them

This skill uses research tools, not Seller Central reports. You'll need **Helium 10** (paid) and **Keepa** (free/cheap). *(Menus in these tools change occasionally; look for the closest matching option.)*

### File 1 — Helium 10 **Cerebro** export (current) — the most important one
*What it is:* a spreadsheet that lists the keywords your product ranks for **and** shows how your chosen competitors rank on those same keywords.

*How to get it:*
1. Log in to **Helium 10** and open the **Cerebro** tool.
2. Enter **your product's ASIN** (its Amazon ID, like `B0ABC12345`).
3. **Add your competitors' ASINs** in the same search (Cerebro lets you compare several ASINs at once). Pick the 5–8 products that actually compete with you.
4. Run it, then **export** the results to a spreadsheet (`.xlsx`).

> Tip: if your Cerebro export can include the **sponsored (ad) rank** as well as the organic rank, include it — that powers the "ad rank" column and the Cannibalization tab.

### File 2 — Helium 10 **Cerebro** export from ~12 months ago
*What it is:* the same kind of file, but from about a year ago, so the skill can show what changed.

*How to get it:* if you saved a Cerebro export from last year, use it. If not, use Helium 10's **historical** rank data for your ASIN. If you can't get a year-old file at all, the skill still runs — it just skips the "Rank Change" tab.

### File 3 — **Keepa** category sales-rank history (your product)
*What it is:* your product's **Best Sellers Rank (BSR)** over the last 12 months. BSR is Amazon's popularity ranking inside a category (lower number = selling more). This becomes the "share trend" line.

*How to get it:*
1. Go to **[keepa.com](https://keepa.com)** and paste in your ASIN (or install the Keepa browser add-on and open your product page).
2. Open the **Sales Rank** history for the main category.
3. **Export / download** the history (Keepa offers a data export), covering the last 12 months.

### File 4 — Helium 10 **Xray** export (revenue of the field)
*What it is:* estimated monthly revenue for you and your competitors, used for the revenue-share bars.

*How to get it:*
1. On Amazon, search your main keyword (e.g. "organic plant food").
2. Open the **Helium 10 Xray** browser extension on that search page.
3. **Export** the product list (it includes estimated revenue) to a spreadsheet.

### Also tell Claude:
- **Your product's ASIN** (the "hero" product this report is about).
- **Which ASINs are the competitors** (the field).
- **The "niche"** — i.e. which general keywords count (for plant food: keep "plant food, fertilizer"; drop unrelated giant terms and other brands' names). If you're unsure, Claude will suggest one.

---

## How to run it (step by step)

1. **Install the skill** — see the main [INSTALL.md](../INSTALL.md). (Short version: add the `competitor-comparison` folder to Claude.)
2. **Start a new chat** with Claude.
3. **Drag in your files** (the Cerebro export, last year's Cerebro if you have it, the Keepa history, and the Xray export).
4. **Type:** *"Run the competitor / market-share analysis. My product is B0ABC12345 and the competitors are [list]. The niche is organic plant food."*
5. **Wait** while Claude builds the report and writes a summary.
6. **Open the report** (`.html`) in your browser.

---

## See the finished thing first

Open **[sample-market-analysis.html](sample-market-analysis.html)** in your browser to see exactly what a finished report looks like. The data in it is **made up** (fictional brands and ASINs) — it's only there to show the layout.

---

## Common questions

**Why does it need Helium 10 and Keepa?** Amazon doesn't tell you how your competitors rank — these tools estimate it. Cerebro gives the rankings, Keepa gives the sales-rank history, Xray gives the revenue estimates.

**What if I only have the current Cerebro file?** You'll still get most of the report (Where We Stand, the Data Dive, Cannibalization). You'll only miss the year-over-year trend tabs.

**Does it connect to Amazon?** No. It only reads the files you give it.

See **[SKILL.md](SKILL.md)** for the exact instructions Claude follows (the technical version).
