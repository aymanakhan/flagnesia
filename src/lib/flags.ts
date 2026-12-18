import type { Flag } from "./game";
import { shuffle } from "./shuffle";

/** flagcdn's list of every code it has a flag for, as { "jp": "Japan", ... }. */
export const CODES_URL = "https://flagcdn.com/en/codes.json";

/**
 * Two-letter codes in that list that the game skips. "eu" and "un" are organizations, not
 * countries. The others use exactly the same flag image as a country already in the game
 * (Bouvet Island and Svalbard use Norway's, Saint Martin France's, the US Minor Outlying
 * Islands the US flag), and two identical cards would make the game unfair.
 */
const SKIPPED = new Set(["eu", "un", "bv", "sj", "mf", "um"]);

/** Turns flagcdn's { code: name } list into the flags the game can use. */
export function toCountries(codes: Record<string, string>): Flag[] {
  return Object.entries(codes)
    .filter(([code]) => /^[a-z]{2}$/.test(code) && !SKIPPED.has(code))
    .map(([code, name]) => ({ code, name }));
}

/**
 * Downloads the country list from flagcdn. Throws an Error if the request fails.
 * `fetchFn` is the browser's fetch by default; tests pass a fake one.
 */
export async function loadCountries(fetchFn: typeof fetch = fetch): Promise<Flag[]> {
  const response = await fetchFn(CODES_URL);
  if (!response.ok) {
    throw new Error(`Couldn't load the flags (the server answered ${response.status}).`);
  }
  return toCountries(await response.json());
}

/**
 * Picks `count` different flags at random for one game.
 * Throws a RangeError if there aren't that many flags to choose from.
 */
export function pickFlags(
  flags: readonly Flag[],
  count: number,
  random: () => number = Math.random,
): Flag[] {
  if (count > flags.length) {
    throw new RangeError(`Asked for ${count} flags, but only ${flags.length} are available.`);
  }
  return shuffle(flags, random).slice(0, count);
}

/** The widths, in pixels, that flagcdn serves flag images at (other sizes don't exist). */
export type FlagWidth = 80 | 160 | 320 | 640;

/** The address of a flag's picture, like https://flagcdn.com/w320/jp.png. */
export function flagUrl(code: string, width: FlagWidth = 320): string {
  return `https://flagcdn.com/w${width}/${code}.png`;
}
