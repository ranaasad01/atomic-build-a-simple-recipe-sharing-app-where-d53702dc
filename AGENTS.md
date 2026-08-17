# AGENTS.md

Project conventions for AI agents and humans editing this codebase.

## Original request
Build a simple recipe-sharing app where users can sign up, log in, and save their favorite recipes.

Additional details provided by the user:
- How should users sign in?: Email & Password + Google OAuth
- Should users be able to upload photos for their recipes?: Yes, support image uploads
- Should the app include any social/community features?: Ratings & reviews on recipes

## Goal
Build a warm, editorial recipe-sharing web app (RecipeShare) with a homepage feed, auth pages, recipe detail, and create/edit recipe form — all fully rendered with mock data and consistent Playfair Display + Inter styling.

## Project type
saas-app

## Design system — match this exactly
- Color tokens: `--background: #F9F5F0`, `--foreground: #1E1A17`, `--card: #FFFFFF`, `--border: #E5DDD5`, `--muted-foreground: #7A6A5A`, `--primary: #E8603C`, `--accent: #F4C27F`, `--primary-hover: #D4522F`, `--muted: #F0EAE3`, `--accent-foreground: #1E1A17`, `--accent-dark: #D4A55A`
- Fonts: Playfair_Display, Inter

## Existing components — reuse these, don't create near-duplicates
- Footer (components/Footer.tsx)
- LanguageToggle (components/LanguageToggle.tsx)
- LocaleProvider (components/LocaleProvider.tsx)
- Navbar (components/Navbar.tsx)

## Existing i18n namespaces
Every translation key must be namespaced (`hero.title`, never a bare `title`) so two components never collide on the same catalog slot. Reuse one of these, or pick a new, distinct name:
`createRecipe`, `cta`, `featured`, `features`, `footer`, `hero`, `login`, `nav`, `recipeDetail`, `recipe_card`, `signup`, `testimonials`

When editing or adding pages: preserve the design system above, reuse existing components and the shared nav data file, and keep the established structure and tone.
