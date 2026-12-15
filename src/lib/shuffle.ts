/**
 * Returns a new array with the same items in a random order, using the Fisher–Yates shuffle.
 * Every order is equally likely, and the input array is not changed.
 *
 * `random` must return a number from 0 (included) up to 1 (not included), like Math.random.
 * The game uses the default; tests pass a fake one so the result is predictable.
 */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1)); // a whole number from 0 to i, both included
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
