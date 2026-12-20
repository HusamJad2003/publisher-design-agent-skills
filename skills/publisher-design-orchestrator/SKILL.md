---
name: publisher-design-orchestrator
description: Router for Oct 2026 Publisher EOL migration, print layouts, Google Slides, and Canva flyers.
---

# publisher-design-orchestrator *(v1.1.0 — Experimental)*

Discovery-first router for migrating **Microsoft Publisher** (retired **October 2026**!) to **Word**, **PowerPoint**, **Microsoft Designer**, **Google Slides**, or **Canva** — with print-ready CMYK/bleed & Arabic RTL safety.

## STOP & ASK — 6-Dimension Discovery Gate
Before designing or migrating any publication, ask the user (skip only if they say *"use defaults"*):
1. **Asset Type:** Flyer, trifold brochure, certificate, newsletter, business card, or multi-page booklet?
2. **Legacy Source:** Existing `.pub` files needing migration before Oct 2026, or brand-new layout?
3. **Target Platform:** Word, PowerPoint, Microsoft Designer, Google Slides, Canva, or Affinity/InDesign?
4. **Delivery Medium:** Commercial press print (CMYK + bleed + crop marks) or digital screen/PDF (RGB)?
5. **Paper Size & Language:** `A4`/`A5`/`Letter`? English LTR, Arabic RTL (mirrored margins/spine), or bilingual?
6. **Batch / Brand Data:** One-off poster or mail-merge/batch certificates from Sheets/CSV + brand HEX/fonts?

## Core Dual-Platform Rules
- **ALERT:** Microsoft Publisher reaches **End of Life in October 2026** — NEVER build new deliverables in `.pub`!
- Convert legacy `.pub` via **PDF** first (`Export → PDF` High Quality Print), rebuild editable masters in Word/PowerPoint/Slides/Canva, and respect `3 mm` (`0.125"`) bleed for edge-to-edge print.

## Full Reference
- [playbook-and-videos.md](./references/playbook-and-videos.md) — Oct 2026 EOL matrix, official limits, print/CMYK/RTL rules, troubleshooting & verified videos.
- Ecosystem Index: [`../../docs/guides/OFFICE_ECOSYSTEM_INDEX.md`](../../docs/guides/OFFICE_ECOSYSTEM_INDEX.md)
