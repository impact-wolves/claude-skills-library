# Three Claude Skills to Make Your Amazon Store Grow

**The same checks the Impact Wolves team runs on the Amazon accounts we manage â€” written down precisely enough that Claude runs them the same way every time, on your store rather than a generic one.**

`Free` Â· `No card` Â· `Runs on reports you export yourself`


---

## Start here: what is this, in plain words?

If you have never used a "Claude skill" before, read this part slowly. Everything is explained from zero.

**What is Claude?** Claude is an AI assistant (like a very capable chat assistant) made by Anthropic. You talk to it in a chat window at [claude.ai](https://claude.ai) or in the Claude app.

**What is a "skill"?** A skill is a text file of instructions that tells Claude exactly how to do one job, the same way every single time. Without a skill, if you ask Claude "audit my ads," you get a different answer each time depending on how you ask. With a skill installed, Claude follows a fixed recipe â€” the same steps, the same checks, the same report layout â€” no matter who runs it. Think of it like handing a new employee a laminated checklist instead of hoping they remember everything.

**What do these skills do?** Each skill reads a set of files **that you download yourself** from Amazon (and a couple of free/paid tools) and hands you back a clear report. You never give anyone your Amazon password. Nothing connects to your Seller Central account. You export the files, you give them to Claude, Claude gives you the report.

**What do I get at the end?** A single web-page report (an `.html` file) you can open in any browser, plus a plain-English summary in the chat. Every number in the report points back to a row in your own file, so you can check it yourself.

---

## What you need before you begin

1. **A Claude account** â€” go to [claude.ai](https://claude.ai) and sign up (there is a free tier). Skills work best on the paid plans, but you can start free.
2. **The ability to download reports from Amazon Seller Central** â€” you (or whoever runs your Amazon account) needs to be able to log in and download reports. You do **not** share that login with anyone; you just download files.
3. **For the Competitor Comparison skill only:** access to two research tools â€” **Helium 10** (a paid Amazon research tool) and **Keepa** (a free/cheap price-history tool). These are explained in that skill's own guide.

That's it. No coding. No installing software on your computer (unless you choose the advanced "Claude Code" route in [Install a skill](install.html)).

---

## The three skills

| # | Skill | In one sentence | Full guide |
|---|-------|-----------------|-----------|
| 01 | **Competitor Comparison** | Shows where your product stands against your competitors in the search results â€” who ranks where, how your share is trending, and where your ads are wasting money on keywords you already own. | [Competitor Comparison guide](skill.html?id=competitor-comparison) |
| 02 | **Full PPC Audit** | Reads your advertising reports and tells you where ad money is wasted, which keywords you're accidentally paying for twice, and which campaigns are proven winners that deserve more budget. | [Full PPC Audit guide](skill.html?id=full-ppc-audit) |
| 03 | **Listing Optimization** | Analyzes your Amazon listing research workbook and product context, then develops an optimization plan for listing images, A+ Content, or video. | [Listing Optimization guide](skill.html?id=listing-optimization) |

Each folder contains:
- `SKILL.md` â€” the instruction file Claude reads (this is the actual "skill").
- `README.md` â€” a plain-English guide for **you**, the human, explaining what to do.
- a sample report (for Competitor Comparison) so you can see exactly what the finished thing looks like.

---

## How it works â€” three simple steps

**Step 1 â€” Download your reports.** Amazon already creates these reports for you; you just have to download them. Each skill's guide tells you exactly which files and shows you where to click. You download, you do not try to read or understand them â€” that's Claude's job.

**Step 2 â€” Give the files to Claude.** Open a chat with the skill installed (see [installation guide](install.html)), drag your downloaded files into the chat, and type something like *"run the PPC audit on these."*

**Step 3 â€” Read what comes back.** Claude works through the checklist and hands you a report. It also writes a short summary in plain words. Every finding points at a specific row in your file so you can verify it yourself.

The whole thing takes about an afternoon, and most of that is just downloading the files.

---

## How to install the skills

Full click-by-click instructions are in **[installation guide](install.html)**. There are two ways:

- **The easy way (recommended for most people):** use Claude in your web browser or the Claude app, and add each skill folder in Settings.
- **The advanced way (for developers):** use "Claude Code" and drop the folders into a skills directory.

You do not need to understand both â€” pick the easy way unless you are a developer.

---

## Glossary â€” every term, explained simply

You do **not** need to know these to run the skills (Claude handles the thinking). This is here so nothing in the reports is confusing.

- **ASIN** â€” Amazon's ID code for a product. It looks like `B0ABC12345`. Every product on Amazon has one.
- **Listing** â€” your product's page on Amazon (the title, bullet points, photos, and description).
- **Organic rank** â€” where your product shows up in Amazon's search results *for free* (not an ad). Rank #1 means first result. Lower number = better.
- **Page 1** â€” the first page of Amazon search results. Most shoppers never look past it.
- **Keyword / search term** â€” the words a shopper types into Amazon's search box, like "bbq gloves."
- **PPC** â€” "Pay-Per-Click." These are the ads you run on Amazon; you pay each time someone clicks.
- **Campaign** â€” one advertising "bucket" in your ad account that holds keywords and a daily budget.
- **ACOS** â€” "Advertising Cost of Sales." Of the sales your ads made, what % was spent on the ads. Example: spend $30 to make $100 in ad sales = 30% ACOS. Lower is usually better.
- **TACOS** â€” "Total ACOS." Your ad spend compared to your *total* sales (ads + organic). Shows how dependent you are on ads overall.
- **ROAS** â€” "Return On Ad Spend." The opposite way of looking at ACOS: sales Ã· ad spend. Higher is better.
- **Bulk file** â€” one big spreadsheet Amazon lets you download that contains your whole ad account (every campaign, keyword, bid, and budget).
- **Search Term Report (STR)** â€” a report showing the exact phrases shoppers typed that triggered your ads, and how each performed.
- **Business Report** â€” Amazon's report of your sales, traffic, and "Buy Box" by product.
- **Buy Box** â€” the "Add to Cart" button on a listing. If you "lose the Buy Box," shoppers can't easily buy from you even if they're on your page.
- **Brand Analytics / SQP (Search Query Performance)** â€” a report (for brand-registered sellers) showing, for each search term, how big a share of the clicks and sales you win versus the whole market.
- **Helium 10 / Cerebro / Xray** â€” Helium 10 is a research tool. "Cerebro" finds which keywords a product ranks for. "Xray" estimates competitors' sales/revenue.
- **Keepa** â€” a free/cheap tool that tracks a product's price and sales-rank history over time.
- **BSR** â€” "Best Sellers Rank." Amazon's popularity ranking inside a category. Lower number = selling more.
- **Data Dive** â€” our name for the big grid that shows, keyword by keyword, where you and every competitor rank. It makes your strengths and gaps easy to see at a glance.

---

## Frequently asked questions

**Do I have to give you access to my Amazon account?**
No. Everything runs on reports you download yourself. Nothing connects to your Seller Central account and you never hand over a login or password.

**Is this really free?**
Yes â€” the skills in this repository are free to download and use. (The Competitor Comparison skill needs data from Helium 10 and Keepa, which are separate paid tools, but the skill itself is free.)

**I've never used Claude before. Can I still do this?**
Yes. Follow [installation guide](install.html) step by step. If you can download a file and drag it into a chat window, you can run these.

**What size of store is this for?**
Any size â€” from a handful of products to thousands of campaigns. What a run finds depends entirely on what's in your own data.

**How long does it take?**
About an afternoon, and most of that is downloading the reports. The runs themselves are quick.

---

## Want a human to run it with you?

Handing over the skills is the easy bit. If you'd like a real person from the Impact Wolves team to run these on your own account the first time, read the output with you, and give you a straight opinion on what they'd do and why â€” [book a consultation call](https://impactwolves.com/three-claude-skills/).

---

## Disclaimer

Â© 2026 Impact Wolves. Amazon and Claude are trademarks of their respective owners; Impact Wolves is not affiliated with either. Example results referenced in our materials are from individual client accounts and are not a guarantee of what any other store will find. These skills are provided as-is under the [MIT License](LICENSE).
