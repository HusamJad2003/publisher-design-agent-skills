# publisher-design-orchestrator — Oct 2026 EOL Migration & Dual-Platform Playbook (`v1.1.0` Experimental)

Master print-design and desktop-publishing router addressing **Microsoft Publisher's October 2026 End of Life**, pairing Microsoft 365 alternatives with **Google Slides**, **Canva**, and open-source publishing tools (`45` verified videos).

---

## 1. Microsoft Publisher October 2026 EOL — Replacement Selector Matrix

| Deliverable Type | Legacy `.pub` Replacement (Microsoft 365) | Google Workspace / Free Alt | Pro Print Alt (CMYK Press) |
| :--- | :--- | :--- | :--- |
| **Brochures / Flyers / Posters** | **PowerPoint** (custom slide size) or **Microsoft Designer** | **Google Slides** or **Canva** | **Affinity Publisher** / **Scribus** / **InDesign** |
| **Newsletters / Multi-Page Reports** | **Microsoft Word** (columns, styles, TOC) | **Google Docs** (pageless/columns) | **Affinity Publisher** / **InDesign** |
| **Batch Certificates / Badges** | **Word Mail Merge** (from Excel) | **Google Slides + Apps Script** (see `templates/`) | **InDesign Data Merge** |
| **Business Cards / Labels** | **Word Mailing Labels** or **PowerPoint** | **Canva** / **Google Slides** | **Affinity Publisher** |
| **Saddle-Stitch Booklets** | **Word** (`Book Fold` layout) | **Google Slides/Docs → PDF booklet** | **Scribus** / **InDesign** (true CMYK!) |

Full field-by-field migration workflow lives in [`../../templates/pub_eol_migration_matrix.md`](../../../templates/pub_eol_migration_matrix.md)!

---

## 2. Official Platform Print Limits & Press Constraints

| Platform | Max / Key Constraint | Workaround |
| :--- | :--- | :--- |
| **Microsoft Publisher** | **Retired October 2026** (Microsoft 365 removes app support & `.pub` opening!) | Archive PDF + Word `.docx` + editable vector copy **NOW**! |
| **PowerPoint / Word** | **RGB-only color space** (no native Pantone/CMYK separations!) | Export High-Quality PDF → run vendor/Acrobat/Scribus CMYK pre-flight before offset printing |
| **Google Slides** | Default `16:9` (`25.4 × 14.29 cm`) — RGB only, no crop marks/bleed UI | Set custom `Page Setup` (`21.6 × 30.3 cm` = A4 `21×29.7` + `3 mm` bleed each side!) |
| **Canva (Free vs Pro)** | Free tier exports **RGB PDF**; Pro unlocks CMYK + Crop Marks & Bleed | Design inside safe inner margin (`>= 5 mm` inside trim!) before sending to press |
| **Commercial Press Rules** | **`300 DPI`** raster images · **`3 mm` (`0.125"`)** bleed · **`5 mm`** quiet safe zone | Never upscale 72 DPI web screenshots for print posters! |

---

## 3. Arabic RTL & Bilingual Print Layout Rules

1. **Booklet & Brochure Fold Mirroring:** Arabic booklets bind on the **RIGHT spine** (front cover is on the right side when spread open — opposite of English LTR!). Trifold brochures fold right-panel-first.
2. **Column Flow & Eye Tracking:** Order multi-column newsletters right-to-left (Column 1 = rightmost!). Place hero logos top-right, page numbers outer-corner mirrored.
3. **Typography & Shaping:** Embed fonts inside exported PDF (`Cairo`, `Tajawal`, `IBM Plex Sans Arabic`, `Segoe UI` — minimum `9 pt` body text on A4 print, `7 pt` footnotes). Test printed proof sheet for crisp diacritics/hamzas!
4. **BiDi Mixed Numbers & URLs:** Wrap phone numbers (`+966 5x xxx xxxx`), prices, and URLs cleanly with LTR directionality so `+` and `-` never flip to the wrong side in Canva/Word/Slides.

---

## 4. Troubleshooting Common Print & Migration Defects

| Symptom | Root Cause | Fix |
| :--- | :--- | :--- |
| `.pub` won't open in Word directly | Word only opens `.pub` exports converted via PDF or `.docx` intermediate | Open `.pub` in Publisher (pre-Oct 2026) → **Save As PDF** → open PDF in Word, OR **Save As Word (.docx)** |
| White hairline strip along trimmed edge | Design stopped at exact `A4` trim (`210×297 mm`) with **zero bleed** | Extend background color/photos **`+3 mm`** beyond all 4 edges (`216×303 mm`) |
| Colors print dull/muddy vs bright screen | Saturated RGB neon blues/greens shifted into narrow **CMYK gamut** | Preview with muted brand HEX colors + request physical **hard-copy color proof** |
| Blurry logos/photos on flyer | 72–96 DPI web PNG stretched across A4 | Replace with **SVG/EPS vector** logos and **`>= 300 DPI`** originals |
| Arabic letters separated in PDF | Non-embedded or non-Shaping PDF converter used | Export natively from **Word / PowerPoint / Chrome / Slides** with font embedding ON |

---

## 5. Top Verified YouTube Videos (from `45`-video catalog)
- [How to Make AI Presentations & Charts with Gemini, Slides & Sheets](https://www.youtube.com/watch?v=SJu96hkc8N0) — *Google Workspace* (`28,856`v, `EN`)
- [TIPS IN MAKING AESTHETIC GOOGLE SLIDE PRESENTATION](https://www.youtube.com/watch?v=lBDtYI7iZbY) — *Jesserie Prieto* (`419,659`v, `EN`)
- [Creating impactful presentations](https://www.youtube.com/watch?v=70AMDCJSthY) — *Canva* (`297,314`v, `EN`)
- [12 Tips To Design Google Slides Like A Pro](https://www.youtube.com/watch?v=O5cNDVlrUng) — *Dean Stokes - Tech Tutorials* (`82,272`v, `EN`)
- [PRO Animated PowerPoint Presentation - Easy Tutorial](https://www.youtube.com/watch?v=3TLjFhv9IRk) — *Slides by Sander* (`1,513,480`v, `EN`)
- [What Microsoft doesn't want you to know about Microsoft Office](https://www.youtube.com/watch?v=diwvbVgloSw) — *Liron Segev* (`2,796,984`v, `EN`)

*(Note: Catalog coverage is `45` EN design/Slides/Canva/PowerPoint videos; supplement Publisher `.pub` export checks against Microsoft Support EOL documentation.)*
