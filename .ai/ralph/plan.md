# Iteration 1 Plan: Create greeting utility implementation

## Goal
Create `src/utils/greeting.ts` with a `greet(name: string): string` function that:
- Returns `Hello, {name}!`
- Has proper TypeScript type annotations
- Has JSDoc documentation
- Is a pure function (no side effects)

## Files to Create/Modify
- **Create**: `src/utils/greeting.ts` - Main implementation file

## Implementation Steps
1. Create `src/utils/` directory if it doesn't exist
2. Create `greeting.ts` file with:
   - JSDoc comment explaining the function
   - Type-safe function signature
   - Simple implementation returning formatted string
3. Verify TypeScript compilation works

## Tests
No tests in this iteration - tests are in task 2.
Will verify the code compiles with `bun tsc --noEmit` or similar.

## Exit Criteria
- [ ] `src/utils/greeting.ts` file exists
- [ ] `greet(name: string): string` function implemented
- [ ] Function returns `Hello, {name}!` format
- [ ] JSDoc documentation added
- [ ] TypeScript types are correct
- [ ] Code compiles without errors
- [ ] First checkbox in SPEC.md marked complete
