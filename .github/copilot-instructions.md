# Nihongo project instructions

## Project shape

- This is a framework-free, offline-first PWA. Keep the implementation as plain HTML, CSS, and JavaScript unless the user explicitly requests a different architecture.
- Do not introduce a backend, account system, runtime dependency, build framework, or package manifest for routine changes.
- Preserve the 17-file deployment model. Source PWA assets live at the repository root and are copied into `dist/` by `build-dist.ps1`.
- The browser scripts are loaded in this order by `index.html`: English data, core data, vocabulary data, practice logic, games logic, then UI logic. Preserve shared globals and avoid module imports that would break this loading model.
- Use `state` and the existing helper functions instead of inventing parallel state systems. Persist user state in IndexedDB under `nihongo_db`/`nihongo_v2`; do not use `localStorage` for application state.
- Treat backup/import code and persisted state as public, user-controlled data. Sanitize imported fields and preserve existing defaults.

## Code layout

- `index.html` is the app shell. Use the existing `#view`, fixed header, and five-tab navigation structure.
- `styles.css` contains shared layout, themes, responsive rules, and accessibility styles.
- `data-core.js` and `data-vocab.js` contain learning content and core data. English content mappings belong in `lang-en.js`, `en-vocab.js`, `en-content1.js`, and `en-content2.js`.
- `app-practice.js` owns IndexedDB, backups, drills, practice tools, and practice-related state.
- `app-games.js` owns mini-games and game-state presentation.
- `app-ui.js` owns app initialization, navigation, global rendering, themes, transfer, and UI integrations.
- Read `DESIGN_GUIDE.md` before UI changes. Read `README.md` for project status and release workflow. Check current GitHub issues before bug-fix or planned-feature work.

## UI and localization

- Follow the existing mobile-first design: single-column `max-width: 680px`, fixed bottom navigation, safe-area insets, 48px touch targets, clear hierarchy, and no horizontal overflow.
- Reuse existing CSS custom properties and component classes. Do not introduce ad hoc hex colors or parallel theme mechanisms.
- Use `<details>` groups for large lists, live filters and favorite/recent patterns where established, and `.subtab-bar` for closely related action/statistics modes.
- Keep German-to-Japanese-to-English direction (`DE -> JP <- EN`), not a general German/English translation mode.
- Render visible UI text through `L('German', 'English')`, `isEn()`, or the established English data maps. Do not hardcode new untranslated German or English labels.
- Preserve accessibility: skip link, visible `:focus-visible`, `aria-live`, `role="status"` where appropriate, `aria-pressed`/`aria-selected`, reduced-motion support, keyboard shortcuts, and print behavior.

## Offline, persistence, and security

- Never add secrets, API keys, tokens, passwords, or personal-data dependencies. The repository and deployed app are public.
- Preserve IndexedDB fallback behavior and backup flows. Changes to `state` or import/export format must be backward-compatible and validated.
- Keep service-worker asset handling explicit. When shipping a source or UI/data change, bump `CACHE_NAME` in `sw.js`.
- Preserve offline behavior and the existing install/update experience. Do not add external fonts or assets that require network access.
- Use the existing `esc()`/escape patterns for rendered user or imported text.

## Change workflow

1. Inspect the relevant existing function and its callers before editing.
2. Make the smallest coherent change. Preserve established naming, globals, load order, and data formats.
3. When a feature affects UI, content, or tutorial expectations, update the app tour if needed and verify that changed labels exist in English.
4. For `styles.css`, `data-*.js`, or `app-*.js` changes:
   - Bump `CACHE_NAME` in `sw.js`.
   - Run `powershell -ExecutionPolicy Bypass -File .\build-dist.ps1`.
   - Run `python test_app.py`.
   - Run `python check_i18n.py`.
5. Use `python check_i18n.py --static` for a fast localization-only source check when a full browser run is unnecessary.
6. Before completion, verify the specific behavior rather than relying only on static checks. At minimum, check the relevant browser view and console; use the existing Playwright suite for cross-tab and persistence coverage.

## Validation

- Start the app with `powershell -ExecutionPolicy Bypass -File .\start-local.ps1`.
- Test-mode local URL: `powershell -ExecutionPolicy Bypass -File .\start-local.ps1 -TestMode`.
- Run the full suite from the repository root with `python test_app.py`.
- Run the localization suite with `python check_i18n.py`.
- Run the clean production build with `powershell -ExecutionPolicy Bypass -File .\build-dist.ps1`.
- The GitHub Pages workflow builds `dist/` automatically from `main`; do not commit generated deployment assumptions outside `dist/` unless the repository workflow requires it.
