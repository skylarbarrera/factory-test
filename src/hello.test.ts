import { test, expect } from 'bun:test';
import { hello } from './hello';

test('hello function returns greeting message', () => {
  expect(hello()).toBe('Hello World');
});
