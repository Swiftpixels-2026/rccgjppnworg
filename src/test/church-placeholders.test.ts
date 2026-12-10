import { describe, expect, it } from "vitest";

import { eventFlyers } from "@/components/event-flyer";
import { leadershipPhotoPlaceholders } from "@/routes/about";
import { filterSermonPlaceholders, sermonPlaceholders } from "@/routes/sermons";

describe("church page placeholders", () => {
  it("provides exactly five sermon placeholders", () => {
    expect(sermonPlaceholders).toHaveLength(5);
  });

  it("searches the sermon placeholders by message number", () => {
    expect(filterSermonPlaceholders("03")).toEqual([{ id: "sermon-3", number: "03" }]);
  });

  it("returns no sermon placeholders when a search has no match", () => {
    expect(filterSermonPlaceholders("not a message")).toEqual([]);
  });

  it("provides exactly five event entries", () => {
    expect(eventFlyers).toHaveLength(5);
  });

  it("includes the Christmas Carol Service", () => {
    expect(eventFlyers.map((event) => event.title)).toContain("Christmas Carol Service");
  });

  it("includes the End-of-Year Thanksgiving Service", () => {
    expect(eventFlyers.map((event) => event.title)).toContain("End-of-Year Thanksgiving Service");
  });

  it("uses the requested event names and dates", () => {
    expect(eventFlyers.map(({ title, date }) => [title, date])).toEqual([
      ["Love Day", "2026-12-05"],
      ["African Day", "2026-12-12"],
      ["Christmas Carol Service", "2026-12-20"],
      ["End-of-Year Thanksgiving Service", "2026-12-31"],
      ["Command the Year", "2027-01-01"],
    ]);
  });

  it("provides five leadership portrait placeholders", () => {
    expect(leadershipPhotoPlaceholders).toHaveLength(5);
  });
});