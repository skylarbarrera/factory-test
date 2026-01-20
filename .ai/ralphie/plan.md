# Plan: T003 - Create home page with hero section

## Goal
Build out the complete home page structure with hero section, intro preview, and featured projects.

## Task ID
T003

## Files
- **Modify:** `index.html` - Add `<main>`, `<section>`, and `<article>` elements with hero, intro, and projects content

## Tests
- Verify `<main>` element exists
- Verify `<section>` elements exist
- Verify `<article>` elements exist (for project cards)
- Verify hero section with heading, tagline, and CTA button
- Verify intro/about preview section with link
- Verify featured projects preview section with 2-3 cards
- Verify proper semantic HTML structure

## Exit Criteria
- `index.html` has complete page structure with `<main>`
- Hero section with heading, tagline, and CTA button
- Brief intro/about preview section with "Learn More" link
- Featured projects preview section with 2-3 project cards using `<article>`
- All content uses proper semantic elements
- Verify command passes: `grep -E '<main>|<section>|<article>' index.html && echo "Semantic OK"`
