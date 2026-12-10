# Portfolio Discovery

## Purpose

Help recruiters identify Caitlin’s Vue.js and CSS experience and evaluate it through a concrete, publicly available work sample.

## ADDED Requirements

### Requirement: Visible homepage introduction

The homepage SHALL preserve the headline “I build thoughtful interfaces, from system to screen.” The visible intro beneath it SHALL identify Caitlin as a senior frontend engineer in Franklin, Tennessee who builds accessible interfaces with Vue.js, TypeScript, and CSS.

#### Scenario: A recruiter opens the homepage

- **WHEN** a recruiter opens the homepage at a mobile or desktop width
- **THEN** the existing headline and revised intro are readable and the primary call to action remains usable
- **AND** the generated homepage HTML contains the intro without requiring JavaScript

### Requirement: Public Timeline case study

Selected Work SHALL include a publicly readable case study on the shared Timeline. It SHALL identify the work as part of Caitlin’s portfolio and explain the Vue component reuse, the CSS custom properties that let each layout position its markers, and how the current role is identified for assistive technology.

#### Scenario: A recruiter reads the case study

- **WHEN** a recruiter opens Selected Work
- **THEN** the generated page includes the case-study text and links to the compact homepage and detailed résumé examples
- **AND** any Storybook link points directly to a verified public story for the shared Timeline

### Requirement: Consistent public discovery

The homepage metadata and `llms.txt` SHALL reflect the published intro and work sample wherever applicable. The production homepage and résumé SHALL remain crawlable under the existing `robots.txt` policy.

#### Scenario: The change is deployed

- **WHEN** the production build goes live
- **THEN** the homepage and résumé return HTTP 200 at their canonical URLs and serve their expected canonical tags without `noindex` directives
- **AND** the unchanged production `robots.txt` permits both URLs, including for `Claude-SearchBot` and `Claude-User`
- **AND** the revised homepage intro and case study are present in the production HTML
