# How to install the skills — step by step

This guide explains how to add the skills to Claude. No coding is needed for the recommended method.

Each skill is a folder containing Claude's instructions and a human-readable guide:

```
three-claude-skills/
├── competitor-comparison/
│   ├── SKILL.md                  (instructions Claude reads)
│   ├── README.md                 (guide for you)
│   └── sample-market-analysis.html
├── full-ppc-audit/
│   ├── SKILL.md                  (instructions Claude reads)
│   └── README.md                 (guide for you)
└── listing-optimization/
    ├── SKILL.md                  (instructions Claude reads)
    └── README.md                 (guide for you)
```

You can install one skill or all three. The skills only read files you provide in the chat; they do not connect to your Amazon account.

---

## First: download the skill you want

1. Open the Claude Skills Library website hosted on GitHub Pages.
2. Choose Competitor Comparison, Full PPC Audit, or Listing Optimization.
3. On that skill's page, click **Download skill ZIP** and save the ZIP to your computer.
4. Repeat for any other skills you want to install. Each ZIP contains that skill's folder.

You do not need to download or extract the whole GitHub repository.

---

## The easy way — Claude in your browser or the app (recommended)

1. Log in to [claude.ai](https://claude.ai) or open the Claude app.
2. Open **Settings** and look for **Skills** (it may be under **Capabilities**).
3. Choose **Add** or **Upload a skill**.
4. Upload the skill ZIP you downloaded. If Claude asks for a folder instead of a ZIP, extract the ZIP first and upload that skill's folder.
5. Repeat for each skill you want to install.
6. Start a new chat. Claude will use the matching skill when you describe the task or attach the relevant files.

If you do not see a Skills option in Settings, your plan may not include custom skills. You can still paste the contents of a skill's `SKILL.md` into a chat and attach your reports; Claude will follow those instructions for that conversation.

---

## The advanced way — Claude Code (for developers)

Extract each skill ZIP, then put the skill folder into either:

- **One project:** `.claude/skills/` inside your project.
- **All projects:** `~/.claude/skills/` in your home folder.

For example, from the folder containing the extracted skill folders:

```bash
cp -r competitor-comparison full-ppc-audit listing-optimization ~/.claude/skills/
```

Start Claude Code in the relevant location. Claude loads the skill when the task or files match.

---

## After installing — how to use a skill

1. **Gather the reports or research files** required by the skill. Open its page in the library for its instructions:
   - [Competitor Comparison skill page](skill.html?id=competitor-comparison)
   - [Full PPC Audit skill page](skill.html?id=full-ppc-audit)
   - [Listing Optimization skill page](skill.html?id=listing-optimization)
2. **Open a new chat** with Claude.
3. **Attach the files** to the chat.
4. **Ask Claude to run the skill** in plain words — for example, “run a full PPC audit” or “run the competitor market-share analysis; my ASIN is B0ABC12345.”
5. Claude follows the skill's instructions and gives you a report and a summary. Findings refer back to your files so you can check them.

To return to the library, use the [main page](index.html).