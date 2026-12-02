# Downloadable résumé PDF

Replace the visitor-facing browser print workflow with a direct download of the approved résumé PDF.

## Confirmed direction

- The user approved the final one-page PDF on November 18, 2026, including Poppins headings, Source Sans 3 body text, Vitest, and corrected heading spacing.
- Deliver the approved asset and download action now. Production analytics remains tracked separately in change 09 and Task 3 below.
- Publish the asset at the stable public path `/caitlin-hawley-resume.pdf`.
- Rename the visible `Print résumé` action to `Download résumé`.
- Remove the adjacent `Cmd + P` instruction.
- Link directly to the supplied PDF; do not invoke `window.print()` from the visible interface.
- Keep the hidden two-page `ResumePrint` composition and its browser print styles. The approved one-page PDF is maintained through the editable Word copy in Drive.
- Keep the web résumé route at `/resume` and the homepage `View full resume` action unchanged.

## Download behavior

- The résumé action is a semantic link rather than a JavaScript button.
- The link targets the same-origin PDF asset and requests download behavior where the browser supports it.
- The PDF remains available through its stable URL if a browser chooses to display it instead.
- The action remains keyboard accessible and uses the established button component styling.

## Asset requirements

- Valid PDF with exactly one US Letter page, 10.5-point Source Sans 3 body text, embedded fonts, and at least three bullets for each of the six roles.
- Matches the approved résumé content and visual hierarchy at the time of launch.
- Contains selectable text and working links where supported by the supplied asset.
- Uses a descriptive filename and document title.
- Ships with the statically generated site and returns the correct PDF content type in production.

## Analytics dependency

- Download event wiring requires the centralized production-only event contract from change 09. Asset delivery and the semantic link can proceed independently.
- Once change 09 establishes that contract, emit the approved résumé download event once per activation without including personal data.
- Local, preview, test, and Storybook environments must not send the production event.

## Boundaries

- Do not remove the hidden `ResumePrint` source composition or its two-page regression coverage.
- Do not redesign the web résumé.
- Do not change the `/resume` route, homepage résumé destination, or résumé content outside corrections required to match the supplied PDF.
- Do not implement or fabricate a placeholder PDF before the final asset is supplied.

## Acceptance

- The visible résumé action reads `Download résumé`, links to `/caitlin-hawley-resume.pdf`, and no longer presents `Cmd + P`.
- The link works with keyboard and pointer input at supported responsive widths.
- The supplied asset is present in generated output, returns as a PDF, and remains exactly one US Letter page.
- The hidden print source continues to render as two Letter pages.
- Task 3 remains open until the approved analytics event fires once in production and nowhere else.
