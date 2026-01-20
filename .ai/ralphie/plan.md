# Plan: T001 - Set up project structure and base HTML template

## Goal
Create the foundational directory structure and HTML5 boilerplate for the portfolio website.

## Task ID
T001

## Files
- **Create:** `index.html` - Base HTML5 template with semantic structure
- **Create:** `css/` directory
- **Create:** `js/` directory
- **Create:** `assets/images/` directory
- **Create:** `css/styles.css` - Empty placeholder file
- **Create:** `js/main.js` - Empty placeholder file

## Tests
- Verify `index.html` exists
- Verify `css/`, `js/`, and `assets/images/` directories exist
- Verify proper HTML5 structure with semantic elements
- Verify meta viewport tag for responsive design
- Verify CSS and JS files are linked correctly

## Exit Criteria
- All directories created
- `index.html` contains valid HTML5 boilerplate
- Meta viewport tag present
- CSS file linked in `<head>`
- JS file linked before closing `</body>`
- Verify command passes: `test -f index.html && test -d css && test -d js && test -d assets/images && echo "Structure OK"`
