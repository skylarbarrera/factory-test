# Task Plan: T006

## Goal
Build projects page with CSS Grid layout showing 6+ project cards with responsive columns (1/2/3).

## Task ID
T006

## Files to Create/Modify
- **Create:** `projects.html` - New projects page with shared nav/footer
- **Modify:** `css/styles.css` - Add project card styles and grid layout

## Implementation Details
1. Create `projects.html` with semantic structure (header, nav, main, footer)
2. Add at least 6 project cards, each containing:
   - Image placeholder
   - Project title
   - Description text
   - Tech tags list
   - Links to demo and code
3. Use CSS Grid for responsive layout:
   - Mobile (< 768px): 1 column
   - Tablet (>= 768px): 2 columns
   - Desktop (>= 1024px): 3 columns
4. Add hover effects on cards

## Tests
- Verify file exists: `test -f projects.html`
- Verify grid CSS exists: `grep 'grid' css/styles.css`
- Verify semantic HTML: `grep -l '<main>' projects.html`
- Manual: Check responsive behavior at different breakpoints

## Exit Criteria
- ✅ `projects.html` file exists with shared nav/footer
- ✅ At least 6 project cards present
- ✅ CSS Grid layout configured with responsive breakpoints
- ✅ Each card has image, title, description, tags, and links
- ✅ Hover effects implemented
- ✅ Verify command passes: `test -f projects.html && grep 'grid' css/styles.css && echo "Projects OK"`
- ✅ Full test suite passes
- ✅ Task status updated to `passed` in spec
