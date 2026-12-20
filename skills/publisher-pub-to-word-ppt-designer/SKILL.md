---
name: publisher-pub-to-word-ppt-designer
description: Migrate legacy .pub files before Oct 2026 EOL into Word, PowerPoint, and Microsoft Designer.
---

# publisher-pub-to-word-ppt-designer *(v1.1.0 — Experimental)*

Step-by-step archival & rebuild workflow for migrating legacy Microsoft Publisher `.pub` publications before the **October 2026 EOL** into **Word**, **PowerPoint**, **Microsoft Designer**, or **Affinity Publisher**.

## Core Dual-Platform Rules
- **ALWAYS** archive **two** outputs from every legacy `.pub` while Publisher still opens: (1) Press-ready **High-Quality PDF** + (2) Editable `.docx`/`.pptx` rebuild master (or IDML/PDF for Affinity/InDesign).
- **NEVER** overwrite the only `.pub` original before checking text reflow, linked image paths, Arabic shaping, and exact page dimensions.
- **Print Safety:** Embed fonts, convert RGB screen neons before offset press, maintain `3 mm` bleed & `5 mm` inner safe margin.

## Full Reference
- [playbook-and-videos.md](./references/playbook-and-videos.md) — Batch `.pub` export checklist, `.pub → Word/PPT/Designer` conversion table, CMYK/bleed audit & troubleshooting.
- Ecosystem Index: [`../../docs/guides/OFFICE_ECOSYSTEM_INDEX.md`](../../docs/guides/OFFICE_ECOSYSTEM_INDEX.md)
