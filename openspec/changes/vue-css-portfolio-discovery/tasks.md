# Tasks

## 1. Update the introduction

- [x] 1.1 Update the existing hero intro in `app/content/site.ts` to “I’m a senior frontend engineer in Franklin, Tennessee, building accessible interfaces with Vue.js, TypeScript, and CSS.” Verify that the headline text, primary CTA, and hero motion behavior are preserved.
- [x] 1.2 Align the homepage search description with the published intro. Verify the generated title and canonical URL still match the homepage contract and that search and social descriptions use the approved copy.

## 2. Publish the Timeline case study

- [x] 2.1 Add the Timeline case study to the “Frontend systems” card under Selected Work. Verify that the short copy explains Vue reuse, CSS custom properties, and current-role semantics. Show Vue, TypeScript, CSS, and Accessibility tags, with Vue.js as the Vue tag’s hover hint.
- [x] 2.2 Link to the compact homepage timeline and detailed résumé timeline. Follow both links. Include a direct Storybook link only after verifying that the rebuilt Timeline story is public. Record any deferred Storybook link while keeping the live examples available.
- [x] 2.3 Update `public/llms.txt` with the revised site summary, case-study entry, and verified links. Check each changed URL against the published or generated routes.

## 3. Verify the build

- [x] 3.1 Check that the introduction and case study read clearly on mobile and desktop, that the CTA and example links work by keyboard, and that both screen themes and reduced motion still work.
- [x] 3.2 Run focused content and browser checks, lint, typecheck, unit tests, and production-shaped static generation. Verify the new copy in generated HTML and confirm that `robots.txt` is unchanged.

## 4. Check production after deployment

Local verification passed for the change. The public Storybook index has no Timeline story, so the case study links to both live portfolio examples. The full browser suite surfaced three existing failures on both browser profiles, reproduced against the unchanged baseline. They concern the About photo note position, footer airplane alignment, and desktop toolkit labels.

- [ ] 4.1 Fetch the canonical homepage and résumé and verify HTTP 200, self-referencing canonicals, and no `noindex` in HTML or response headers. Confirm the revised intro and case-study text are present in the homepage HTML and that its links resolve.
- [ ] 4.2 Fetch production `robots.txt` and compare it with the unchanged repository file. Verify that both canonical URLs are allowed by the rules applicable to `Claude-SearchBot` and `Claude-User`, and record the observed rules.
- [ ] 4.3 Inspect both canonical URLs in the verified Google Search Console Domain property. Record the indexed verdict and Google-selected canonical when available. Use a live test for crawlability and keep it separate from the index verdict.
- [ ] 4.4 Rerun the original unnamed recruiter prompt in a fresh Claude chat with web search. Record whether the site was fetched or cited. Review non-name impressions in Search Console when available. Treat both as observations rather than release gates.
