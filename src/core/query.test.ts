import { describe, expect, it } from "vitest";
import { encodeQuery } from "./query.js";

describe("encodeQuery", () => {
  it("returns an empty string for undefined params", () => {
    expect(encodeQuery(undefined)).toBe("");
  });

  it("returns an empty string when every value is empty/zero/false", () => {
    expect(encodeQuery({ name: "", count: 0, includeDisabled: false })).toBe("");
  });

  it("omits undefined and null values", () => {
    expect(encodeQuery({ name: undefined, email: "a@b.com" })).toBe("?email=a%40b.com");
  });

  it("encodes multiple params joined with &", () => {
    const qs = encodeQuery({ name: "Jane", count: 10 });
    expect(qs).toBe("?name=Jane&count=10");
  });

  it("stringifies booleans and numbers", () => {
    expect(encodeQuery({ includeDisabled: true, skip: 5 })).toBe("?includeDisabled=true&skip=5");
  });
});
