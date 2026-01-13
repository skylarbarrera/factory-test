# Add greeting utility function

## Goal
Create a simple greeting utility function with TypeScript support and comprehensive test coverage to support the AI Software Factory testing framework.

## Tasks
- [x] Create greeting utility implementation
  - Create `src/utils/greeting.ts` file
  - Implement `greet(name: string): string` function that returns `Hello, {name}!`
  - Add proper TypeScript type annotations
  - Add JSDoc documentation for the function
- [x] Create test suite
  - Create `src/utils/greeting.test.ts` file
  - Add test case for normal greeting functionality
  - Add test cases for edge cases (empty string, special characters, etc.)
  - Ensure test coverage meets project standards
- [ ] Update project structure
  - Ensure `src/utils/` directory exists
  - Update any necessary index files for exports
  - Verify TypeScript compilation works correctly

## Acceptance Criteria
- [ ] `greet("World")` returns `"Hello, World!"`
- [ ] Function has proper TypeScript type annotations
- [ ] All tests pass successfully
- [ ] Test coverage includes both happy path and edge cases
- [ ] Code follows project's existing style and conventions
- [ ] TypeScript compilation succeeds without errors or warnings

## Notes
- This is a foundational utility for the AI Software Factory testing framework
- Consider edge cases like empty strings, null/undefined handling, and special characters in names
- Follow the project's existing testing patterns and conventions
- Ensure the implementation is consistent with TypeScript best practices
- The function should be pure (no side effects) for predictable testing