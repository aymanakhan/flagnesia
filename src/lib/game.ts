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

/**
 * Applies one click and returns the new state; the old state is left as it was.
 * - A flag clicked before ends the run (lost).
 * - A new flag scores a point. If it was the last one, the run is won;
 *   otherwise the board is shuffled.
 * Clicks after the run is over, or on a code not on the board, change nothing.
 */
export function pickFlag(
  state: GameState,
  code: string,
  random: () => number = Math.random,
): GameState {
  if (state.status !== "playing") return state;
  if (!state.board.some((flag) => flag.code === code)) return state;

  if (state.picked.has(code)) {
    return { ...state, status: "lost" };
  }

  const picked = new Set(state.picked).add(code);
  const best = Math.max(state.best, picked.size);

  if (picked.size === state.board.length) {
    return { ...state, picked, best, status: "won" };
  }
  return { ...state, picked, best, board: shuffle(state.board, random) };
}
