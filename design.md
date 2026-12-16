# Visual system

Minimal, text-first single-column portfolio inspired by clean developer sites: one narrow reading column across all pages, restrained typography, subtle hairline dividers, and no cards, shadows, gradients, or decorative widgets.

## Tokens (`src/styles/global.css`)

- **Column width:** `--max-width-content` and `--max-width-article` are both `43rem` (~688px), so header, homepage, index pages, case studies, articles, resume, and footer align to the same edges.
- **Paper & ink:**
  - Light: `#ffffff` background, `#141414` primary ink, `#4a4a4a` secondary copy, `#737373` muted metadata, `#eaeaea` hairlines.
  - Dark: `#111111` background, `#ededed` primary ink, `#a6a6a6` secondary copy, `#7a7a7a` muted metadata, `#232323` hairlines.
- **Focus:** `--color-focus` (`#2563eb` light, `#7aa8cc` dark) for keyboard `:focus-visible` outlines.
- **Radius:** `4px` (`--border-radius-sm`) and `6px` (`--border-radius-md`).

## Typography

- `--font-sans` (`Inter`): all headings and body prose at calm sizes (`1.5rem`–`1.75rem` for `h1`, `0.9375rem`–`1rem` for body).
- `--font-mono` (`JetBrains Mono`): dates, years, status markers, stack lists, and code blocks.

## Content

- Plain, direct writing without filler or inflated claims.
- Case studies explicitly separate what is built, what is verified, and what remains planned or limited.

## Homepage work hierarchy

- Lead with four selected projects in the existing editorial order, then experience, writing, education, and contact. The complete project index remains one click away.
- Projects use the full reading width: title and year, quiet domain label, summary, then case-study and source links. Avoid a metadata sidebar that squeezes the actual work.
- Experience uses a compact date column on desktop and stacked dates on phones. Separate role from organization so both are easy to scan.
- Preserve the existing white/black palette, Inter headings, monospace dates, theme tokens, and 43rem reading column.
