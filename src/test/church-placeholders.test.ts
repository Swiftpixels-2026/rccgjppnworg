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

  it("keeps every event date between December 5, 2026 and January 1, 2027", () => {
    for (const event of eventPlaceholders) {
      expect(event.date >= "2026-12-05").toBe(true);
      expect(event.date <= "2027-01-01").toBe(true);
    }
  });
});