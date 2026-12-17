# AGENTS.md

## Project Overview
Open-source web application for learning languages.  
Simple, lightweight, and beginner-friendly.  
Currently uses pure vanilla HTML, CSS, and JavaScript (no frameworks).  
Goal: make language learning accessible and easy to contribute to.

## Tech Stack
- HTML5
- CSS3 (vanilla, no preprocessors for now)
- JavaScript (vanilla ES modules when needed)
- Bun (preferred package manager and runtime — do **not** use npm or yarn)
- Git + GitHub

## Project Structure
/
├── index.html               # Port — Main entry point
├── manifest.json            # PWA web app manifest
├── sw.js                    # Offline-capable PWA Service Worker (network-first)
├── logo.png                 # LinguaVela logo
├── css/
│   └── styles.css           # Global styles & accessibility themes
├── js/
│   ├── spanglish.js         # Progressive Spanglish-to-English immersion engine (Pre-A1 to C2)
│   ├── main.js              # Main JavaScript logic, bilingual i18n (ES/EN) & exercises
│   ├── lessons.js           # Lesson block module (Level 1 Pre-A1)
│   ├── lesson-a1.js … lesson-c2.js # Lesson curriculum modules (Levels 2–7, A1–C2)
│   ├── level-sections-data.js # Data for 3 extra sections per level (Reading, Expressions/False Friends, Roleplay)
│   ├── level-sections.js    # Interactive renderer for the 3 extra sections on all 7 levels
│   ├── books.js             # Books reader logic (23 stories & full-length books with level filter)
│   ├── books-beginner.js    # 5 Beginner (A0–A1) illustrated readings & comprehension questions
│   ├── books-medium.js      # 5 Medium (B1–B2) structured readings & comprehension questions
│   ├── books-extended.js    # 4 Advanced full-length books data & 20 comprehension questions each
│   ├── books-advanced.js    # 5 Advanced (C1–C2) full-length books (Austrian Economics, Driving, Dan Martell, AI, First-Time Parenting)
│   ├── practice-extra.js    # Dedicated Extra Practice Bank renderer (Grammar & Vocabulary)
│   ├── practice-extra-grammar.js # 70 extra Grammar exercises (10 per level, a0–c2)
│   ├── practice-extra-vocab.js   # 70 extra Vocabulary exercises (10 per level, a0–c2)
│   ├── listening-extra.js        # Renderer for the 2 extra Listening sections
│   ├── listening-extra-dictation.js # 70 Micro-Dictation & Connected Speech Cloze exercises
│   ├── listening-extra-dialogue.js  # 70 Interactive Dialogue & Next-Reply exercises
│   ├── practice-builder-data.js  # Data for Drag-and-Drop Builder & Live Document Lab (a0–c2)
│   ├── practice-builder.js       # Interactive Drag-and-Drop Builder & Document Lab renderer
│   ├── practice-realworld-data.js # Data for Click-to-Fix Error Detective & Register Sorter (a0–c2)
│   ├── practice-realworld.js     # Interactive Proofreading & Tone/Register Sorter renderer
│   ├── roleplay-data.js          # 12 multi-turn Mock Call, Roleplay & Interview scenarios + 6 STAR Coach drills
│   ├── roleplay-studio.js        # Voice-first Mock Call, Roleplay & Interview STAR Coach engine (Web Speech API + MediaRecorder)
│   ├── ship-sync.js              # Unified My Ship progress aggregator & JSON export/import backup
│   ├── updates.js           # Live GitHub commits & modern changelog timeline renderer
│   ├── vocabulary-animals.js # Animals flashcards (40 animals, click-to-reveal)
│   ├── vocabulary-ocean.js   # Ocean & Marine Life flashcards (30 cards, click-to-reveal)
│   ├── vocabulary-travel.js  # Travel & Exploration flashcards (30 cards, click-to-reveal)
│   ├── vocabulary-kitchen.js # Interactive Kitchen SVG scene (24 clickable objects + Find-It Challenge)
│   ├── vocabulary-scene-engine.js # Reusable engine for interactive clickable SVG vocabulary scenes (Explore, Point & Find, List Mode)
│   ├── vocabulary-living-room.js  # Interactive Living Room SVG scene (26 clickable objects)
│   ├── vocabulary-bathroom.js     # Interactive Bathroom SVG scene (26 clickable objects)
│   ├── vocabulary-bedroom.js      # Interactive Bedroom SVG scene (26 clickable objects)
│   ├── vocabulary-gym.js          # Interactive Gym SVG scene (26 clickable objects)
│   ├── vocabulary-motor.js        # Interactive Car Engine / Motor SVG scene (24 clickable parts)
│   ├── vocabulary-safari.js       # Interactive Safari SVG scene (24 clickable & listable animals)
│   ├── vocabulary-body.js         # Interactive Human Body Parts SVG scene (26 parts — face & full body)
│   ├── vocabulary-skeleton.js     # Interactive Human Skeleton SVG scene (22 bones)
│   ├── vocabulary-muscles.js      # Interactive Human Muscles SVG scene (20 muscles — front & back)
│   ├── vocabulary-organs.js       # Interactive Internal Human Organs SVG scene (18 organs)
│   ├── vocabulary-baby-room.js    # Interactive Baby's Room / Nursery SVG scene (24 items)
│   ├── vocabulary-supermarket.js  # Interactive Supermarket / Grocery Store SVG scene (24 items)
│   ├── vocabulary-hospital.js     # Interactive Hospital & Clinic SVG scene (22 items)
│   ├── vocabulary-classroom.js    # Interactive Classroom & School SVG scene (24 items)
│   ├── vocabulary-airport.js      # Interactive Airport & Airplane SVG scene (22 items)
│   └── vocabulary-workshop.js     # Interactive Workshop & Tools SVG scene (24 items)
├── assets/                  # Images, icons, audio, etc.
├── pages/                   # Separate HTML pages (top nav: Port, Lessons, Practice, Books, My Ship)
│   ├── lessons.html         # Lessons hub — categories & large icon menu of the 7 levels
│   ├── lessons-vocabulary.html # Category under Lessons: Vocabulary & Animals flashcards
│   ├── lesson-a0.html … lesson-c2.html  # One page per level (coming soon)
│   ├── practice.html        # Practice hub — large icon menu (Grammar, Vocabulary, Listening, Builder, Error Detective)
│   ├── grammar.html         # Grammar Workshop (Pre A/A0 - C2)
│   ├── vocabulary.html      # Vocabulary & Pronunciation (Pre A/A0 - C2)
│   ├── listening.html       # Listening (Pre A/A0 - C2)
│   ├── builder.html         # Real-World Message Builder (Drag & Drop) & Live Document Lab (Pre A/A0 - C2)
│   ├── real-world.html      # Real-World Error Detective (Click-to-Fix) & Tone/Register Sorter (Pre A/A0 - C2)
│   ├── roleplay.html        # Voice-First Mock Call, Roleplay & Job Interview STAR Coach Studio (A0–C2)
│   ├── books.html           # Extensive readings, not by level (coming soon)
│   ├── updates.html         # Live GitHub commits & feature changelog timeline
│   └── ship.html            # My Ship (User profile, Competences & Streaks)
├── scripts/
│   └── check.js             # Automated Bun health check (syntax, links, i18n parity, cache versions)
├── AGENTS.md
├── README.md
└── package.json             # Only if needed for Bun scripts


Keep the structure flat and simple. Avoid creating unnecessary folders.

## Commands (use Bun only)

- Install dependencies (if any):  
  `bun install`

- Start a local development server:  
  `bunx serve .`  
  or  
  `bun --hot index.html` (if using Bun's hot reload)

- Run project health checks (syntax, links, i18n parity, cache-busting):  
  `bun scripts/check.js`

- Open the project:  
  Just open `index.html` in the browser for the simplest workflow.

- Prefer Bun for any future scripts or tooling.  
  Never use `npm`, `npx`, `yarn`, or `pnpm`.

## Coding Conventions
- Use clear, readable variable and function names.
- Prefer modern vanilla JavaScript (ES6+).
- Keep CSS simple and organized (use comments to separate sections).
- Avoid adding frameworks or heavy libraries unless absolutely necessary and discussed first.
- Write comments in English.
- Keep files small and focused.

## Rules for Agents
- Do **not** introduce npm, React, Vue, Tailwind, or any framework without explicit approval.
- Prefer pure HTML, CSS, and vanilla JavaScript solutions.
- Always use Bun instead of npm/yarn.
- Make small, focused changes.
- Do not commit secrets or `.env` files.
- Update this `AGENTS.md` if the project structure or commands change significantly.
- When adding new features, prefer progressive enhancement and accessibility.

## GitHub & Contribution
- This is an open-source project. Keep the code clean and well-commented so others can contribute easily.
- Prefer clear commit messages (e.g. "Add vocabulary quiz section", "Fix mobile layout").
- Do not force-push to main.
- Create pull requests for non-trivial changes.

## Future Ideas (optional)
Possible next steps the project may grow into:
- Basic language selection (Spanish, English, etc.)
- Flashcards / vocabulary sections
- Simple quizzes
- Dark mode
- Local storage for progress
- Progressive Web App (PWA) features later

Keep the foundation simple for now.