import { describe, expect, it } from "vitest";

import { eventPlaceholders } from "@/routes/events";
import { sermonPlaceholders } from "@/routes/sermons";

describe("church page placeholders", () => {
  it("provides exactly five sermon placeholders", () => {
    expect(sermonPlaceholders).toHaveLength(5);
  });

  it("provides exactly five event entries", () => {
    expect(eventPlaceholders).toHaveLength(5);
  });

  it("includes the Christmas Carol Service", () => {
    expect(eventPlaceholders.map((event) => event.title)).toContain("Christmas Carol Service");
  });

  it("includes the End-of-Year Thanksgiving Service", () => {
    expect(eventPlaceholders.map((event) => event.title)).toContain("End-of-Year Thanksgiving Service");
  });

  it("uses the requested event names and dates", () => {
    expect(eventPlaceholders.map(({ title, date }) => [title, date])).toEqual([
      ["Love Day", "2026-12-05"],
      ["African Day", "2026-12-12"],
      ["Christmas Carol Service", "2026-12-20"],
      ["End-of-Year Thanksgiving Service", "2026-12-31"],
      ["Command the Year", "2027-01-01"],
    ]);
  });
});