import { describe, expect, it } from "vitest";
import { type Flag, type GameState, pickFlag, score, startGame } from "./game";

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

describe("pickFlag", () => {
  /** Clicks each code in turn, starting from a fresh game. */
  function play(...clicked: string[]): GameState {
    return clicked.reduce((state, code) => pickFlag(state, code), startGame(FLAGS));
  }

  it("scores a point for a new flag and keeps playing", () => {
    const state = play("fr");
    expect(score(state)).toBe(1);
    expect(state.picked.has("fr")).toBe(true);
    expect(state.status).toBe("playing");
  });

  it("shuffles the board after a new flag", () => {
    const start = startGame(FLAGS, 0, () => 0.99); // fr, jp, br
    // i = 2 picks spot 0, then i = 1 picks spot 0: fr jp br -> br jp fr -> jp br fr
    const state = pickFlag(start, "fr", () => 0);
    expect(codes(state.board)).toEqual(["jp", "br", "fr"]);
  });

  it("ends the run when a flag is clicked twice", () => {
    const state = play("fr", "jp", "fr");
    expect(state.status).toBe("lost");
    expect(score(state)).toBe(2);
  });

  it("wins when every flag has been clicked once", () => {
    const state = play("fr", "jp", "br");
    expect(state.status).toBe("won");
    expect(score(state)).toBe(3);
  });

  it("raises the best score as the score passes it, and never lowers it", () => {
    expect(play("fr", "jp").best).toBe(2);

    const start = startGame(FLAGS, 5);
    expect(pickFlag(start, "fr").best).toBe(5);
  });

  it("ignores clicks once the run is over", () => {
    const lost = play("fr", "fr");
    expect(pickFlag(lost, "jp")).toBe(lost);

    const won = play("fr", "jp", "br");
    expect(pickFlag(won, "fr")).toBe(won);
  });

  it("ignores a code that is not on the board", () => {
    const start = startGame(FLAGS);
    expect(pickFlag(start, "zz")).toBe(start);
  });

  it("leaves the old state unchanged", () => {
    const start = startGame(FLAGS);
    const board = [...start.board];
    pickFlag(start, "fr");
    expect(start.picked.size).toBe(0);
    expect(start.board).toEqual(board);
    expect(start.status).toBe("playing");
  });
});
