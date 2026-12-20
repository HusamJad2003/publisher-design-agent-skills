---
name: google-slides-and-canva-print-layouts
description: Build print flyers, certificates, and batch decks in Google Slides, Apps Script, and Canva.
---

# google-slides-and-canva-print-layouts *(v1.1.0 — Experimental)*

Cloud-native **Google Slides** custom page setups, **Apps Script** batch flyer/certificate PDF generation, and **Canva** print-safe flyer/poster layouts.

## Core Dual-Platform Rules
- **ALWAYS** override Google Slides' default `16:9` screen ratio to exact `A4`/`A5`/`Letter` (+ `3 mm` bleed for edge-to-edge press!), keep text `>= 5 mm` inside trim, and use `SlidesApp` token replacement (`{{NAME}}`) + `saveAndClose()` before Drive PDF export.
- **NEVER** rely on free RGB-only web previews for offset CMYK color matching, overwrite the master Slides template file, or run unguarded loops past the Apps Script `6 min` cap.
- **Arabic RTL:** Use Google Fonts (`Cairo`, `Tajawal`, `IBM Plex Sans Arabic`), set right-aligned RTL paragraph direction, and inspect exported PDFs for intact BiDi phones/prices.

## Full Reference
- [playbook-and-videos.md](./references/playbook-and-videos.md) — Slides custom page setup, Apps Script batch PDF flow, Canva print export limits, RTL print QA & verified videos.
- Ecosystem Index: [`../../docs/guides/OFFICE_ECOSYSTEM_INDEX.md`](../../docs/guides/OFFICE_ECOSYSTEM_INDEX.md)
