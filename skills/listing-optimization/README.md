# Amazon Listing Optimization Workflow

## 1. Purpose

This guide explains how to run the IW Amazon Listing Optimization workflow in Claude. It is intended for team members who need to repeat the process for a product listing.

The workflow uses:
- The **Listing Optimisation skill file** to instruct Claude how to run the analysis.
- An **Amazon listing URL** to identify the product and ASIN.
- An **Excel research workbook** containing the data used in the analysis.
- Product and competitor images or A+ Content screenshots, depending on the optimization path selected.

## 2. Files required

Before starting, make sure you have the following. The detailed data-collection process is described in Section 3:

| File / input | Purpose |
|---|---|
| `listing-optimization` skill folder (`SKILL.md` + `references/`) | The skill Claude reads. Installed once as a skill folder — not uploaded per chat. |
| Excel research workbook (`.xlsx`) | Contains the research data used by the analysis modules. |
| Amazon listing URL | Identifies the product being analyzed. |
| Product and competitor image ZIP | Required only for Listing Images Optimization. |
| A+ Content screenshots | Required only for A+ Content Optimization. |

Keep the original filenames and folder structure (including the `references` folder) and do not edit the skill instructions unless the workflow owner has approved the change.

The skill is named `amazon-listing-analyst` in `SKILL.md`. The package folder is named `listing-optimization` and contains `README.md`, `SKILL.md`, and these reference files:

- `references/modules_0_7.md` - Stage 1 workbook analysis.
- `references/modules_8_10_images.md` - Listing Images path.
- `references/modules_8_10_aplus.md` - A+ Content path.
- `references/modules_8_10_video.md` - Listing Video path.

> The skill folder (with this README inside it) is provided together. The Excel workbook is a separate required input that you prepare per product using the steps in Section 3.

## 3. Collect the research data for the Excel workbook

Prepare the workbook using the following sources and process. Use the target ASIN (the ASIN being researched) alongside the competitor data wherever the workflow requires it.

### A. Titles, Bullet Points and Customer Reviews

1. Open **Product Opportunity Explorer (POE)** in Seller Central.
2. Find the relevant product niche.
3. Identify the **top five click-share holders** in that niche.
4. Collect the relevant product data for those five leading click-share holders.
5. Add the target product's ASIN and its relevant data alongside the competitor data in the workbook.

Use the collected niche and competitor information to populate the workbook's **Titles**, **Bullet Points** and **Customer Review AI Summary** tabs, as applicable to the data being gathered.

### B. Brand Analytics

1. Open **Brand Analytics** in Seller Central.
2. Download the **Search Query Performance** report.
3. Select the most recent completed quarter as the reporting period.
4. Add the downloaded report data to the **Brand analytics** tab in the workbook.

### C. Demographics

1. In **Brand Analytics**, use the same reporting approach and relevant recent-quarter time period.
2. Download the **Demographics** data.
3. Add the downloaded data to the **Demographics** tab.

### D. Positive and Negative Customer Review Insights (POE)

1. Open **Product Opportunity Explorer**.
2. Select the relevant competitor/product in the niche.
3. Open the available **Customer Review Insights** option.
4. Download or collect the positive customer review insights and add them to the **POE Positive** tab.
5. Download or collect the negative customer review insights and add them to the **POE Negative** tab.

Keep positive and negative insights in their corresponding tabs. Do not combine them.

### E. Listing image ZIP folder

Along with the completed Excel workbook, prepare one ZIP folder containing:
- All images from your own product listing.
- Listing images from the **top three competitors**.

Keep the product and competitor images identifiable in the ZIP (for example, by using separate folders or clear filenames) so Claude can distinguish your listing from each competitor's listing.

## 4. Files to provide to Claude

Once the research has been collected, the inputs for Claude are:

1. The installed `listing-optimization` skill (its `SKILL.md` + `references/` folder).
2. The completed Excel research workbook.
3. The Amazon listing URL for the target product.
4. A ZIP folder containing your listing images and the top three competitors' listing images (for the Listing Images path).

The README and skill are shared together as the workflow guide and instructions. The Excel workbook and image ZIP are prepared for the specific product being researched.

## 5. Start the workflow in Claude

**One-time setup:** install the skill in Claude. In the web app or desktop app, open Settings and add the `listing-optimization` skill folder (the folder containing `SKILL.md` and its `references` folder). Install the complete folder — if the `references` folder is missing, Modules 0–7 will not run. (Advanced: in Claude Code, place the folder in your skills directory.)

Then, for each product:

1. Open Claude and start a new conversation (the skill must be installed).
2. Upload the completed Excel research workbook.
3. Paste the Amazon product listing URL.
4. Ask Claude to start the IW Amazon listing analysis workflow.

Claude should check that the required inputs are available before beginning. If a required Excel sheet is missing or named differently, follow the skill's instructions and resolve the issue before continuing.

## 6. Stage 1 — Modules 0–7: Excel research analysis

Modules 0–7 are the first stage of the workflow and must be completed in order. Do not skip a module or a required field.

For each module, Claude is instructed to provide:
- A Markdown table.
- A summary of 3–5 key bullet points.
- A brief conclusion of 2–3 sentences.

If a required worksheet is missing, Claude should list the missing worksheet(s) and stop rather than proceeding with incomplete data.

The skill instructions identify these required Excel worksheet names:

- `Brand Analytics`
- `POE Positive`
- `POE Negative`
- `Customer Review AI Summary`
- `Demographics`
- `Bullet Points`

The workbook may also contain additional tabs used for listing information or image references. Do not rename, remove, or assume the purpose of a worksheet without checking the current skill instructions.

**Important:** Modules 0–7 are eight numbered modules (0, 1, 2, 3, 4, 5, 6 and 7). Their detailed field-by-field analysis instructions are defined in the skill's `references/modules_0_7.md` reference file. Follow that reference for the exact module names, inputs, calculations and outputs.

## 7. Choose the optimization path after Modules 0–7

When Stage 1 is complete, Claude presents three paths:

### Path A — Listing Images Optimization

1. Choose **Listing Images Optimization**.
2. Upload your own product listing images.
3. Upload all relevant competitor listing images.
4. Upload competitor folders one at a time if needed.
5. Wait until all images have been uploaded.
6. Send the confirmation: **“All images uploaded — please proceed.”**
7. Claude then runs Modules 8, 9 and 10 using all uploaded images in one analysis pass.

Do not ask Claude to begin the image analysis before all images are uploaded and the confirmation has been sent.

### Path B — A+ Content Optimization

1. Choose **A+ Content Optimization**.
2. Upload screenshots showing your complete A+ Content, including every module.
3. Upload the complete A+ Content screenshot sets for all relevant competitors.
4. Name competitor screenshot files with the competitor ASIN.
5. Send the confirmation: **“All screenshots uploaded — please proceed.”**
6. Claude then runs Modules 8, 9 and 10 using all uploaded screenshots in one analysis pass.

### Path C — Listing Video Strategy

1. Choose **Listing Video Strategy**.
2. No additional upload is required by the skill.
3. Claude uses the completed Modules 0–7 analysis to create the video strategy report.

## 8. Final consolidated report

After Modules 8–10 are complete (Paths A and B), Claude creates one consolidated report. It should combine the findings from Modules 0–7 with the optimization-specific audit, rather than simply placing the new modules at the end.

The report is intended to be usable by the design or production team.

For the Listing Video path, Claude generates the video strategy report based on the Modules 0–7 findings.

## 9. Listing Images path — next steps

After the Listing Images analysis and consolidated report are complete, the skill provides further options:

1. **A+ Content Optimization:** Move to the A+ Content path.
2. **Listing Video Strategy:** Move to the Listing Video path.
3. **Save report and finish:** Export the report as a Word document if the required document-export capability is available.

Follow the skill instructions for the exact continuation steps.

## 10. Important workflow rules

- Always complete Modules 0–7 before Modules 8–10.
- Run modules in the specified order.
- Do not skip required fields.
- Do not guess or invent data; use the uploaded files.
- If a worksheet name differs from the expected name, flag it and ask before proceeding.
- For Listing Images and A+ Content, upload all assets before confirming that the upload is complete.
- Apply the Amazon Main Image Compliance Rules in the skill when auditing or recommending changes to the main image.
- If an output stops partway through, send: **“Continue from where you left off.”**
- If Claude skips a field, identify it directly, for example: **“You skipped [field]. Please complete it.”**

## 11. Main image compliance reminder

The skill file contains specific Amazon main image rules. These rules apply to the main image only. In particular, the skill requires a pure white background, the product to fill at least 85% of the frame, the complete product to be visible, and no text, logos or graphic overlays.

Always refer to the full **Amazon Main Image Compliance Rules** section in `SKILL.md` before auditing or recommending a main image change.

## 12. Troubleshooting

| Issue | What to do |
|---|---|
| A required Excel worksheet is missing | Check the workbook against the required worksheet names and provide the correct workbook. |
| A worksheet has a different name | Do not assume it is equivalent. Ask the workflow owner to confirm the correct name. |
| Claude stops before completing a module | Send “Continue from where you left off.” |
| A module field is missing | Name the skipped field and ask Claude to complete it. |
| Image analysis starts before all assets are uploaded | Stop and upload the remaining assets; confirm only when all uploads are complete. |
| The wrong optimization path was selected | Refer to the skill instructions and choose the correct path after Stage 1. |

## 13. Before sharing or running the workflow

- Install the latest `listing-optimization` skill folder (`SKILL.md` + `references/`).
- Download the correct Excel research workbook.
- Confirm the Amazon listing URL.
- Check that the required Excel worksheets are present.
- Confirm the skill is installed, then upload the workbook and paste the URL in a chat.
- Complete Modules 0–7 in order.
- Select the required optimization path.
- Upload all additional assets required for that path.
- Confirm all uploads before asking Claude to run the visual audit.

---

**Workflow owner:** Impact Wolves  
**Last updated:** 2026-11-17
