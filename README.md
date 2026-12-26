# ITU MATRIX Website

Official website for **ITU MATRIX** (Materials R&D and Innovative Solutions Team) at Istanbul Technical University's Faculty of Chemical and Metallurgical Engineering.

## Overview

- **Homepage (`/`):** Interactive 3D crystal lattice hero, team mission/vision and focus areas, research project showcase, and 2026-2027 team roster.
- **Project Subpages (`/<slug>`):** Dedicated static page for each research project with experimental parameters, characterization methods, work packages, and laboratory figures:
  - `/eelisa-rpet-pp` (MAT-01: Nanoclay-Reinforced rPET/PP Microfibrillar Composites)
  - `/ti64-ebm` (MAT-02: Induction Heat Treatment and Grit Blasting of EBM Ti-6Al-4V)
  - `/apricot-hard-carbon` (MAT-03: N/P-Doped Hard Carbon Anodes from Apricot Kernel Shells)
- **Bilingual & Themed:** Built-in EN/TR language switcher and dark/light theme toggle.

## Local Development

Requires [Bun](https://bun.sh) (v1.3+).

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Lint

```bash
bun run lint
bun run build
bun run start
```

## Adding or Editing Projects

All project content (EN and TR) lives in `data/i18n.ts` under `TRANSLATIONS.en.research.projects` and `TRANSLATIONS.tr.research.projects`.

1. Add a new entry with a URL-friendly `id` (for example, `my-project`) to both `en` and `tr` project arrays.
2. Place any project images under `public/projects/<id>/` and reference them in `detail.figures`.
3. Next.js automatically generates the static subpage at `/<id>` and adds it to `sitemap.xml` on build.

## Project Structure

```text
app/
  page.tsx            # Homepage
  [slug]/page.tsx     # Dynamic static project subpages
  sitemap.ts          # Auto-generated sitemap including project routes
components/           # UI sections, 3D lattice viewport, navbar, project dossier view
data/
  i18n.ts             # EN/TR copy and research project data
  materials-data.ts   # Types, crystal lattice geometry, and team roster
public/
  projects/           # Project micrographs and plots
```
