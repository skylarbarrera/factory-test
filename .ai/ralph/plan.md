# Iteration 3 Plan: Update project structure

## Goal
Complete project structure updates:
- Ensure `src/utils/` directory exists (already done)
- Update any necessary index files for exports
- Verify TypeScript compilation works correctly

## Files to Create/Modify
- **Check/Create**: `src/utils/index.ts` - Export greeting function
- **Check/Update**: `src/index.ts` - Main entry point, possibly re-export utils

## Implementation Steps
1. Check if `src/utils/` directory exists (it does)
2. Create `src/utils/index.ts` to export the greet function
3. Consider updating `src/index.ts` to re-export utils if appropriate
4. Run TypeScript compilation check to verify everything works
5. Verify no compilation errors or warnings

## Tests
- Run TypeScript compilation: `tsc --noEmit`
- Verify no errors or warnings

## Exit Criteria
- [ ] `src/utils/` directory exists
- [ ] Export index files are created/updated as needed
- [ ] TypeScript compilation succeeds without errors or warnings
- [ ] Third checkbox in SPEC.md marked complete
