# AGENTS.md

Guidance for AI agents and contributors working on this repository.

## Scope

Static personal website "Mahoni's Space" (KBTU coursework). Plain HTML +
CSS + vanilla JS only. No frameworks, no package installs, no backend, no
database, no external network requests. Deployed as static files on
InfinityFree.

Content is strictly factual and limited to owner-provided information.
Never invent education details, achievements, projects or contact data.

## Commands

- No build step. Verify by opening `index.html` in a browser.
- Optional static check of the JavaScript: `node --check app.js` and
  `node --check translations.js`.
- Do not add npm dependencies.

## Conventions

- All translatable strings live in `translations.js`, one object per
  language (`kk`, `ru`, `en`). Every key present in one language must exist
  in all three. Strings are bound to markup via `data-i18n` attributes.
- Visible text is inserted with `textContent` only — never `innerHTML`.
- Colors and spacing come from CSS variables at the top of `style.css`
  (accent `#F4B6C8`, background `#FFFFFF`, text `#2F2A2A`). Do not
  hard-code colors elsewhere.
- Keep semantic HTML: one `h1`, sections with headings, lists for lists,
  landmarks (`header`, `nav`, `main`, `footer`).
- New interactive elements must be keyboard reachable with visible
  `:focus-visible` styles and correct ARIA state attributes.
- Respect `prefers-reduced-motion`.

## Acceptance criteria

- Page is fully usable at 320 px, 768 px and 1920 px widths; no horizontal
  scrolling; mobile menu opens, navigates and closes with keyboard and touch.
- Switching KK/RU/EN updates every visible string, the `<html lang>`
  attribute, `title` and meta description without a page reload; the choice
  persists across visits (falls back to Kazakh when storage is unavailable).
- All eleven subjects, activities, the honest "no awards yet" note, projects
  and goals appear in every language.
- Contact shows only the owner's public Telegram and GitHub links (new tab,
  `rel="noopener noreferrer"`); no email or phone number is published.
- No cookies, no analytics, no external assets; page loads only local files.
- Text contrast meets WCAG 2.1 AA against the white background.

The hero sky and sakura code is in `app.js`.

Update 2026-12-06: sky hero with sakura branches; the "This personal website" project card was removed.

Current palette: white #FFFFFF, pink #F4B6C8 (button hover #EFA2B8), dark text #2F2A2A.
The first screen (hero) is an exception: a blue sky with clouds drawn in `app.js`.
Dancing and Movies are now one "Hobbies" section (`#hobbies`) with two subsections and one menu link.
