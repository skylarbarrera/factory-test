# Iteration 2 Plan: Create test suite

## Goal
Create comprehensive test suite for the `greet` function with:
- Test file `src/utils/greeting.test.ts`
- Test case for normal greeting functionality
- Test cases for edge cases (empty string, special characters, etc.)
- Proper test coverage meeting project standards

## Files to Create/Modify
- **Create**: `src/utils/greeting.test.ts` - Test suite file

## Implementation Steps
1. Create `greeting.test.ts` file in `src/utils/`
2. Import the `greet` function
3. Add test cases:
   - Happy path: normal names like "World", "Alice", "Bob"
   - Edge cases:
     - Empty string ""
     - Single character names
     - Names with special characters (accents, hyphens, apostrophes)
     - Names with spaces
     - Very long names
     - Unicode characters
4. Set up Vitest configuration if needed
5. Run tests to verify they pass

## Tests
Run test suite with `npm test` or equivalent command

## Exit Criteria
- [ ] `src/utils/greeting.test.ts` file exists
- [ ] Tests cover normal greeting functionality
- [ ] Tests cover edge cases
- [ ] All tests pass successfully
- [ ] Second checkbox in SPEC.md marked complete
