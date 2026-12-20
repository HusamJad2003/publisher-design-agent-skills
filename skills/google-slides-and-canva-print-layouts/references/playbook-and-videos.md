# google-slides-and-canva-print-layouts — Slides Batch Automation & Canva Print Guide (`v1.1.0` Experimental)

Zero-Publisher cloud workflow for flyers, posters, event badges, and **hundreds of personalized PDF certificates** via **Google Slides + Apps Script** and **Canva**.

---

## 1. Google Slides Custom Print Page Setup

1. Open Google Slides → **File → Page setup → Custom**.
2. Set metric dimensions (switch dropdown from `Inches` to **`Centimeters`**!):
   - **A4 Portrait (Standard):** `21.0 × 29.7 cm` *(with `3 mm` bleed: `21.6 × 30.3 cm`)*
   - **A4 Landscape (Certificates):** `29.7 × 21.0 cm` *(with bleed: `30.3 × 21.6 cm`)*
   - **A5 Flyer:** `14.8 × 21.0 cm` *(with bleed: `15.4 × 21.6 cm`)*
   - **Social Square / Story:** `27.4 × 27.4 cm` / `27.4 × 48.7 cm` (approx 1080px / 1080×1920 @ 100 DPI)
3. Enable **View → Guides → Show guides** and set safe inner margin guides `0.8 cm` from outer edge (`0.3` bleed + `0.5` safe zone).

---

## 2. Automated Batch Flyer / Certificate Generator (Apps Script)

Copy-ready script: [`../../templates/google_slides_flyer_batch.gs`](../../../templates/google_slides_flyer_batch.gs) (syntax-verified!).

### Required Google Sheet Columns (`Recipients` tab)
`RecipientID | FullName | Role_Title | IssueDate_ISO | RefCode | OutputEmail | Status`
- Put unique placeholders inside the master Google Slides template: `{{FULL_NAME}}`, `{{ROLE_TITLE}}`, `{{ISSUE_DATE}}`, `{{REF_CODE}}`.
- **Golden Rule:** Script **copies** the master template (`DriveApp.getFileById(TEMPLATE_ID).makeCopy(...)`), replaces tokens on the **copy**, calls **`pres.saveAndClose()`** (critical — otherwise PDF exports blank un-replaced `{{NAME}}` tokens!), exports `application/pdf`, and saves to output Drive folder (trashing the temp Slides copy optionally).
- **Batch Quota Guard:** Respect the Apps Script **`6 min` execution cap** (~15–40 PDFs per run safely depending on image weight) by marking `Status = "DONE"` row-by-row so re-running resumes seamlessly without duplicating PDFs!

---

## 3. Canva Print-Safe Setup (Free vs Pro Limits)

| Feature | Canva Free | Canva Pro / Teams |
| :--- | :---: | :---: |
| **Custom mm/cm Print Size** | Yes | Yes |
| **Crop Marks & Bleed (PDF Print)** | Basic | **Yes** (`File → Download → PDF Print`) |
| **CMYK Color Profile Export** | No (RGB PDF only!) | **Yes** (best for commercial offset!) |
| **Magic Resize (A4 → Poster → IG)** | No | **Yes** |
| **Arabic Fonts (`Cairo`/`Tajawal`/`IBM Plex`)** | Yes | Yes (+ custom `.otf`/`.ttf` brand upload) |
| **High-Res 300 DPI Raster Export** | PDF Print preserves sharp vectors | Full CMYK + flatten option |

**Canva Safe Export Checklist:**
- Toggle **File → Settings → Show margins** + **Show print bleed** ON during layout!
- Never place phone numbers, logos, or QR codes closer than `5 mm` to the trim edge.
- Download **`PDF Print` (NOT `PDF Standard`!)**; choose **Flatten PDF** only if a print shop reports transparency glitches.

---

## 4. Arabic RTL Layout Rules in Google Slides & Canva
- Select **`Cairo`**, **`Tajawal`**, or **`IBM Plex Sans Arabic`** — crisp modern geometric Arabic glyphs that render consistently in PDF exports.
- Click the **Right-to-Left text direction** paragraph button (enable *More → Controls for right-to-left languages* inside Google Drive Settings if hidden!).
- Mirror icon badges, decorative corner bars, and QR placements opposite LTR templates (brand logo top-right, QR bottom-left for natural Arabic Z-scan finish!).

---

## 5. Troubleshooting Table

| Issue | Root Cause | Resolution |
| :--- | :--- | :--- |
| Exported PDF still shows `{{FULL_NAME}}` | Forgot `presentation.saveAndClose()` before `getAs('application/pdf')` | Always call `pres.saveAndClose()` before reading PDF blob! |
| Apps Script times out mid-batch | Generated >50 heavy image PDFs in 1 run | Store `Status = "DONE"` per row + stop gracefully at `270s` elapsed |
| RTL button missing in Google Slides | Account setting hides BiDi toolbar controls | Google Account / Drive Settings → Enable *Always show right-to-left controls* |
| Canva PDF cuts off border headline | Headline sat inside bleed/trim danger zone | Move inward inside dashed margin box (`>= 5 mm` from cut line) |
| Print shop rejects RGB Canva Free PDF | Offset press requires CMYK PDF/X | Upgrade to Canva Pro CMYK export OR convert via Scribus / Adobe Acrobat Preflight |

---

## 6. Top Verified YouTube Videos (`45`-video catalog)
- [TIPS IN MAKING AESTHETIC GOOGLE SLIDE PRESENTATION](https://www.youtube.com/watch?v=lBDtYI7iZbY) — *Jesserie Prieto* (`419,659`v, `EN`)
- [Creating impactful presentations](https://www.youtube.com/watch?v=70AMDCJSthY) — *Canva* (`297,314`v, `EN`)
- [How to Make AI Presentations & Charts with Gemini, Slides & Sheets](https://www.youtube.com/watch?v=SJu96hkc8N0) — *Google Workspace* (`28,856`v, `EN`)
- [12 Tips To Design Google Slides Like A Pro](https://www.youtube.com/watch?v=O5cNDVlrUng) — *Dean Stokes - Tech Tutorials* (`82,272`v, `EN`)
