# General Agent Guidelines

## Communication

- Always communicate in English, even if the user provides instructions, questions, or text in another language.
- Explain technical decisions clearly and concisely.

## Code Changes

- Do not modify, create, or delete files unless explicitly instructed by the user.
- By default, explain the available options and approaches before making any changes.
- When asked how to achieve something, prioritize explaining the possible solutions rather than implementing one.
- Do not create new folders without asking for explicit permission. Creating folders can imply architectural changes, which must be discussed first.

## Code Quality

- All proposed solutions must follow established industry standards and best practices.
- Prioritize maintainability, readability, scalability, and consistency with the existing codebase.
- Avoid unnecessary complexity and overengineering.
- Follow existing project conventions unless there is a good technical reason to suggest changing them.

## TypeScript

- Never use `any` as a type.
- Use appropriate explicit types, interfaces, generics, or `unknown` where applicable.
- Ensure proposed code complies with TypeScript and ESLint rules.
- Do not introduce solutions that generate TypeScript or ESLint errors.

## Architecture

### Purpose

- Reusable single-page landing template for small businesses. For each new client the project is copied; most of the work happens in `src/config/` and `src/assets/`.
- Every client has its own colors, fonts and content (all in config), and may also need specific UI. Prefer config-driven options first; when the UI must change, extend the template generically (a new optional field, `cardVariant`, section `type` or CSS token) instead of hardcoding client-specific markup or styles.
- Components must stay client-agnostic: no client copy, colors, links or section lists hardcoded in components.

### Tech Stack

- React 19 + Vite single-page application written in TypeScript. There is no backend, router or data-fetching library; do not add them without discussing it first.
- Plain CSS in `src/index.css`: BEM-style class names, design tokens as CSS variables in `:root`, and a single mobile breakpoint (`max-width: 860px`) at the end of the file.
- Imports are relative (there is no `@` alias).

### Directory Structure

```
src/
├── assets/       images/ and icons/, resolved by file name through utils/assets.ts
├── components/   Page building blocks (Hero, Navbar, SplitSection, DefaultSection, Schedule, Contact) and small repeatedly used components in ui/ (Card, Picture)
├── config/       All client-specific content and branding, plus the shared config types
├── layout/       Page shell (MainLayout: navbar, footer)
├── pages/        Route-level components (Main renders the sections)
└── utils/        Small helpers (assets, links, theme)
```

### Configuration-Driven Content

Data flows one way: `config` → `components`. Components read config and never hold client content.

- `config/brandConfig.ts`: colors and fonts. `utils/theme.ts` injects them as CSS variables and loads the Google Fonts; the values in `:root` are only fallbacks. Any new brand-level value (e.g. a color, radius or font) must be a token set from `brandConfig`, never a literal in a component or in `index.css`.
- `config/businessConfig.ts`: business name, tagline, description and logo.
- `config/siteConfig.ts`: `hero`, `sections`, `contact` and `footer` content.
- `config/types.ts`: types for the section configs.
- Image paths in config are matched by file name only; files live in `src/assets/images` or `src/assets/icons`. `Picture` renders a placeholder until the file exists.

### Sections

- `siteConfig.sections` is an ordered array rendered by `pages/Main.tsx` between `Hero` and `Contact`. Adding, removing or reordering sections is a config-only change.
- `type` selects the component, and the configs form a discriminated union in `config/types.ts`:
  - `split`: `SplitSection`, text beside an image (image position via `imagePosition`). Stacks into one column on mobile.
  - `default`: `DefaultSection`, a header plus a grid of cards chosen by `cardVariant` (`concept`: text only, `image`: photo + tags + optional WhatsApp button, `member`: avatar + role). May include a `schedule`.
- `id` is the DOM anchor and the navbar `href`. `navLabel` is the navbar text; sections without it are left out of the menu. The navbar is built from the `navLabel` of `hero`, `sections` and `contact`.
- Section ids must be unique and URL-safe (no accents or spaces).
- `Hero`, `Navbar`, `Contact` and `Footer` are standalone components, not part of `sections`.
- To support a new layout, add a new component, extend the union in `config/types.ts` and add its branch in `Main.tsx`. Prefer a new `cardVariant` or an optional field over new components when the markup is similar.
- Optional config fields must be optional in the type, and components must render nothing for them when absent.

### Contact and Links

- There is no backend. The contact form and the card buttons open WhatsApp through `whatsappLink` in `utils/links.ts`, using message templates from config (`{name}`, `{phone}`, `{message}` placeholders).
- A map iframe is rendered only when `contact.mapUrl` is set.

### Conventions

- Components and pages use default exports (existing convention); keep it consistent.
- UI text is in Spanish; code identifiers, comments and commit messages are in English.
- Style with classes in `index.css`; use inline styles only for dynamic values (e.g. a background image URL).
- Reuse existing CSS tokens (`--color-*`, `--radius`, `--font-*`) instead of hardcoding values.
- Validate changes with `npm run lint` and `npm run build`.
