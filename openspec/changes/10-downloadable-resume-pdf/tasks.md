# Downloadable résumé PDF implementation plan

**Status:** Approved one-page PDF integrated and locally verified on November 18, 2026. Production deployment and download analytics remain open.

**Dependency:** Task 3 requires the centralized production-only event contract from `09-production-analytics`. The approved PDF and download link can ship independently.

## Task 1: Receive and validate the final asset

- [x] Receive the approved résumé PDF from the user.
- [x] Confirm the document is current, contains selectable text, and uses working links where supported.
- [x] Verify exactly one US Letter page with embedded Poppins/Source Sans 3 fonts, 10.5-point body text, and no clipping, overlap, missing glyphs, or unintended blank pages.
- [x] Add the asset as `public/caitlin-hawley-resume.pdf` without fabricating a placeholder.

## Task 2: Replace the visible print workflow

- [x] Change the résumé introduction to one `Download résumé` action.
- [x] Replace the emitted print action with a semantic link to `/caitlin-hawley-resume.pdf`.
- [x] Remove the `Cmd + P` instruction and unused visitor-facing print composable wiring.
- [x] Verify the established button styling, keyboard behavior, focus treatment, and responsive layout.
- [x] Keep `ResumePrint` and its two-page browser print styles; retain the editable Word copy as the source for the approved downloadable PDF.

## Task 3: Connect analytics

- [ ] Emit the approved résumé download event once when the link is activated.
- [ ] Use the centralized event name and parameter contract established by change 09.
- [ ] Confirm production-only initialization and no personal event parameters.

## Task 4: Verify and stop

- [x] Assert the generated site serves `/caitlin-hawley-resume.pdf` as a PDF.
- [x] Verify the visible link label, URL, keyboard activation, and responsive placement.
- [x] Verify the supplied PDF is exactly one US Letter page and the hidden print source remains two US Letter pages.
- [x] Run unit, résumé browser, typecheck, lint, and static generation checks.
- [x] Inspect the final web résumé and downloaded PDF locally before launch.
- [ ] Run the relevant analytics checks after Task 3 is implemented.
- [ ] Deploy the approved site build and confirm the production PDF URL and content type.

## Verification evidence

- 52 unit tests passed. This host uses Node 26, whose native Web Storage interferes with Happy DOM. The suite passed with `NODE_OPTIONS=--no-experimental-webstorage pnpm test`; no application storage behavior was changed.
- Résumé browser tests passed on desktop Chromium and mobile WebKit: 11 passed, with the Chromium-only PDF-generation check skipped on WebKit.
- Keyboard activation downloaded the exact approved PDF bytes with the expected filename and `application/pdf` content type.
- Lint, typecheck, and `pnpm generate` passed. The generated PDF matches `public/caitlin-hawley-resume.pdf` byte for byte.
- Inspected generated desktop and 390px mobile views. The single download action fits without horizontal overflow.
- Updated stale content-test expectations to match the user-confirmed Allocate promotion dates, Claude label, and Spec-Driven Development spelling.
