# Cloudwing Chapter Journal — Beyond the Horizon

A three-chapter personal journal web application built with **TanStack Start**, **React**, **Vite**, and **Tailwind CSS**, designed for both screen reading and clean A4 PDF export.

## Chapters

1. **Chapter One · Aviation Log (`Born with wings.`)** — A tribute to flight and the sky, featuring the Northrop Grumman B-2 Spirit and the bumblebee philosophy.
2. **Chapter Two · Two Kinds of Courage (`The beauty of the unpredictable.`)** — Chessboard intuition alongside cricket resilience, featuring AB de Villiers in the 2015 Pink ODI jersey at the stadium.
3. **Chapter Three · Poetry, People, Memory (`Between the lines.`)** — Notebook poetry in Tamil and English, Bharathiyar's verse, lifelong friendships, and everyday constellations.

## Local Development

Requires **Node.js** (18+) and **npm**.

```sh
git clone https://github.com/Santhosh-p653/cloudwing-chapter-journal.git
cd cloudwing-chapter-journal
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build for production
- `npm run preview` — Preview the production build locally
- `npm test` — Run unit tests with Vitest
- `npm run lint` — Lint the codebase with ESLint

## Exporting as PDF

Click the **Print / save PDF** button in the top navigation bar (or press `Ctrl+P` / `Cmd+P`) and choose **Save as PDF** with background graphics enabled. The stylesheet includes dedicated `@media print` A4 page rules (`210mm × 297mm`) for a clean three-page layout.

> **Note on the "Edit with Lovable" badge:** That badge is injected at runtime by the `*.lovable.app` preview host rather than by this repository's source code. Running or self-hosting the built app locally or on another host renders without the badge; on Lovable, it can be hidden from **Project Settings → Hide "Lovable" badge**.
