import { shuffle } from "./shuffle";

/** One country's flag. `code` is its two-letter country code, like "jp". */
export type Flag = {
  readonly code: string;
  readonly name: string;
};

export type Status = "playing" | "won" | "lost";

/** Everything the game knows at one moment. A click never changes it; it makes a new one. */
export type GameState = {
  /** The flags in the order they are shown on the board. */
  readonly board: readonly Flag[];
  /** Codes of the flags clicked so far this run. Its size is the score. */
  readonly picked: ReadonlySet<string>;
  /** The highest score reached so far. */
  readonly best: number;
  readonly status: Status;
};

/** Starts a new run with the given flags in a random order. The best score carries over. */
export function startGame(
  flags: readonly Flag[],
  best = 0,
  random: () => number = Math.random,
): GameState {
  return { board: shuffle(flags, random), picked: new Set(), best, status: "playing" };
}

/** The current score: how many different flags have been clicked this run. */
export function score(state: GameState): number {
  return state.picked.size;
}
