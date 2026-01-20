# Plan: T002 - Build shared navigation and footer components

## Goal
Add semantic navigation header with site logo/links and a footer with copyright to index.html.

## Task ID
T002

## Files
- **Modify:** `index.html` - Add `<header>`, `<nav>`, and `<footer>` elements

## Tests
- Verify `<nav>` element exists in index.html
- Verify `<footer>` element exists in index.html
- Verify navigation links to all four pages (Home, About, Projects, Contact)
- Verify semantic structure with proper HTML5 elements
- Verify mobile hamburger menu structure is in place

## Exit Criteria
- Semantic `<header>` with `<nav>` containing site logo/name and navigation links
- Navigation links to all four pages present
- Semantic `<footer>` with copyright and social links placeholder
- Mobile hamburger menu structure added (styling will be in T004)
- Verify command passes: `grep -l '<nav>' index.html && grep -l '<footer>' index.html && echo "Nav/Footer OK"`
