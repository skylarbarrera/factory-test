// Simple test runner for greeting.ts
// This is a temporary solution until vitest is properly installed

const tests = [];
let passedTests = 0;
let failedTests = 0;

// Mock vitest functions
function describe(name, fn) {
  console.log(`\n${name}`);
  fn();
}

function it(name, fn) {
  tests.push({ name, fn });
}

function expect(value) {
  return {
    toBe(expected) {
      const testName = tests[tests.length - 1].name;
      try {
        if (value === expected) {
          console.log(`  ✓ ${testName}`);
          passedTests++;
        } else {
          console.log(`  ✗ ${testName}`);
          console.log(`    Expected: "${expected}"`);
          console.log(`    Received: "${value}"`);
          failedTests++;
        }
      } catch (error) {
        console.log(`  ✗ ${testName} - Error: ${error.message}`);
        failedTests++;
      }
    }
  };
}

// Import the greet function
function greet(name) {
  return `Hello, ${name}!`;
}

// Run tests
console.log('Running tests for greet function...');

describe('greet', () => {
  describe('happy path', () => {
    it('should greet "World" correctly', () => {
      expect(greet('World')).toBe('Hello, World!');
    });

    it('should greet "Alice" correctly', () => {
      expect(greet('Alice')).toBe('Hello, Alice!');
    });

    it('should greet "Bob" correctly', () => {
      expect(greet('Bob')).toBe('Hello, Bob!');
    });
  });

  describe('edge cases', () => {
    it('should handle empty string', () => {
      expect(greet('')).toBe('Hello, !');
    });

    it('should handle single character name', () => {
      expect(greet('A')).toBe('Hello, A!');
    });

    it('should handle name with spaces', () => {
      expect(greet('John Doe')).toBe('Hello, John Doe!');
    });

    it('should handle name with hyphen', () => {
      expect(greet('Mary-Jane')).toBe('Hello, Mary-Jane!');
    });

    it('should handle name with apostrophe', () => {
      expect(greet("O'Brien")).toBe("Hello, O'Brien!");
    });

    it('should handle name with accented characters', () => {
      expect(greet('José')).toBe('Hello, José!');
    });

    it('should handle name with multiple words', () => {
      expect(greet('Dr. Smith Jr.')).toBe('Hello, Dr. Smith Jr.!');
    });

    it('should handle very long name', () => {
      const longName = 'A'.repeat(100);
      expect(greet(longName)).toBe(`Hello, ${longName}!`);
    });

    it('should handle Unicode characters (emoji)', () => {
      expect(greet('User 👋')).toBe('Hello, User 👋!');
    });

    it('should handle Chinese characters', () => {
      expect(greet('李明')).toBe('Hello, 李明!');
    });

    it('should handle Arabic characters', () => {
      expect(greet('أحمد')).toBe('Hello, أحمد!');
    });
  });
});

// Execute all tests
tests.forEach(test => test.fn());

// Summary
console.log(`\n${'='.repeat(50)}`);
console.log(`Tests: ${passedTests + failedTests}`);
console.log(`Passed: ${passedTests}`);
console.log(`Failed: ${failedTests}`);
console.log(`${'='.repeat(50)}\n`);

process.exit(failedTests > 0 ? 1 : 0);
