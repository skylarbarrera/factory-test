import { describe, it } from 'node:test';
import assert from 'node:assert';
import { farewell } from './farewell';

describe('farewell', () => {
  describe('basic functionality', () => {
    it('should return a farewell message for a valid string input', () => {
      assert.strictEqual(farewell('John'), 'Goodbye, John!');
    });

    it('should work with different names', () => {
      assert.strictEqual(farewell('Alice'), 'Goodbye, Alice!');
      assert.strictEqual(farewell('Bob'), 'Goodbye, Bob!');
      assert.strictEqual(farewell('Sarah'), 'Goodbye, Sarah!');
    });
  });

  describe('empty string handling', () => {
    it('should handle empty string input', () => {
      assert.strictEqual(farewell(''), 'Goodbye, !');
    });
  });

  describe('special characters', () => {
    it('should handle names with accented characters', () => {
      assert.strictEqual(farewell('José'), 'Goodbye, José!');
      assert.strictEqual(farewell('François'), 'Goodbye, François!');
      assert.strictEqual(farewell('Müller'), 'Goodbye, Müller!');
    });

    it('should handle names with apostrophes', () => {
      assert.strictEqual(farewell("O'Brien"), "Goodbye, O'Brien!");
      assert.strictEqual(farewell("D'Angelo"), "Goodbye, D'Angelo!");
    });

    it('should handle names with hyphens', () => {
      assert.strictEqual(farewell('Mary-Jane'), 'Goodbye, Mary-Jane!');
      assert.strictEqual(farewell('Jean-Claude'), 'Goodbye, Jean-Claude!');
    });

    it('should handle names with numbers', () => {
      assert.strictEqual(farewell('John123'), 'Goodbye, John123!');
      assert.strictEqual(farewell('Agent007'), 'Goodbye, Agent007!');
    });
  });

  describe('unicode characters', () => {
    it('should handle Chinese characters', () => {
      assert.strictEqual(farewell('李明'), 'Goodbye, 李明!');
      assert.strictEqual(farewell('王芳'), 'Goodbye, 王芳!');
    });

    it('should handle Japanese characters', () => {
      assert.strictEqual(farewell('田中'), 'Goodbye, 田中!');
      assert.strictEqual(farewell('さくら'), 'Goodbye, さくら!');
    });

    it('should handle Arabic characters', () => {
      assert.strictEqual(farewell('محمد'), 'Goodbye, محمد!');
    });

    it('should handle emoji characters', () => {
      assert.strictEqual(farewell('🎉'), 'Goodbye, 🎉!');
      assert.strictEqual(farewell('User😊'), 'Goodbye, User😊!');
    });
  });

  describe('whitespace handling', () => {
    it('should handle leading whitespace', () => {
      assert.strictEqual(farewell('  John'), 'Goodbye,   John!');
    });

    it('should handle trailing whitespace', () => {
      assert.strictEqual(farewell('John  '), 'Goodbye, John  !');
    });

    it('should handle leading and trailing whitespace', () => {
      assert.strictEqual(farewell('  John  '), 'Goodbye,   John  !');
    });

    it('should handle names with spaces', () => {
      assert.strictEqual(farewell('John Doe'), 'Goodbye, John Doe!');
      assert.strictEqual(farewell('Mary Jane Watson'), 'Goodbye, Mary Jane Watson!');
    });
  });

  describe('long names', () => {
    it('should handle very long names', () => {
      const longName = 'A'.repeat(100);
      assert.strictEqual(farewell(longName), `Goodbye, ${longName}!`);
    });

    it('should handle extremely long names', () => {
      const veryLongName = 'B'.repeat(1000);
      assert.strictEqual(farewell(veryLongName), `Goodbye, ${veryLongName}!`);
    });
  });
});
