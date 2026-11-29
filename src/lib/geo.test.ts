import { describe, expect, it } from "vitest";

import { distanceKm } from "@/lib/geo";

describe("distanceKm", () => {
  it("returns 0 for the same point", () => {
    const hobart = { lat: -42.8821, lng: 147.3272 };
    expect(distanceKm(hobart, hobart)).toBe(0);
  });

  it("measures one degree of latitude as about 111.2 km", () => {
    expect(distanceKm({ lat: 0, lng: 0 }, { lat: 1, lng: 0 })).toBeCloseTo(
      111.19,
      1,
    );
  });

  it("gives the same distance in both directions", () => {
    const melbourne = { lat: -37.8136, lng: 144.9631 };
    const hobart = { lat: -42.8821, lng: 147.3272 };
    expect(distanceKm(melbourne, hobart)).toBeCloseTo(
      distanceKm(hobart, melbourne),
      6,
    );
  });

  it("puts Melbourne to Hobart at roughly 600 km", () => {
    const melbourne = { lat: -37.8136, lng: 144.9631 };
    const hobart = { lat: -42.8821, lng: 147.3272 };
    const km = distanceKm(melbourne, hobart);
    expect(km).toBeGreaterThan(550);
    expect(km).toBeLessThan(650);
  });
});
