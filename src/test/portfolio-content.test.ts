import { describe, expect, it } from "vitest";

import {
  filterPortfolioProjects,
  portfolioProjectFilters,
  portfolioProjects,
} from "@/lib/portfolio-content";

describe("portfolio project filters", () => {
  it("shows every project when All is selected", () => {
    expect(filterPortfolioProjects("All")).toEqual(portfolioProjects);
  });

  it("shows only projects in the selected category", () => {
    for (const filter of portfolioProjectFilters) {
      if (filter === "All") continue;

      const results = filterPortfolioProjects(filter);
      expect(results.length).toBeGreaterThan(0);
      expect(results.every((project) => project.category === filter)).toBe(true);
    }
  });
});