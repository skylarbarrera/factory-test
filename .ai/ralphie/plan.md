# Task Plan: T007

## Goal
Build contact page with accessible form including name, email, subject, and message fields.

## Task ID
T007

## Files
- **Create:** `contact.html` - Contact page with shared nav/footer and contact form
- **Modify:** `css/styles.css` - Add form styling consistent with site design

## Tests
- Verify contact.html exists
- Verify form and input/textarea elements are present
- Check form accessibility (labels, proper HTML attributes)
- Test visual consistency with existing pages

## Exit Criteria
- `contact.html` created with shared navigation and footer
- Contact form includes: name, email, subject, message fields
- Form has proper accessibility (labels, aria attributes where appropriate)
- Form is styled consistently with site design
- Submit button present and styled
- Optional contact info section added
- Verification command passes: `test -f contact.html && grep -E '<form|<input|<textarea' contact.html && echo "Contact OK"`
- Page follows semantic HTML structure like other pages
