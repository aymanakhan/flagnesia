import { describe, expect, it, vi } from "vitest";
import { CODES_URL, loadCountries, toCountries } from "./flags";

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
