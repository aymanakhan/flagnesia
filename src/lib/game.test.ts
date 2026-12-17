import { describe, expect, it } from "vitest";
import { type Flag, score, startGame } from "./game";

const FLAGS: Flag[] = [
  { code: "fr", name: "France" },
  { code: "jp", name: "Japan" },
  { code: "br", name: "Brazil" },
];

const codes = (flags: readonly Flag[]) => flags.map((flag) => flag.code);

describe("startGame", () => {
  it("puts every flag on the board, with nothing picked yet", () => {
    const state = startGame(FLAGS);
    expect([...codes(state.board)].sort()).toEqual(["br", "fr", "jp"]);
    expect(state.picked.size).toBe(0);
    expect(score(state)).toBe(0);
    expect(state.status).toBe("playing");
  });

  it("starts with a best score of 0, or carries one over", () => {
    expect(startGame(FLAGS).best).toBe(0);
    expect(startGame(FLAGS, 7).best).toBe(7);
  });

  it("shuffles the board with the random function it is given", () => {
    // 0.99 always picks the current spot, so the order stays as given
    const state = startGame(FLAGS, 0, () => 0.99);
    expect(codes(state.board)).toEqual(["fr", "jp", "br"]);
  });
});
