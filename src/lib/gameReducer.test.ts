import { describe, expect, it } from "vitest";
import { type Flag, score, startGame } from "./game";
import { gameReducer } from "./gameReducer";

const flags: Flag[] = [
  { code: "fr", name: "France" },
  { code: "jp", name: "Japan" },
  { code: "br", name: "Brazil" },
];

describe("gameReducer", () => {
  it("applies a pick with the game rules", () => {
    const state = gameReducer(startGame(flags), { type: "pick", code: "jp" });
    expect(score(state)).toBe(1);
    expect(state.picked.has("jp")).toBe(true);
  });

  it("ends the run when a flag is picked twice", () => {
    const once = gameReducer(startGame(flags), { type: "pick", code: "jp" });
    const twice = gameReducer(once, { type: "pick", code: "jp" });
    expect(twice.status).toBe("lost");
  });

  it("starts a new game with the given flags and keeps the best score", () => {
    let state = startGame(flags);
    state = gameReducer(state, { type: "pick", code: "fr" });
    state = gameReducer(state, { type: "pick", code: "jp" });
    state = gameReducer(state, { type: "pick", code: "fr" });

    const others: Flag[] = [
      { code: "ca", name: "Canada" },
      { code: "in", name: "India" },
    ];
    const next = gameReducer(state, { type: "newGame", flags: others });

    expect(next.status).toBe("playing");
    expect(score(next)).toBe(0);
    expect(next.best).toBe(2);
    expect(next.board.map((flag) => flag.code).sort()).toEqual(["ca", "in"]);
  });
});
