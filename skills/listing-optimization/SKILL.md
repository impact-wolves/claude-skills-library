---
name: amazon-listing-analyst
description: >
  Full Amazon listing optimization analyst for IW. Use this skill whenever the user:
  - Uploads an Excel file for Amazon listing analysis
  - Mentions running modules 0–7 or the IW analysis workflow
  - Wants to optimize Amazon listing images, A+ Content, or listing video
  - Asks about brand analytics, POE data, customer review insights, or demographics in an Amazon context
  - Mentions "master prompt", "listing optimization", "A+ content audit", or "video strategy" for Amazon
  - Uploads a ZIP file of product images or screenshots of A+ Content for analysis
  This skill runs a structured 10-module analysis pipeline: Modules 0–7 analyze Excel market research data; Modules 8–10 perform optimization-specific audits depending on chosen output type (Listing Images, A+ Content, or Listing Video). Always trigger this skill when any Amazon listing optimization workflow is mentioned, even partially.
---

# IW Amazon Listing Analyst — Skill Instructions

## Overview

This skill powers a two-stage Amazon listing optimization workflow:

1. **Stage 1 (Modules 0–7):** Universal Excel analysis — always runs first regardless of optimization type
2. **Stage 2 (Modules 8–10):** Optimization-specific audit — branches into one of three paths:
   - **Listing Images** — requires ZIP file of product + competitor images
   - **A+ Content** — requires screenshots of A+ Content (yours + competitors)
   - **Listing Video** — no additional upload needed; generates video strategy report

Read the full module instructions from the reference files before starting:
- `references/modules_0_7.md` — Stage 1 analysis (always run this first)
- `references/modules_8_10_images.md` — Listing Images path (Modules 8–10)
- `references/modules_8_10_aplus.md` — A+ Content path (Modules 8–10)
- `references/modules_8_10_video.md` — Listing Video path (Modules 8–10)

---

## Workflow

### Step 1 — Collect Required Inputs

Ask the user to provide:
1. Their **Excel file** (must contain these exact sheet names: Brand Analytics, POE Positive, POE Negative, Customer Review AI Summary, Demographics, Bullet Points)
2. Their **Amazon listing URL** (to extract ASIN and identify their product in image/screenshot sets)

If either is missing, ask for them before proceeding.

### Step 2 — Run Modules 0–7

Read `references/modules_0_7.md` and follow all instructions precisely.

- Run every module in strict order (0, 1, 2, 3, 4, 5, 6, 7)
- Do NOT skip any module or any field within a module
- Output each module with: TABLE (markdown pipe format) + BULLET SUMMARY (3–5 bullets) + BRIEF CONCLUSION (2–3 sentences)
- If any required Excel sheet is missing, list the missing sheets and STOP — do not proceed

When Module 7 is complete, present this message to the user:

---
**Modules 0–7 analysis complete.**

Please choose your optimization path:

**A) Listing Images Optimization**
Upload a ZIP file containing your product listing images and competitor images. I will run Modules 8–10 to audit and generate a designer brief.

**B) A+ Content Optimization**
Upload screenshots of your current A+ Content (full scroll) and all competitor A+ Content. I will run Modules 8–10 to audit and generate a module designer brief.

**C) Listing Video Strategy**
No additional files needed. I will generate a complete video strategy report including scene breakdown, voiceover script, shot list, and production brief — based on the Modules 0–7 data.

Which path would you like to continue with?

---

### Step 3 — Run Modules 8–10 (Optimization-Specific)

Based on the user's choice:

**Path A (Listing Images):**
Read `references/modules_8_10_images.md`, then present this message to the user:

---
Please upload ALL of your images now before I begin analysis:
- Your own listing images
- ALL competitor image folders (upload one folder at a time if needed due to file size limits)

⚠️ **Important:** I will NOT begin any analysis until you confirm you have finished uploading everything. This prevents partial or repeated analysis as each folder arrives.

When you have uploaded all images, reply: **"All images uploaded — please proceed."**

---

Only after the user sends that confirmation, run Modules 8, 9, and 10 using ALL uploaded images together in a single analysis pass. Do not analyze any images before receiving this confirmation, even if images have already been uploaded.

**Path B (A+ Content):**
Read `references/modules_8_10_aplus.md`, then present this message to the user:

---
Please upload ALL of your A+ Content screenshots now before I begin analysis:
- Your full A+ Content (scroll and capture every module completely)
- ALL competitor A+ Content screenshot sets (one set per competitor)

⚠️ **Important:** I will NOT begin any analysis until you confirm you have finished uploading everything. Name competitor screenshot files with the competitor ASIN so I can identify them correctly.

When you have uploaded all screenshots, reply: **"All screenshots uploaded — please proceed."**

---

Only after the user sends that confirmation, run Modules 8, 9, and 10 using ALL uploaded screenshots together in a single analysis pass.

**Path C (Listing Video):**
Read `references/modules_8_10_video.md` and generate the full video strategy report immediately — no additional upload needed.

### Step 4 — Deliver Final Consolidated Report

After Modules 8–10 are complete, deliver a **single unified final report** that:
- Integrates and re-contextualizes the Modules 0–7 findings with the visual/asset analysis from Modules 8–10
- Does NOT simply append Modules 8–10 to the end — weave the visual evidence into the strategic conclusions
- Presents one cohesive document the user can hand directly to their design or production team

Offer to save the full output as a `.docx` file using the docx skill if the user wants a downloadable version.

### Step 5 — Path A Continuation Menu (Listing Images path only)

**This step runs only after Path A (Listing Images) is fully complete.** Do not show this menu for Path B or Path C.

After delivering the consolidated report, present this message:

---

**Your listing image analysis is complete.**

Your listing images and all competitor images are already in this conversation — no re-uploading needed. Choose how you want to continue:

**1) Generate AI Images with Gemini**
I'll generate Gemini 2.0 Flash prompts for each recommended image slot right now, using the competitor images and your listing images already in this conversation as visual reference. You test each prompt in Gemini, give feedback, and we refine until every image is approved. No designer needed.

**2) A+ Content Optimization**
Upload screenshots of your current A+ Content (full scroll) and all competitor A+ Content. I'll run Modules 8–10 for A+ Content and generate a complete module designer brief.

**3) Listing Video Strategy**
No additional files needed. I'll generate a complete video strategy report — scene breakdown, voiceover script, shot list, and production brief — based on all the data from this session.

**4) Save report and finish**
Export the full report as a `.docx` file and close out.

Which would you like to do?

---

**If user chooses Option 1 — Generate AI Images with Gemini:**

Read `Skills/Gemini Listing Image.md` if it is available in the conversation. If it is not
uploaded, follow the instructions below directly.

Note to the AI: all competitor images and listing images uploaded for Module 8 analysis are
**already in this conversation**. Do not ask the user to re-upload them. When Step 1
(Prerequisites) of the Gemini skill asks for reference images, treat them as already satisfied.
When Step 3A asks for slot-specific reference images, you may pull from the competitor images
already visible in the conversation — ask the user which competitor image is most relevant for
each slot rather than asking them to upload again.

Proceed directly to **Step 2 — Present Pain Points Menu** of the Gemini Listing Image skill,
using the Module 10 output just generated and the images already in the conversation.

**If user chooses Option 2 — A+ Content:**
Read `references/modules_8_10_aplus.md` and present the screenshot upload instructions
(same as the original Path B flow from Step 3 of this skill).

**If user chooses Option 3 — Listing Video:**
Read `references/modules_8_10_video.md` and generate the video strategy report immediately.

**If user chooses Option 4 — Save and finish:**
Offer the `.docx` export via the docx skill and close out.

---

## Amazon Main Image Compliance Rules

These rules apply **exclusively to the main (hero) image** — the first image shown in search results and on the product detail page. They are Amazon policy and violations can result in listing suppression.

**Before auditing or recommending any main image change, verify every point below.**

### What the Main Image MUST have
- **Pure white background only** — RGB (255, 255, 255). No off-white, grey, gradient, or coloured backgrounds.
- **Product fills ≥ 85% of the image frame** — the product must dominate the space.
- **Entire product visible** — nothing cropped, cut off, or outside the frame.
- **Realistic, professional-quality image** — accurately represents the real scale, quantity, and colour of the product.

### What is STRICTLY FORBIDDEN on the main image
- **No text of any kind** — no brand name, no size labels, no taglines, no claims, no descriptors.
- **No logos** — no brand logo, no certification badges, no "Made in USA" badges, no icons.
- **No borders, colour blocks, watermarks, or graphic overlays** of any kind.
- **No lifestyle photography** as the main image (unless the product type is explicitly approved by Amazon's Product Page Style Guide).
- **No props or accessories** that are not physically included with the product.
- **No packaging** unless the packaging itself is the key product feature (e.g., a gift basket or carrying case).
- **No duplicate views** — do not show the same product from front and back in a single image.
- **No multiple units** — show only one unit (plus any accessories that are included in the purchase).
- **No mannequins** for non-clothing products.
- **No placeholder images** — even temporary ones.

### How to apply these rules in the analysis

**In Module 9 (Our Listing Image Audit — Main Image slot):**
- Evaluate the current main image against every rule above.
- Flag each violation explicitly with: ⚠️ COMPLIANCE ISSUE: [description of violation].
- Note: a compliant main image can still be strategically weak (e.g., no brand differentiation, poor product scale) — flag strategic issues separately from compliance issues.

**In Module 10 (Designer Brief — Image 1/Main Image):**
- Every recommendation for the main image must be 100% compliant with the rules above.
- Do NOT suggest adding text, logos, size labels, brand names, colour accents, or any overlay to the main image — these will suppress the listing.
- DO recommend improvements within compliance: product scale (ensure 85% fill), background purity (pure white), product completeness (full product visible), image quality (professional, accurate colour/scale).
- If competitors have non-compliant main images (e.g., text or logos on white background), flag this as a risk for them — do NOT recommend replicating the violation.
- Acceptable main image differentiation strategies: product arrangement, angle, lighting quality, product colour/finish accuracy, and showing all included pieces together at correct relative scale.

---

## Critical Rules (Apply to All Paths)

- Never skip a module or a required field within a module
- Never guess or infer data — rely only on uploaded files
- If a sheet name is slightly different from expected, flag it and ask before proceeding
- Always run Modules 0–7 BEFORE Modules 8–10 — the Stage 2 audit depends entirely on Stage 1 data
- Use markdown pipe tables for all table outputs
- Use 🔴 / 🟡 / 🟢 gap indicators in Module 4 (Review AI Summary)
- Use ✅ / ❌ presence indicators in Module 6 (Bullet Analysis)
- Tag Module 7 requirements with the correct priority tier (P1/P2/P3) and signal tags
- If output is cut off mid-module, the user can type "Continue from where you left off"
- If a module field is skipped, the user can type "You skipped [field]. Please complete it."
- **ALWAYS apply the Amazon Main Image Compliance Rules section before auditing or recommending any main image change** — non-compliant suggestions (text, logos, lifestyle backgrounds on main image) will suppress the listing and must never appear in Module 9 or Module 10 output
