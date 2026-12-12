# Project case studies

Each long-form project narrative belongs in an MDX file named after its stable
project slug, for example `<project-slug>.mdx`. The corresponding TypeScript
project record may reference that file with `caseStudySlug: "<project-slug>"`.
The filename remains `src/content/projects/<slug>.mdx`. Only set
`caseStudySlug` when the matching file exists.

Project metadata belongs in `src/data/projects.ts`; MDX files contain narrative
content only. Do not duplicate metadata in MDX frontmatter. `@next/mdx` does
not support frontmatter by default, and this project does not add a frontmatter
parser.

Use the following headings in each case study, in this order:

1. Overview
2. Problem
3. Goals
4. Architecture
5. Implementation
6. Technical decisions
7. Challenges
8. Outcome
9. Future improvements

Add a section only when verified information is available. Do not create
speculative content to fill the outline. No case studies are present yet.
