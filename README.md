# Microsoft Publisher EOL, Word/PPT/Designer, Google Slides & Canva — Agent Skills (`v1.1.0` Experimental)

> **Dual-Platform Standalone Repo (`v1.1.0` — Experimental until user project QA):** Built for **BOTH Microsoft 365 AND Google Workspace** — distilled from **`45` verified YouTube videos** via `YouTube Data API v3` (metadata & chapters only). **EOL ALERT: Microsoft Publisher retires October 2026!**

## What's New in `v1.1.0`
- Added mandatory **STOP & ASK 6-Dimension Discovery Gate** inside `publisher-design-orchestrator`.
- Expanded all 3 `references/playbook-and-videos.md` runbooks (`>= 4–6 KB` each) with Oct 2026 EOL archival steps, metric `A`-series bleed tables, CMYK vs RGB rules, Canva Free/Pro limits, Arabic RTL right-spine mirroring & troubleshooting.
- Added syntax-verified starter templates under `templates/` (batch Slides Apps Script + full `.pub` EOL migration matrix).

## Skills (`3`)
| # | Skill | Purpose |
| :-: | :--- | :--- |
| 1 | [`publisher-design-orchestrator`](skills/publisher-design-orchestrator/SKILL.md) | 6-dim discovery router for Oct 2026 Publisher EOL migration, print layouts, Slides & Canva. |
| 2 | [`publisher-pub-to-word-ppt-designer`](skills/publisher-pub-to-word-ppt-designer/SKILL.md) | Rescue `.pub` → PDF/PDF-A + rebuild editable masters in Word, PowerPoint, Designer & Affinity. |
| 3 | [`google-slides-and-canva-print-layouts`](skills/google-slides-and-canva-print-layouts/SKILL.md) | Custom metric `A4`/`A5` Slides layouts, Apps Script batch certificates & Canva print-safe exports. |

## Starter Templates (`templates/`)
| File | Format | Contents |
| :--- | :---: | :--- |
| [`templates/google_slides_flyer_batch.gs`](templates/google_slides_flyer_batch.gs) | Apps Script | Batch flyer/certificate generator (`{{TOKENS}}`, `saveAndClose()`, `LockService`, `ScriptProperties`, `node vm.Script` verified) |
| [`templates/pub_eol_migration_matrix.md`](templates/pub_eol_migration_matrix.md) | Markdown | Oct 2026 EOL `.pub → PDF → target` matrix, CMYK/bleed/pure-black specs & cutover checklist |

## Core Rules
**Microsoft Publisher retires October 2026** — never start new work in `.pub`! Respect `3 mm` bleed, `>= 5 mm` inner safe margin, `300 DPI` photos, pure `K=100%` black for small text/QR codes, and right-edge spine binding on Arabic RTL booklets.

## Connected 12-Repo Office Ecosystem
See [`docs/guides/OFFICE_ECOSYSTEM_INDEX.md`](docs/guides/OFFICE_ECOSYSTEM_INDEX.md) — links to **Excel/Sheets (`28`)**, **PowerPoint/Slides (`27`)**, **Access/SharePoint (`12`)**, plus all 9 standalone dual-platform repos.

## Install (`-Lean`)
```powershell
git clone https://github.com/HusamJad2003/publisher-design-agent-skills.git
cd publisher-design-agent-skills
.\scripts\install-skills.ps1 -Lean -Force
```

## Guide PDF (EN + AR RTL)
- [`docs/publisher-design-agent-skills_Guide.pdf`](docs/publisher-design-agent-skills_Guide.pdf) — Illustrated `v1.1.0` EN + native Arabic RTL summary (Oct 2026 EOL alert, CMYK/bleed rules, 3 skills, starter templates & verified videos).

## Research Catalog
- [`data/research_catalogs/publisher-design-agent-skills_youtube_catalog.csv`](data/research_catalogs/publisher-design-agent-skills_youtube_catalog.csv) (`45` videos)

MIT License © 2026 **Husam Jad** · `husam.jad@outlook.com`
