# Task Plan: T008

## Goal
Implement JavaScript form validation with inline error messages and mobile menu toggle functionality

## Task ID
T008

## Files to Create/Modify
- `js/main.js` - Create new file with form validation and mobile menu logic

## Implementation Details
1. Form validation:
   - Select the contact form and all required fields (name, email, message)
   - Add submit event listener to prevent default and validate
   - Validate required fields are not empty
   - Validate email format using regex pattern
   - Display inline error messages below invalid fields
   - Show success message on valid submission (simulated)
   - Clear previous error messages on revalidation

2. Mobile menu toggle:
   - Select hamburger menu button and navigation menu
   - Add click event listener to toggle menu visibility
   - Add appropriate ARIA attributes for accessibility

## Tests
- Verify file exists and contains required JavaScript patterns
- Manually test form validation in browser
- Manually test mobile menu toggle

## Exit Criteria
- `js/main.js` file exists
- File contains `addEventListener`, `validate`, and `querySelector` patterns
- Form validates required fields
- Email validation using regex
- Inline error messages display below fields
- Success message on valid submission
- Mobile menu toggle works
- Verify command passes: `test -f js/main.js && grep -E 'addEventListener|validate|querySelector' js/main.js && echo "JS OK"`
