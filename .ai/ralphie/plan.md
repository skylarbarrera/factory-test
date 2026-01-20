# Task Plan: T005

## Goal
Build about page with bio section, skills list, and proper semantic structure

## Task ID
T005

## Files to Create/Modify
- **Create:** `about.html` - New page with shared nav/footer, bio section, skills list
- **Read:** `index.html` - Reference for nav/footer structure to maintain consistency

## Implementation Details
1. Copy nav/footer structure from index.html to ensure consistency
2. Create bio section with placeholder text and image area
3. Create skills section using semantic list or skill cards
4. Maintain proper heading hierarchy (h1 for page title, h2 for section titles)
5. Use semantic HTML5 elements (main, section, article)

## Tests
- Verify file exists: `test -f about.html`
- Verify semantic structure: `grep -l '<main>' about.html`
- Verify proper heading hierarchy
- Verify skills list is present

## Exit Criteria
1. about.html file created
2. Contains shared nav and footer matching other pages
3. Bio section with image area and text placeholder
4. Skills list with semantic markup
5. Proper heading hierarchy (h1, h2, h3)
6. Verify command passes: `test -f about.html && grep -l '<main>' about.html && echo "About OK"`
