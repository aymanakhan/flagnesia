import { type Flag, type GameState, pickFlag, startGame } from "./game";

/** Everything the player can do. React's useReducer sends one of these per action. */
export type GameAction =
  { type: "pick"; code: string } | { type: "newGame"; flags: readonly Flag[] };

/**
 * Turns the current state and one action into the next state, using the rules in game.ts.
 * A new game keeps the best score, so it lasts across runs (until the page reloads).
 */
export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "pick":
      return pickFlag(state, action.code);
    case "newGame":
      return startGame(action.flags, state.best);
  }
}
