---
target: Résumé
total_score: 19
max_score: 32
na_heuristics: 9,10
p0_count: 0
p1_count: 2
target_identity: "file:/Users/caitlinhawley/Sites/caitlinhawley-portfolio/app/pages/resume.vue"
target_fingerprint: "sha256:1e1b3315ce4db5fce6976875a407c5512002b85c6ad7218332b002098f058434"
target_path: /Users/caitlinhawley/Sites/caitlinhawley-portfolio/app/pages/resume.vue
timestamp: 2026-12-02T15-47-58Z
slug: app-pages-resume-vue
---
# Résumé critique

Method: dual-agent (A: /root/design · B: /root/evidence)

Both reviewers inspected the current local build at 1280×990 and 390×844.

| Nielsen heuristic | Homepage | Résumé |
|---|---:|---:|
| Visibility of status | 2 | 2 |
| Match with real-world expectations | 3 | 3 |
| User control | 3 | 3 |
| Consistency | 3 | 2 |
| Error prevention | 2 | 3 |
| Recognition over recall | 2 | 2 |
| Efficiency | 3 | 2 |
| Aesthetic and minimalist design | 3 | 2 |
| Error recovery | 2 | N/A |
| Help | N/A | N/A |
| **Total** | **23/36** | **19/32** |

Both scores are Acceptable. Help is N/A because both pages are self-guided. Error recovery is N/A for the résumé because its primary action is a browser-managed download.

## Design specificity and strengths

The Pattern Table feels authored. The homepage’s cut portrait, measured rules, swatches, and paper-plane footer give it a strong visual point of view. The résumé’s dotted timeline and clear PDF action carry that identity into a reading surface.

The homepage has moderate cognitive load. Its primary CTA is distinct, but the work cards ask visitors to infer what each link opens. The résumé has higher reading load. Contact options, repeated summary copy, and skill groups precede the work chronology. The home page’s credibility dips when the visitor reaches the most generic illustrations. The résumé gains momentum when the role chronology starts.

## Priority Issues

1. **P1 · Mobile section jumps.** At 390px, the primary homepage CTA leaves Selected work under the sticky header. The résumé Experience deep link clips its heading. Use a sticky-header offset, verify direct and cross-route entry, and check keyboard focus. Suggested command: `$impeccable adapt`.
2. **P1 · Homepage work evidence.** Three View project links lead to Storybook, CodePen, and employment history. Use destination-specific labels and show approved public artifacts where available. Suggested command: `$impeccable clarify`.
3. **P1 · Résumé opening.** Desktop shows the same summary twice, and mobile Experience starts around 2,300px down. Keep one early summary near the PDF action and add a Jump to experience link. Suggested command: `$impeccable distill`.
4. **P2 · Navigation orientation.** Work appears current before its section, Experience never gets the homepage active state, and résumé Experience and Contact links route to the homepage. Make current location and destinations explicit. Suggested command: `$impeccable clarify`.
5. **P2 · Email handoff.** Say hello relies on the visitor’s mail app. Expose the copyable address. Suggested command: `$impeccable harden`.

## Persona flags and minor observations

A first-time visitor can mistake employment history for a project. A mobile recruiter sees the PDF before the strongest qualification evidence. A keyboard user lands on an anchor whose heading is visually hidden. Résumé timeline dates repeat on mobile. The decorative Continue label on the interaction specimen appears clickable.

## Detector

Twenty-one Vue files, zero primary findings, ten color advisories. Six are swatch mask geometry in FabricSwatches.vue; four are print-only borders in ResumePrint.vue. Neither affects the screen palette. Browser evidence came from screenshots and measured layout.

## Questions

Which approved public artifact should lead Selected work? What should a recruiter see in the first phone view of the résumé?
