import { test, expect } from 'bun:test';
import { hello } from './hello';

test('hello returns "Hello World"', () => {
  expect(hello()).toBe('Hello World');
});
