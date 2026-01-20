# Task Plan: T004

## Goal
Create CSS foundation with responsive layout including custom properties, typography, navigation/footer styles, and mobile-first responsive breakpoints.

## Task ID
T004

## Files
- Create: `css/styles.css`
- Reference: `index.html` (already links to styles.css)

## Implementation Steps
1. Set up CSS custom properties (colors, fonts, spacing)
2. Add CSS reset/normalize basics
3. Define typography scale and base styles
4. Style navigation (desktop and mobile hamburger menu)
5. Style footer
6. Create responsive breakpoints (mobile-first: 320px, tablet: 768px, desktop: 1024px)
7. Implement flexbox layout for navigation and footer
8. Add utility classes for common patterns

## Tests
- Verify CSS file contains flexbox with `display: flex`
- Verify CSS file contains grid with `display: grid`
- Verify CSS file contains media queries with `@media`
- Visual check: navigation should adapt from hamburger on mobile to horizontal links on desktop
- Visual check: footer should use flexbox layout
- Visual check: project cards should use grid layout

## Exit Criteria
- `css/styles.css` file exists and is linked in HTML
- File contains CSS custom properties (variables)
- File contains CSS reset/normalize
- File contains typography styles
- File contains navigation styles (both mobile and desktop)
- File contains footer styles
- File contains at least 2 media queries for responsive breakpoints
- File contains flexbox usage (for nav/footer)
- File contains grid usage (for project cards)
- Verify command passes: `grep -E 'display:\s*flex|display:\s*grid|@media' css/styles.css && echo "CSS OK"`
