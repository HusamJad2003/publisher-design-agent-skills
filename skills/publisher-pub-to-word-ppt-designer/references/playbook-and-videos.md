# publisher-pub-to-word-ppt-designer — Legacy `.pub` Archival & Rebuild Guide (`v1.1.0` Experimental)

Operational playbook for rescuing Microsoft Publisher (`.pub`) assets cleanly ahead of the **October 2026 End of Life** into durable Microsoft 365, open-source, or commercial press formats.

---

## 1. Pre-EOL 4-Step Rescue Pipeline (Run on Every Folder of `.pub` Files!)

1. **Inventory & Priority Triage:** Rank files into **Tier 1** (active templates: letterhead, invoices, brochures, certificates), **Tier 2** (annual/seasonal promos), **Tier 3** (historical archives — PDF only!).
2. **Dual Archive Export (While Publisher Opens!):**
   - **High-Quality Print PDF** (`File → Export → Create PDF/XPS → Options: High Quality Printing`, `ISO 19005-1 PDF/A` for Tier 3 legal archives!).
   - **Embedded Asset Rescue:** `File → Info → Commercial Print Settings → Graphics Manager` → save linked/embedded `>= 300 DPI` logos & photos into an organized `/assets/` folder (avoids losing images!).
   - **Word/Text Backup:** Save copy as `.docx` (for text-heavy newsletters) or copy vector shapes to **PowerPoint** (for visual flyers).
3. **Rebuild Editable Master (Pick Right Target):**
   - **Text-Heavy / Multi-Page (`> 4` pages):** **Microsoft Word** (columns, styles, `Book Fold`, Mail Merge).
   - **Visual Single-Sheet / Flyer / Card / Certificate:** **PowerPoint** (exact custom `Slide Size` in cm/inches, Lock Guides, `Merge Shapes`).
   - **Quick Social / AI Poster Variants:** **Microsoft Designer** (PNG/PDF social squares & stories — *not* CMYK press!).
   - **Pro Offset CMYK / Bleed Printing:** **Affinity Publisher** / **Adobe InDesign** / **Scribus** (free open source!).
4. **Side-by-Side Visual QA Sign-Off:** Overlay new PDF over archived `.pub` PDF — verify margins, logos, Arabic shaping, QR/barcodes, contact phone numbers, and page count!

---

## 2. Exact Target Mapping & Custom Page Sizes (Metric `A`-Series + Bleed)

| Asset | Trim Size (`W × H`) | Size w/ `3 mm` Bleed | Recommended Rebuild App |
| :--- | :---: | :---: | :--- |
| **A4 Flyer / Letterhead** | `210 × 297 mm` | `216 × 303 mm` | Word / PowerPoint / Slides |
| **A5 Flyer / Booklet Page** | `148 × 210 mm` | `154 × 216 mm` | Word (`Book Fold`) / PowerPoint |
| **A3 Poster** | `297 × 420 mm` | `303 × 426 mm` | PowerPoint / Canva / Scribus |
| **Trifold Brochure (A4)** | `297 × 210 mm` (3 panels: `99 / 99 / 99` or `97 / 100 / 100` fold panel!) | `303 × 216 mm` | PowerPoint / Affinity / Scribus |
| **Business Card (EU/MENA)** | `85 × 55 mm` *(US: `88.9 × 50.8 mm`)* | `91 × 61 mm` | PowerPoint / Canva / Scribus |
| **Certificate (A4 Landscape)** | `297 × 210 mm` | `303 × 216 mm` | Word Mail Merge / Slides batch `.gs` |

*(Trifold fold math: make the **inner tuck panel `2–3 mm` narrower** — e.g., `97 mm` vs `100 / 100 mm` — so it closes flat without buckling! Mirror left↔right for Arabic RTL!)*

---

## 3. Word & PowerPoint Rebuild Tricks (Replacing Publisher Features)

| Publisher Feature | Exact Replacement in Word / PowerPoint |
| :--- | :--- |
| **Master Pages (Headers/Logos)** | **PowerPoint Slide Master** (`View → Slide Master`) or **Word Header/Footer** |
| **Linked Text Boxes (Story Flow)** | **Word** columns & section breaks (or **PowerPoint** manual frames — no story linking!) |
| **Catalog Mail Merge** | **Word → Mailings → Start Mail Merge** (`Excel` `.xlsx` source; keep IDs/dates formatted!) |
| **Guides & Baseline Margins** | **PowerPoint → View → Guides** (`Right-Click → Add Vertical/Horizontal Guide`, snap grid `0.1 cm`) |
| **Color Swatches / Brand Pack** | **12-slot Office Theme XML** (`Design → Colors → Customize Colors` in PowerPoint/Word) |

---

## 4. CMYK / Print Pre-Flight Checklist (Zero Press Disasters!)
- [ ] All raster photos **`>= 300 DPI`** at printed size (never stretched small JPEGs!).
- [ ] Logos & QR codes are **vector (`SVG`/`PDF`)** or crisp `600 DPI+` monochrome PNG (scan QR with phone at printed scale!).
- [ ] **`3 mm` bleed** around edge-to-edge backgrounds; critical text **`>= 5 mm` inside trim**.
- [ ] Fonts **embedded** (or converted to curves/outlines on final press PDF for custom display Arabic fonts!).
- [ ] Confirm press wants **RGB PDF** (digital laser printer) vs **CMYK PDF/X-1a** (offset press — run Scribus/Acrobat conversion!).
- [ ] Arabic booklet spine on **RIGHT**, page numbers mirrored outer edge, RTL diacritics checked on physical paper proof.

---

## 5. Top Verified YouTube Videos & Migration Matrix
- See full matrix file: [`../../templates/pub_eol_migration_matrix.md`](../../../templates/pub_eol_migration_matrix.md)
- [PRO Animated PowerPoint Presentation - Easy Tutorial](https://www.youtube.com/watch?v=3TLjFhv9IRk) — *Slides by Sander* (`1,513,480`v, `EN`)
- [What Microsoft doesn't want you to know about Microsoft Office](https://www.youtube.com/watch?v=diwvbVgloSw) — *Liron Segev* (`2,796,984`v, `EN`)
- [12 Tips To Design Google Slides Like A Pro](https://www.youtube.com/watch?v=O5cNDVlrUng) — *Dean Stokes - Tech Tutorials* (`82,272`v, `EN`)
