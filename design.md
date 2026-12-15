# Visual system

This portfolio uses a clean, technical direction with a warm voice: near-black (or plain white) backgrounds, Inter for text, JetBrains Mono for labels and numbers, hairline borders, and one blue accent. It should feel like a well-made developer tool that is also friendly: a faint dot grid behind the hero, section labels written like code comments (`// about`), a small `>_` mark in the header and a blinking caret in the headline are the only playful details. Personality comes from the writing and the real photo.

## Tokens (src/styles/global.css)

- Dark is the default theme: a visitor sees dark unless they pick light with the toggle (remembered in localStorage).
- Light: `--color-bg` `#FFFFFF`, `--color-bg-secondary` `#FAFAFA` for cards, `--color-text` `#0B0D12`, `--color-text-secondary` `#3D4350`, `--color-text-muted` `#6B7280`, `--color-border` `#E5E7EB`.
- Dark: near-black `#0A0B0F`, cards `#0F1116`, ink `#E8EAF0`, borders `#1F2430`. Images are dimmed slightly.
- Accent: `--color-accent` `#2563EB` (dark `#6EA8FE`) for links, focus rings, the `//` before section labels and card hover borders. Primary buttons stay ink on paper.
- `--color-grid` is the dot-grid colour for the hero and closing call to action.
- Radius: `--border-radius-sm` 6px, `--border-radius-md` 10px. No shadows or gradients beyond the dot grid.

## Type

- `--font-sans` and `--font-serif` both resolve to Inter (the serif name is kept so components need no edits). Headlines 700 with tight tracking (-0.03em to -0.035em).
- `--font-mono` (JetBrains Mono): kickers, section labels, dates, statuses, tech stacks, numbers, the header name and code.
- Section kicker: mono, lowercase, muted, prefixed with an accent `// `.

## Layout

- One content width for index pages; articles use a narrow reading column (`--max-width-article`, 620px).
- Homepage stays short: intro, three featured projects (never archived ones), a short about with a one-line-per-role experience timeline, and the call to action. Everything else (all projects, writing, certificates, skills detail) lives on its own page. Featured projects and the call to action are bordered cards on `--color-bg-secondary`; other lists use hairline rules.
- Header navigation keeps four links: Projects, Blog, Resume, Contact. Work with me is reached from the hero, the call to action and the contact page.
- The navigation collapses into the menu below 900px.

## Interaction

- Visible 2px focus rings in the accent colour, touch targets at least 44px tall, keyboard-operable mobile menu, reduced-motion support (the caret stops blinking).

## Voice and content

- Warm, curious and a little playful, but never at the cost of clarity: say what was built and what happened. Developer, founder and builder of useful things.
- Projects are presented as truthful case studies with constraints, decisions, current state, and lessons. No production claims are implied by prototypes, and no senior or expert claims.
