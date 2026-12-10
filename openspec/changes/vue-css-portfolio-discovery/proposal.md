# Vue and CSS portfolio discovery

## Why

Google has indexed the homepage and résumé, but recruiter-style searches in Claude did not surface the site in the observed runs. Make Caitlin's Vue.js and CSS experience easy to identify and give recruiters a concrete example to evaluate.

## What Changes

- Keep the hero headline and replace the intro beneath it with visible copy that names Vue.js, CSS, and Franklin, Tennessee.
- Add a Timeline case study under Selected Work on the homepage. Show how the same Vue component serves the compact homepage and detailed résumé layouts.
- Link to the working portfolio examples. Include a direct public Storybook link once the rebuilt Timeline story is available and verified.
- Align public metadata and `llms.txt` with the published copy and links. Check the live crawl signals after deployment.
- Preserve the existing public routes and `robots.txt` policy.

## Capabilities

### New Capabilities

- `portfolio-discovery` covers the visible frontend introduction, Timeline work sample, and production crawl verification.

### Modified Capabilities

## Impact

The change affects homepage copy, Selected Work, homepage metadata, and `public/llms.txt`. It uses the existing Timeline component and public routes. Search ranking and selection in AI answers remain observational outcomes.
