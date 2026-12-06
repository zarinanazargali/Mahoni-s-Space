# Mahoni's Space

Personal website of Zarina ("Mahoni's Space") — 3rd-year Information Systems student at KBTU.
Built for a Software Engineering course assignment.

Static site: plain HTML, CSS and vanilla JavaScript. No frameworks, no build
step, no backend. Deployable on any static host, including InfinityFree
(upload `index.html`, the CSS and JS files and `assets/` to `htdocs`).

## Features

- Single page with sections: About, Education, Subjects, Skills, Dancing,
  Movies, Activities, Projects, Languages, Goals, Contact.
- Fully trilingual: Kazakh (default), Russian, English.
  All visible text is translated, including the page title, meta
  description and privacy note.
- Language switcher in the header, always visible; the choice is remembered
  in the browser and the `lang` attribute is updated.
- Minimalist design: soft pink `#F4B6C8`, white `#FFFFFF`,
  dark text `#2F2A2A`.
- Responsive (320 px – 1920 px), keyboard accessible, semantic HTML,
  WCAG-AA text contrast, no cookies, no analytics, no external requests.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole page; semantic sections with `data-i18n` keys |
| `style.css` | Theme (CSS variables), layout, responsive and motion styles |
| `app.js` | Language switching, menu, scroll reveal, footer year |
| `translations.js` | All KK/RU/EN strings in one dictionary per language |
| `docs/analysis.md` | Requirements, user stories, backlog, wireframes, diagrams |

## Commands

Open `index.html` directly in a browser, or serve the folder statically.
No build step or packages are needed.

## Editing content

- To change any text: edit the string in all three languages in
  `translations.js` (each language is one object; keys map to
  `data-i18n` attributes in `index.html`).
- To change the theme: edit the CSS variables at the top of `style.css`.
- Contact section links to the owner's public profiles:
  Telegram <https://t.me/zzarinanazargali> and
  GitHub <https://github.com/zarinanazargali>. Links open in a new tab with
  `rel="noopener noreferrer"`. No email or phone number is published.

The hero sky and sakura code is in `app.js`.

Update 2026-12-06: sky hero with sakura branches; the "This personal website" project card was removed.

Current palette: white #FFFFFF, pink #F4B6C8 (button hover #EFA2B8), dark text #2F2A2A.
The first screen (hero) is an exception: a blue sky with clouds drawn in `app.js`.
Dancing and Movies are now one "Hobbies" section (`#hobbies`) with two subsections and one menu link.
