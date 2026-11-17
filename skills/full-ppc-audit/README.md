# Full PPC Audit — plain-English guide

This guide explains, from zero, how to run the **Full PPC Audit** skill. "PPC" means "Pay-Per-Click" — your Amazon ads. This skill reads your advertising reports and tells you three things:

1. **Where your ad money is being wasted** (spend that made no sales).
2. **Which keywords you're paying for twice** (your own ads competing against each other — "bidding against yourself").
3. **Which campaigns are proven winners** that deserve a bigger budget.

It also shows your overall scorecard (ACOS, TACOS, ROAS), a per-product breakdown, and which search terms you should "graduate" into their own exact-match keyword to grow.

You never share your Amazon login. You download four reports yourself and give them to Claude.

---

## What you get back

A single web-page report (an `.html` file you open in any browser) with these tabs:

1. **Scorecard** — the big numbers: total sales, ad spend, ad sales, ACOS, TACOS, ROAS, and how many of your campaigns are actually spending money.
2. **ASINs & Brands** — each product, its ad sales, total sales, ACOS, **TACOS**, and Buy Box.
3. **PPC Breakdown** — where the spend sits (match types, generic vs specific keywords, branded vs non-branded, product-targeting).
4. **Keywords** — split into two lists: **① things to turn off** (wasted/duplicated keywords) and **② things to scale** (winning search terms to grow).
5. **STR** — the full list of winning search terms to "harvest" (explained below).
6. **Market Share** — from Brand Analytics: which search terms you win and which you have no share of.
7. **Structure** — how your ad account is built (how many campaigns, naming patterns, budgets).

Plus a short plain-English summary in the chat, leading with the single most expensive problem.

---

## The four files you need to download

Download all four for the **same date range** (a full recent month is ideal — e.g. the 1st to the 30th). Below, each one is explained with where to find it. *(Amazon's menus change their wording sometimes; if a name is slightly different, look for the closest match.)*

### File 1 — Sponsored Products **bulk file**
*What it is:* one big spreadsheet containing your entire ad account — every campaign, keyword, bid, and budget. In the Impact Wolves setup this file also includes the **Search Term Report** and the **advertised-product** data as extra sheets, so this one file covers most of the audit.

*How to get it:*
1. Log in to **Amazon Seller Central**.
2. Go to **Advertising → Campaign Manager** (or the Amazon Ads console).
3. Find **Bulk operations**.
4. Request a **custom date range** (your chosen month) and **download** the spreadsheet (`.xlsx`).

> If your bulk file does **not** include the Search Term Report and advertised-product sheets, also download those two reports separately from the Ads console and add them. If it does include them (as ours does), you're done with one file.

### File 2 — **Business Report**
*What it is:* your sales and traffic per product, including the all-important **Buy Box %**. The audit needs this to calculate TACOS and to spot products losing the Buy Box.

*How to get it:*
1. In **Seller Central**, open the menu and go to **Reports → Business Reports**.
2. In the left menu, under "By ASIN," choose **Detail Page Sales and Traffic by Child Item**.
3. Set your date range and click **Download** (CSV).

### File 3 — **Brand Analytics → Search Query Performance (SQP)**
*What it is:* for each search term, how big a slice of the clicks and purchases you win versus the whole market. This powers the "Market Share" tab. *(You need Brand Registry for this; if you don't have it, the audit still runs — it just skips the Market Share tab.)*

*How to get it:*
1. In **Seller Central**, go to **Brands → Brand Analytics**.
2. Open **Search Query Performance**.
3. Choose your brand/ASIN and the time period, then **Download**.

### (Optional) Your **target ACOS**
If you know the ACOS you're aiming for (or your profit margin so Claude can work out a break-even ACOS), tell Claude when you run it. If you don't know, Claude will state the number it assumed.

---

## How to run it (step by step)

1. **Install the skill** — see the main [INSTALL.md](../INSTALL.md). (Short version: add the `full-ppc-audit` folder to Claude.)
2. **Start a new chat** with Claude.
3. **Drag your downloaded files** into the chat (the bulk file, the Business Report, and the SQP file).
4. **Type:** *"Run the full PPC audit on these files. My target ACOS is 30%."* (Change the number, or leave it out.)
5. **Wait** while Claude works through the checklist. It builds the report and writes a summary.
6. **Open the report** (the `.html` file) in your browser and read the chat summary.

---

## How to read the key findings

- **"Zero-sale spend"** = money spent on search terms that made **no** sales. This is the first thing to turn off (add them as "negative keywords").
- **"Paying for it twice"** = the same product bidding on the same keyword in several campaigns at once, so your own ads push up your own cost. Fix by keeping one campaign per keyword.
- **"Scaling opportunity"** = a search term from a broad/phrase/auto campaign that is **converting well** (its ACOS is **below your account's overall ACOS**) and has **more than 2 orders**, but isn't yet set up as its own exact-match keyword. "Graduating" it to exact match lets you control its bid and defend the ranking. The full list is on the **STR** tab.
- **Colour meaning:** red = problem/wasted, orange = watch, green = healthy/ready to grow, blue = information.

---

## Common questions

**Do I need all four files?** The bulk file and Business Report are essential. The SQP file is optional (without it you lose only the Market Share tab). If something's missing, Claude runs what it can and tells you which tab is incomplete.

**Will it change my ads?** No. It only reads your downloaded files and writes a report. You decide what to change.

**Does it connect to Amazon?** No. It only reads the files you hand it.

See **[SKILL.md](SKILL.md)** for the exact instructions Claude follows (the technical version).
