# Mahoni's Space — Analysis & Design Document

Personal website for the Software Engineering course (KBTU).
Static HTML + CSS + JavaScript, intended for hosting on InfinityFree.
Languages: Kazakh (kk), Russian (ru), English (en).

---

## 1. Target Audience

| Audience | Description | What they want |
|---|---|---|
| Primary | Course instructor / grader | See that requirements, multilingual support, and structure are correctly implemented |
| Secondary | Fellow KBTU students | Quickly learn who Mahoni is, what she studies, her subjects and projects |
| Tertiary | Potential employers / internship contacts | A short profile, skills evidence, and a contact point |

## 2. User Goals

1. Understand within ~30 seconds who Mahoni is and what she studies.
2. Read all content in Kazakh, Russian, or English, with the choice remembered.
3. See her completed subjects, hobbies, skills, projects, and goals in a scannable form.
4. Find a way to contact her (public Telegram and GitHub profiles).
5. Use the site comfortably on a phone or a desktop.

## 3. Scope

**In scope**
- Single-page site with anchor sections: About me, Education & IT interests, Subjects, Skills, Dancing, Movies, Projects, Languages, Goals, Contact.
- Trilingual content (kk / ru / en) via JavaScript language switching, no page reload.
- Language preference stored locally in the visitor's browser.
- Placeholder contact block (to be filled by the owner later).
- Responsive layout: mobile-first, desktop adaptation.
- Simple visual polish: hover states, smooth scrolling, subtle reveal animations.

**Out of scope (exclusions)** — see section 7.

## 4. Constraints

| ID | Constraint |
|---|---|
| C-1 | Static files only: HTML, CSS, vanilla JavaScript. No frameworks, no build step. |
| C-2 | Hosting on InfinityFree: PHP-enabled shared hosting, but no Node.js, no server-side rendering, no databases. |
| C-3 | Content limited strictly to the facts provided by the owner; nothing invented. |
| C-4 | Fixed visual identity: soft pink #F4B6C8, white #FFFFFF, dark text #2F2A2A, minimalist style. |
| C-5 | Site must work from a single deployment — the same files serve all three languages. |
| C-6 | Project must be delivered as a git-friendly folder deployable by file upload. |

## 5. Risks

| ID | Risk | Impact | Mitigation |
|---|---|---|---|
| R-1 | Language switcher breaks on some browsers (localStorage disabled) | Medium | Fall back to the default language when storage is unavailable |
| R-2 | Trilingual content drifts out of sync (one language updated, others forgotten) | Medium | All texts in one dictionary object per language, reviewed together |
| R-3 | InfinityFree serves cached old files after redeployment | Low | Hard-refresh and re-check after each upload |
| R-4 | Accessibility regressions (contrast, keyboard) under the pink palette | Medium | All text colors tested for ≥ 4.5:1 contrast; focus styles kept |
| R-5 | Long untranslated placeholders left in production | Low | Pre-deployment checklist: switch through all 3 languages on every section |
| R-6 | Placeholder contact stays forever | Low | Tracked as backlog item for the owner |
| R-7 | Translation drift: RU text is owner-authored, KK/EN are translations; nuance may differ | Medium | Content inventory in section 14 tracks every item; review all three languages together when editing |

## 6. Functional Requirements

| ID | Requirement |
|---|---|
| FR-01 | The site shall display all content in Kazakh, Russian, and English, selected via a visible language switcher in the header. |
| FR-02 | The site shall remember the chosen language for return visits (browser-local storage), defaulting to Kazakh on first visit. |
| FR-03 | The site shall present an About section with name ("Mahoni's Space"), study place (KBTU, Information Systems, 3rd year) and school background. |
| FR-04 | The site shall list the completed subjects: Programming Principles, Databases, Linear Algebra, Statistics, Algorithms and Data Structures, Object-Oriented Programming, Web Development, Calculus, IT Audit. |
| FR-05 | The site shall present hobbies (dancing, films), the honest "no separate achievements beyond the «Терең ой» project " position, and future goals. |
| FR-06 | The site shall provide a Contact section with the owner's public Telegram and GitHub profile links (opening safely in a new tab), and no email or phone number. |
| FR-07 | The site shall provide smooth-scroll navigation between sections from a menu that works on both desktop and mobile. |
| FR-08 | The site shall update all visible texts immediately when the language changes, without reloading the page. |
| FR-09 | The site shall present an About-me section (self-description), separate Dancing and Movies sections, an IT-interests block within Education, a Skills section shown as tags marked "basic level", a Languages section (Kazakh native/C2, Russian conversational, English intermediate/B1), a Goals section, and a team project "Терең ой" with the owner's role as editor-in-chief, alongside the personal-website project. |
| FR-10 | The subject list shall include Computer Networks and Cybersecurity in addition to the previous nine subjects (11 in total). |
| FR-11 | Skills shall be shown as text tags with an honest "basic level" label; no percentage bars or inflated proficiency claims. |

## 7. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | The layout shall adapt to viewports from 320 px to 1920 px with a single-column mobile layout and a multi-column desktop layout; no horizontal scrolling at any width. |
| NFR-02 | Usability | A first-time visitor shall reach any section in at most 2 interactions, and the language switcher shall be visible without scrolling. |
| NFR-03 | Accessibility | Content shall meet WCAG 2.1 AA where applicable: ≥ 4.5:1 text contrast, full keyboard navigation, visible focus indicators, semantic landmarks, `lang` attribute updated with the language. |
| NFR-04 | Privacy | The site shall set no tracking cookies and send no analytics; the only stored item is the language preference, kept locally in the browser. |
| NFR-05 | Security | The site shall have no server-side logic; all text shall be inserted via safe DOM text assignment (no HTML injection from data), and external links shall use `rel="noopener"`. |
| NFR-06 | Performance | The page shall be a single HTML file plus one CSS and one JS file (no heavy libraries), fully interactive in under 2 seconds on a 3G-class connection. |
| NFR-07 | Maintainability | All translatable strings shall live in one dictionary object per language, and colors/spacing in CSS variables, so content or theme edits touch exactly one place. |

*(7 NFRs supplied to cover every requested category.)*

## 8. User Stories

**US-01 — Language switching**
> As a visitor, I want to read the site in Kazakh, Russian, or English so that I can use the language I know best.
- **AC-01:** **Given** the site is open, **When** I click "RU" in the header, **Then** every visible text becomes Russian without a page reload.
- **AC-02:** **Given** I chose Russian, **When** I close and reopen the site, **Then** it opens in Russian.

**US-02 — Learning about education**
> As a fellow student, I want to see where and what Mahoni studies so that I know her background.
- **AC-03:** **Given** the About section is visible, **When** I read it, **Then** I see KBTU, Information Systems, 3rd year, and secondary school completion, in the selected language.

**US-03 — Browsing subjects**
> As an instructor, I want to view the list of completed subjects so that I can verify course coverage.
- **AC-04:** **Given** the Subjects section is open, **When** I view it, **Then** all eleven completed subjects (including Computer Networks and Cybersecurity) are listed in the selected language.

**US-04 — Reading hobbies, skills, and plans**
> As a visitor, I want to read about dancing, movies, skills, languages, and goals so that I get a personal picture.
- **AC-05:** **Given** the corresponding sections are visible, **When** I read them, **Then** I see dancing as a for-yourself activity, the horror-genre preference and 8th-grade "movie era", skills as basic-level tags (no percentage bars), the three language levels, and the goals including studying abroad.

**US-05 — Contact links**
> As a potential employer, I want a contact section so that I know how to reach her.
- **AC-06:** **Given** the Contact section is open, **When** I view it, **Then** I see Telegram and GitHub links to the owner's public profiles, opening in a new tab, with no email or phone shown.

**US-06 — Mobile navigation**
> As a phone user, I want a working menu so that I can jump to sections on a small screen.
- **AC-07:** **Given** the viewport is 375 px wide, **When** I tap the menu button, **Then** a navigation list opens and tapping an item scrolls me to that section and closes the menu.

## 9. Backlog

### Iteration 1 — Core static site (foundation)
| # | Item | Requirement |
|---|---|---|
| 1 | Project skeleton: `index.html`, `style.css`, `app.js`; color and spacing variables | C-4, NFR-07 |
| 2 | Semantic page structure: header, hero/About, About me, Education & IT interests, Subjects, Skills, Dancing, Movies, Projects, Languages, Goals, Contact, footer | FR-03, FR-04, FR-05, FR-06, FR-09 |
| 3 | Single-language desktop layout with all content | NFR-01 |
| 4 | Anchor navigation with smooth scrolling | FR-07 |
| 5 | Mobile layout + collapsible menu | NFR-01, US-06 |
| 6 | **Iteration 1 review:** deploy to InfinityFree, check at 320/768/1920 px | NFR-01 |

### Iteration 2 — Multilingual, polish, hardening
| # | Item | Requirement |
|---|---|---|
| 1 | Translation dictionaries (kk / ru / en) for every string | FR-01, FR-08, NFR-07 |
| 2 | Language switcher + persistence + `lang` attribute update + fallback | FR-02, NFR-03, R-1 |
| 3 | Accessibility pass: contrast check, focus styles, keyboard menu, aria labels | NFR-03 |
| 4 | Visual polish: hover states, subtle reveal animations, reduced-motion respect | C-4 |
| 5 | Security/privacy check: text-only DOM insertion, `rel="noopener"`, no cookies/analytics | NFR-04, NFR-05 |
| 6 | Performance pass + final trilingual review; contact links verified | NFR-06, R-5, FR-06 |

## 10. Sitemap

```
index.html (single page)
├── Header: logo "Mahoni's Space" · language switcher (KK | RU | EN) · menu
├── #about       — hero: "Hello, I'm Zarina", IS student, KBTU, 3rd year
├── #about-me    — self-description (2 cards)
├── #education   — KBTU/IS + IT interests (Computer Networks, Cybersecurity)
├── #subjects    — 11 completed subjects
├── #skills      — tags with "basic level" label
├── #dancing     — dancing for oneself
├── #movies      — horror genre, movie era
├── #activities  — achievements and activities
├── #projects    — «Терең ой» (team, editor-in-chief)
├── #languages   — Kazakh / Russian / English levels
├── #goals       — IT development, English, study abroad
├── #contact     — Telegram & GitHub links
└── Footer: © Mahoni's Space · year
```

## 11. Wireframes

### Desktop (≥ 1024 px)

```
┌──────────────────────────────────────────────────────────────┐
│  Mahoni's Space            KK | RU | EN        About Plans ☰ │  ← sticky header
├──────────────────────────────────────────────────────────────┤
│                                                              │
│            Hello, I'm Zarina                                 │
│   Information Systems student at KBTU, 3rd year              │
│   [ #projects ]  [ #contact ]                 (hero, pink    │
│                                                accent band)  │
├───────────────────────────────┬──────────────────────────────┤
│  #about-me (2 cards)          │                              │
├───────────────────────────────┴──────────────────────────────┤
│  #education — KBTU/IS card + IT-interests card + note card   │
├──────────────────────────────────────────────────────────────┤
│  #subjects — chips grid (11 subjects, 3–4 per row)           │
├──────────────────────────────────────────────────────────────┤
│  #skills — tag chips: [HTML & CSS · basic] [SQL · basic] …   │
├───────────────────────────────┬──────────────────────────────┤
│  #dancing (2 cards)           │  #movies (2 cards)           │
├───────────────────────────────┴──────────────────────────────┤
│  #projects — «Терең ой» card (editor-in-chief)│
├───────────────────────────────┬──────────────────────────────┤
│  #languages — 3 rows          │  #goals — 3 cards + note     │
├───────────────────────────────┴──────────────────────────────┤
│  #contact — t.me/zzarinanazargali · github.com/zarinanazargali │
├──────────────────────────────────────────────────────────────┤
│  Footer: © 2026 Mahoni's Space                               │
└──────────────────────────────────────────────────────────────┘
```

### Mobile (375 px)

```
┌──────────────────────┐
│ Mahoni's Space  ☰ ▾  │  ← hamburger opens nav list
│                      │     (About/Skills/…/Contact)
├──────────────────────┤     (KK RU EN stay in the header)
│  Hello, I'm Zarina   │
│  IS student, KBTU    │
│  [#projects] [#contact]│
├──────────────────────┤
│  About me            │
│  card · card         │
├──────────────────────┤
│  Education / IT      │
│  card · card         │
├──────────────────────┤
│  Subjects            │
│  [chip] [chip]       │  ← chips wrap, 2 per row
│  [chip] [chip] …     │
├──────────────────────┤
│  Skills              │
│  [tag] [tag] [tag]   │  ← each tagged "basic level"
├──────────────────────┤
│  Dancing · Movies    │
├──────────────────────┤
│  Projects            │
│  «Терең ой»│
├──────────────────────┤
│  Languages / Goals   │
├──────────────────────┤
│  Contact (TG / GitHub)│
├──────────────────────┤
│  © Mahoni's Space    │
└──────────────────────┘
```

## 12. Diagrams

### Use-case (Mermaid)

```mermaid
flowchart LR
    subgraph Users
        V([Visitor])
        I([Instructor])
    end
    subgraph Mahoni's Space
        UC1((Read content<br/>in chosen language))
        UC2((Switch language<br/>KK/RU/EN))
        UC3((Navigate to<br/>a section))
        UC4((View subjects<br/>and education))
        UC5((Open Telegram / GitHub<br/>contact links))
    end
    V --> UC1
    V --> UC2
    V --> UC3
    I --> UC4
    I --> UC5
    V --> UC4
```

### Component (Mermaid)

```mermaid
flowchart TD
    subgraph Browser
        HTML["index.html<br/>(semantic sections)"]
        CSS["style.css<br/>(theme variables, responsive grid)"]
        JS["app.js"]
        LS[("localStorage<br/>language preference")]
    end
    subgraph LanguageModule["app.js: i18n"]
        DICT["translations.js: {kk, ru, en}"]
        SW["switchLanguage()"]
    end
    subgraph UIModule["app.js: ui"]
        NAV["menu toggle + smooth scroll"]
        REVEAL["scroll reveal animations"]
    end
    HTML --> CSS
    HTML --> JS
    JS --> DICT
    SW --> DICT
    SW --> LS
    LS --> SW
    JS --> NAV
    JS --> REVEAL
    SW -- "textContent updates" --> HTML
    Hosting[("InfinityFree<br/>static files")] -- "serves" --> HTML
```

## 13. Design Decisions & Trade-offs

### DD-1: Client-side language switching in one page vs. three separate HTML files

**Choice:** one `index.html` with a JavaScript dictionary that swaps all texts and updates the `lang` attribute.

- **Pros:** instant switching with no reload; one file to deploy and maintain; language choice remembered locally; no duplication of markup across three files.
- **Cons:** requires JavaScript for any content (a no-JS visitor sees only the default language); all three languages ship to every visitor, adding ~2–3 KB; slightly more complex markup-to-translation wiring.
- **Why it wins:** the alternative (three nearly identical HTML files) triples the maintenance surface and violates the maintainability requirement — every content edit would need three coordinated changes. The no-JS audience for a student site is negligible.

### DD-2: Minimal vanilla stack vs. a CSS/JS framework (Tailwind, React, etc.)

**Choice:** plain HTML + one CSS file with custom properties + one small JS file.

- **Pros:** trivially deployable on InfinityFree (upload files, done); no build step, no dependency updates; tiny payload meeting the performance NFR; the code doubles as coursework demonstrating fundamentals.
- **Cons:** less built-in responsiveness/accessibility tooling, so breakpoints, focus styles, and reduced-motion support must be hand-written; adding a second project page later means reusing patterns manually rather than installing a component.
- **Why it wins:** InfinityFree has no Node.js runtime, so a framework with a build step adds complexity for zero benefit on a one-page site; the hand-written cost is small at this scale.

---

*Prepared 2026-12-05, updated after the content revision of the same date. Content limited to owner-provided facts; contact section links to the owner's public Telegram and GitHub profiles.*

## 14. Content inventory (3 languages)

Every content item on the site, its source, owner, and visibility. RU texts are
owner-authored (verbatim or lightly split into cards); KK and EN are
translations. Nothing is invented beyond these items.

| # | Item | Source | Owner | Visibility |
|---|---|---|---|---|
| 1 | Site title "Mahoni's Space" | Owner (earlier brief) | Owner | Public |
| 2 | Hero greeting "Hello, I'm Zarina" | Owner text §1 (real name) | Owner | Public |
| 3 | Hero subtitle: IS student, KBTU, 3rd year | Owner text §1 | Owner | Public |
| 4 | About me — card 1 (name, programme, year) | Owner text §1 ¶1 | Owner | Public |
| 5 | About me — card 2 (curious, creative, details, doubts) | Owner text §1 ¶2 | Owner | Public |
| 6 | Education — KBTU, Information Systems | Owner text §4 ¶1 | Owner | Public |
| 7 | Education — IT interests intro (Networks, Cybersecurity) | Owner text §4 ¶2 | Owner | Public |
| 8 | Education — IT interests detail (how networks work, security, practical value) | Owner text §4 ¶3 | Owner | Public |
| 9 | Subjects: Programming Principles, Databases, Linear Algebra, Statistics, Algorithms & DS, OOP, Web Development, Calculus, IT Audit | Owner (earlier brief) | Owner | Public |
| 10 | Subjects: Computer Networks, Cybersecurity (added) | Owner instruction (this revision) | Owner | Public |
| 11 | Skills intro (basic knowledge + hands-on experience) | Owner text §5 intro | Owner | Public |
| 12 | Skill tags: HTML & CSS, SQL, Java, Python, C++, networks & cybersecurity basics, presentations/documentation/course projects — each labelled "basic level" | Owner text §5 list | Owner | Public |
| 13 | Skills note (continues developing, wants more practice) | Owner text §5 closing | Owner | Public |
| 14 | Dancing — for myself, never in groups/studios | Owner text §2 ¶1 | Owner | Public |
| 15 | Dancing — mood, relaxation, enjoyment of music | Owner text §2 ¶2 | Owner | Public |
| 16 | Movies — horror genre preference | Owner text §3 ¶1 | Owner | Public |
| 17 | Movies — 8th-grade "movie era", less time now, interest remains | Owner text §3 ¶2 | Owner | Public |
| 18 | Project «Терең ой» — youth magazine on Abai (creativity, philosophy, legacy) | Owner text §6 ¶1 | Owner | Public |
| 19 | Project «Терең ой» — editor-in-chief role, team work, concept/roles/materials/structure, organisational skills | Owner text §6 ¶2–3 | Owner | Public (team members not named, per owner instruction) |
| 20 | Project — this personal website (HTML/CSS/JS, 3 languages) | Owner (earlier brief) | Owner | Public |
| 21 | Languages: Kazakh native/C2, Russian conversational, English intermediate/B1 | Owner text §7 | Owner | Public |
| 22 | Goals — IT development, programming/databases/cybersecurity depth | Owner text §8 ¶1 | Owner | Public |
| 23 | Goals — improve English, new tools, own projects | Owner text §8 ¶2 | Owner | Public |
| 24 | Goals — study abroad, international experience, find IT direction | Owner text §8 ¶3 | Owner | Public |
| 25 | Goals — closing belief about continuous learning | Owner text §8 ¶4 | Owner | Public |
| 26 | Contact — Telegram (t.me/zzarinanazargali) and GitHub (github.com/zarinanazargali), no email, no phone | Owner (this revision) | Owner | Public (opens in new tab, rel="noopener noreferrer") |
| 27 | Privacy note (no cookies, no data collection; contact links lead only to owner's public profiles) | Site fact | Site | Public |
| 28 | Owner's email address and phone number | — | — | Omitted (owner instruction: none published) |
| 29 | Other people in «Терең ой» team | — | — | Omitted (owner instruction: do not name others) |
| 30 | Any achievements beyond «Терең ой»  | — | — | Omitted (none provided) |
| 32 | Magazine cover image assets/teren-oi-cover.jpg | Supplied by owner; image author to be confirmed | Project team | Public |
| 33 | Achievements and activities text; secondary school completion | Owner chat answers | Owner | Public |
| 31 | Secondary school details (name, years) | — | — | Omitted (owner earlier said only "finished"; no details given) |

Update 2026-12-06: sky hero with sakura branches; the "This personal website" project card was removed.
The sakura code now lives in `app.js` (no separate file).

Current palette: white #FFFFFF, pink #F4B6C8 (button hover #EFA2B8), dark text #2F2A2A.
The first screen (hero) is an exception: a blue sky with clouds drawn in `app.js`.
Dancing and Movies are now one "Hobbies" section (`#hobbies`) with two subsections and one menu link.
