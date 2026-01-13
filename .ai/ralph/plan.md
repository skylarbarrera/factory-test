# Iteration 3 Plan: Update project exports

## Goal
Update project exports to include the farewell function, making it available for import from the main module.

## Files to Create/Modify
- Modify: `src/index.ts` - Add export for farewell function

## Implementation Details
1. Read current `src/index.ts` to understand export pattern
2. Add export for farewell function from utils/farewell
3. Verify the export works correctly

## Tests to Run
- Type check with `npm run type-check`
- Verify import works (manual check or simple test)
- Run existing tests to ensure nothing broke

## Exit Criteria
- [x] farewell function exported from src/index.ts
- [x] Export follows existing patterns in the project
- [x] Type checking passes
- [x] All tests still pass

## Notes
- Current src/index.ts has a hello() function
- Should add farewell export alongside existing exports
