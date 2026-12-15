import { describe, expect, it } from "vitest";
import { shuffle } from "./shuffle";

/** A fake random function that returns the given numbers in order. */
function sequence(...values: number[]): () => number {
  let next = 0;
  return () => values[next++];
}

describe("shuffle", () => {
  it("handles empty and one-item arrays", () => {
    expect(shuffle([])).toEqual([]);
    expect(shuffle(["fr"])).toEqual(["fr"]);
  });

  it("keeps exactly the same items", () => {
    const codes = ["fr", "jp", "br", "ca", "in", "ke", "mx", "no"];
    const result = shuffle(codes);
    expect(result).toHaveLength(codes.length);
    expect([...result].sort()).toEqual([...codes].sort());
  });

  it("does not change the array it was given", () => {
    const codes = ["fr", "jp", "br"];
    shuffle(codes);
    expect(codes).toEqual(["fr", "jp", "br"]);
  });

  it("swaps with the spot the random number picks", () => {
    // i = 2: random 0 picks spot 0, swap C and A -> C B A
    // i = 1: random 0 picks spot 0, swap B and C -> B C A
    expect(shuffle(["A", "B", "C"], sequence(0, 0))).toEqual(["B", "C", "A"]);
  });

  it("can leave every item where it is", () => {
    // 0.99 always picks spot i itself, so nothing moves
    expect(shuffle(["A", "B", "C"], sequence(0.99, 0.99))).toEqual(["A", "B", "C"]);
  });

  it("gives all 6 orders of 3 items the same chance", () => {
    const runs = 60_000;
    const counts = new Map<string, number>();
    for (let k = 0; k < runs; k++) {
      const order = shuffle(["A", "B", "C"]).join("");
      counts.set(order, (counts.get(order) ?? 0) + 1);
    }

    expect(counts.size).toBe(6);
    // Each order should come up about 10,000 times. A fair shuffle lands within
    // about 300 of that almost always; 600 leaves room so the test never flakes.
    for (const count of counts.values()) {
      expect(Math.abs(count - runs / 6)).toBeLessThan(600);
    }
  });
});
