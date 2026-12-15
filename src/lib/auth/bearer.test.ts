import { describe, expect, it } from "vitest";

import { readBearerToken } from "@/lib/auth/bearer";

describe("readBearerToken", () => {
  it("returns the token from a Bearer header", () => {
    expect(readBearerToken("Bearer abc.def.ghi")).toBe("abc.def.ghi");
  });

  it("accepts any capitalisation of 'Bearer'", () => {
    expect(readBearerToken("bearer abc")).toBe("abc");
  });

  it("returns null when the header is missing", () => {
    expect(readBearerToken(null)).toBeNull();
  });

  it("returns null for other schemes", () => {
    expect(readBearerToken("Basic dXNlcjpwYXNz")).toBeNull();
  });

  it("returns null when the token is missing or has extra parts", () => {
    expect(readBearerToken("Bearer")).toBeNull();
    expect(readBearerToken("Bearer abc extra")).toBeNull();
  });
});
