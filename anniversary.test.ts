import { describe, expect, it } from "vitest";
import { gifts, timeTogether } from "@/lib/anniversary";

describe("timeTogether", () => {
  it("counts exactly one year as 365 days", () => {
    const since = new Date("2026-01-01T00:00:00+05:45");
    const now = new Date("2027-01-01T00:00:00+05:45");
    expect(timeTogether(since, now)).toEqual({ days: 365, hours: 0, minutes: 0, seconds: 0 });
  });

  it("splits the remainder into hours, minutes and seconds", () => {
    const since = new Date("2025-12-28T00:00:00Z");
    const now = new Date("2025-12-30T03:04:05Z");
    expect(timeTogether(since, now)).toEqual({ days: 2, hours: 3, minutes: 4, seconds: 5 });
  });

  it("never goes below zero before the start date", () => {
    const since = new Date("2025-12-28T00:00:00Z");
    const now = new Date("2025-12-27T00:00:00Z");
    expect(timeTogether(since, now)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  });
});

describe("gifts", () => {
  it("is 365 gift boxes, one for each of the 365 days", () => {
    expect(gifts.boxes).toBe(365);
  });
});
