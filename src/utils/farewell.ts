/**
 * Generates a personalized farewell message for a given name.
 *
 * @param name - The name of the person to say goodbye to
 * @returns A formatted goodbye message in the format "Goodbye, {name}!"
 *
 * @example
 * ```typescript
 * farewell("John"); // Returns: "Goodbye, John!"
 * farewell("Alice"); // Returns: "Goodbye, Alice!"
 * ```
 */
export function farewell(name: string): string {
  return `Goodbye, ${name}!`;
}
