import { describe, expect, it, vi } from "vitest";
import type { Flag } from "./game";
import { CODES_URL, flagUrl, loadCountries, pickFlags, toCountries } from "./flags";

/** A small sample shaped like flagcdn's codes.json. */
const SAMPLE = {
  fr: "France",
  jp: "Japan",
  "us-ca": "California",
  "gb-eng": "England",
  eu: "European Union",
  un: "United Nations",
  mf: "Saint Martin",
  no: "Norway",
  bv: "Bouvet Island",
};

/** A fake fetch that answers every request with the given body and status code. */
function fakeFetch(body: unknown, status = 200) {
  return vi.fn(async () => new Response(JSON.stringify(body), { status }));
}

describe("toCountries", () => {
  it("keeps countries, with their names", () => {
    expect(toCountries({ fr: "France", jp: "Japan" })).toEqual([
      { code: "fr", name: "France" },
      { code: "jp", name: "Japan" },
    ]);
  });

  it("skips states and nations, organizations, and flags that copy another", () => {
    const codes = toCountries(SAMPLE).map((flag) => flag.code);
    expect(codes).toEqual(["fr", "jp", "no"]);
  });
});

describe("loadCountries", () => {
  it("downloads the list from flagcdn and returns the countries", async () => {
    const fetchFn = fakeFetch(SAMPLE);
    const countries = await loadCountries(fetchFn);
    expect(fetchFn).toHaveBeenCalledWith(CODES_URL);
    expect(countries.map((flag) => flag.name)).toEqual(["France", "Japan", "Norway"]);
  });

  it("throws a clear error when the server answers with an error", async () => {
    await expect(loadCountries(fakeFetch("Service unavailable", 503))).rejects.toThrow(
      "Couldn't load the flags (the server answered 503).",
    );
  });

  it("passes on the error when the network request fails", async () => {
    const offline = vi.fn(async () => {
      throw new TypeError("Failed to fetch");
    });
    await expect(loadCountries(offline)).rejects.toThrow("Failed to fetch");
  });
});

describe("pickFlags", () => {
  const FLAGS: Flag[] = ["fr", "jp", "br", "ca", "in"].map((code) => ({ code, name: code }));

  it("picks the number of flags asked for, all different, all from the list", () => {
    const picked = pickFlags(FLAGS, 3);
    expect(picked).toHaveLength(3);
    expect(new Set(picked).size).toBe(3);
    for (const flag of picked) expect(FLAGS).toContain(flag);
  });

  it("can pick every flag", () => {
    expect(pickFlags(FLAGS, 5)).toHaveLength(5);
  });

  it("picks the first flags of the shuffled list", () => {
    // 0.99 always keeps the order, so the first 2 flags come back
    const picked = pickFlags(FLAGS, 2, () => 0.99);
    expect(picked.map((flag) => flag.code)).toEqual(["fr", "jp"]);
  });

  it("throws when asked for more flags than there are", () => {
    expect(() => pickFlags(FLAGS, 6)).toThrow(RangeError);
  });
});

describe("flagUrl", () => {
  it("builds the flagcdn picture address, 320 pixels wide by default", () => {
    expect(flagUrl("jp")).toBe("https://flagcdn.com/w320/jp.png");
    expect(flagUrl("br", 640)).toBe("https://flagcdn.com/w640/br.png");
  });
});
