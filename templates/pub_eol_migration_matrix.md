# Microsoft Publisher October 2026 EOL — Complete Migration & Print QA Matrix

> **Hard Deadline:** Microsoft 365 retires **Microsoft Publisher in October 2026** (existing `.pub` files will no longer open or be supported in Microsoft 365!). Rescue active templates and archive historical publications **before** EOL.

---

## 1. End-to-End `.pub` Migration Path Matrix

| Legacy `.pub` Asset | Step 1 (Archive) | Step 2 (Editable Target) | Keeps Editable? | Color Space | Arabic RTL Support |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **Flyer / Poster (A4/A3/A5)** | Export High-Quality PDF | **PowerPoint** (custom cm size) | Yes | RGB *(convert PDF for CMYK press)* | Native RTL + Slide Master |
| **AI Social / Promo Visual** | Export PDF + PNG assets | **Microsoft Designer** | Yes | RGB (screen-first!) | Basic — inspect glyph shaping! |
| **Newsletter / Bulletin / Policy** | Export PDF + `.docx` | **Microsoft Word** (columns + styles) | Yes | RGB | Native RTL, Book Fold, TOC |
| **Certificate / Name Badge (Batch)** | Export PDF background | **Google Slides** + `google_slides_flyer_batch.gs` (or Word Mail Merge) | Yes | RGB | Native w/ `Cairo` / `Tajawal` |
| **Quick Team Marketing Flyer** | Export PDF + logos | **Canva** (Free/Pro) | Yes | Free: RGB · **Pro: CMYK** | Native RTL + Arabic Google Fonts |
| **Commercial Offset Press Piece** | Export PDF/X + assets | **Affinity Publisher** / **Adobe InDesign** / **Scribus** (free) | Yes | **True CMYK + Spot/Pantone** | Full OpenType shaping (test Scribus v1.6+!) |
| **Historical Archive (Read-Only)** | **Export PDF/A** (`ISO 19005-1`) | SharePoint / Drive read-only vault | N/A (immutable) | Preserve original | Embedded fonts required |

---

## 2. Print Production Technical Specifications (CMYK, Bleed & Safe Zone)

| Print Parameter | Digital Laser / Office Printer | Commercial Offset Press (Sheet-Fed) | Large-Format Banner |
| :--- | :---: | :---: | :---: |
| **Color Mode** | RGB accepted | **CMYK (`PDF/X-1a` / `PDF/X-4`)** | CMYK |
| **Bleed (All 4 Sides)** | `0–3 mm` (check duplex borderless) | **`3 mm` (`0.125 in`) MANDATORY** | `10–25 mm` wrap/hem |
| **Inner Safe Zone (Text/Logos)** | `>= 6 mm` inside trim | **`>= 5 mm` inside trim** | `>= 25 mm` inside hem |
| **Image Resolution** | `>= 150–300 DPI` | **`300 DPI` minimum** | `100–150 DPI` at full size |
| **QR / Barcode** | Vector / `600 DPI` K=100% black | **Pure Black (`0/0/0/100`), NO rich black!** | Pure Black (`>= 30 mm` square) |
| **Arabic Print Spine** | Right-edge binding | **Right-edge saddle-stitch / perfect bind** | N/A |
| **Font Embedding** | Embed All (Subset OK) | Embed All or Outline Display Fonts | Outline Fonts recommended |

---

## 3. Rich-Black vs Pure-Black Rule (Prevent Blurry Arabic Body Text!)
- **Small body text (`<= 14 pt`), Arabic diacritics, thin hairlines & QR codes:** Use **100% Pure Black (`C:0 M:0 Y:0 K:100`)** — avoids 4-plate registration blur on offset presses!
- **Large solid dark banners (`>= 36 pt` poster fills):** Rich Black (`C:40 M:30 Y:30 K:100` — confirm Total Ink Coverage `< 280%` with your print vendor).

---

## 4. Pre-Cutover Audit Checklist (Track Every `.pub` File)
- [ ] All `.pub` files inventoried with file path, owner, page size, and Tier (`1=Active`, `2=Seasonal`, `3=Archive`).
- [ ] Every Tier 1/2/3 file exported to **High-Quality PDF** + fonts embedded.
- [ ] Linked/embedded logos & photos extracted at original DPI into `/assets/`.
- [ ] Tier 1 templates rebuilt in Word / PowerPoint / Slides / Canva / Affinity and visually compared side-by-side.
- [ ] Arabic RTL fold direction, phone numbers (`+966...`), QR scan tests, and bleed/crop marks verified on physical proof!
- [ ] Original `.pub` files moved to cold read-only archive folder (never deleted until stakeholders sign off!).
