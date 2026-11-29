import { describe, expect, it } from "vitest";

import {
  getReconciliationDifference,
  getReconciliationSummary,
  ReconciliationSummaryInput,
} from "./reconciliation-calculations";

describe("getReconciliationDifference", () => {
  it("returns the difference between observed and expected amounts", () => {
    const item = {
      expectedAmount: 100,
      observedAmount: 125,
    };

    expect(getReconciliationDifference(item)).toBe(25);
  });

  it("returns a negative difference when the observed amount is lower", () => {
    const item = {
      expectedAmount: 100,
      observedAmount: 75,
    };

    expect(getReconciliationDifference(item)).toBe(-25);
  });

  it("returns null when either amount is missing", () => {
    const missingExpected = {
      expectedAmount: null,
      observedAmount: 100,
    };

    const missingObserved = {
      expectedAmount: 100,
      observedAmount: null,
    };

    expect(getReconciliationDifference(missingExpected)).toBeNull();
    expect(getReconciliationDifference(missingObserved)).toBeNull();
  });

  it("returns zero when expected and observed amounts are equal", () => {
    const item = {
      expectedAmount: 100,
      observedAmount: 100,
    };

    expect(getReconciliationDifference(item)).toBe(0);
  });
});

describe("getReconciliationSummary", () => {
  it("returns the correct counts for reconciliation records", () => {
    const items: ReconciliationSummaryInput[] = [
      { status: "Matched", reviewState: "Resolved" },
      { status: "Matched", reviewState: "Resolved" },
      { status: "Unmatched", reviewState: "Open" },
      { status: "Needs review", reviewState: "Open" },
      { status: "Needs review", reviewState: "Open" },
    ];

    const result = getReconciliationSummary(items);

    expect(result).toEqual({
      matchedCount: 2,
      unmatchedCount: 1,
      reviewCount: 2,
      openReviewCount: 3,
      resolvedReviewCount: 2,
    });
  });

  it("returns zero counts when there are no records", () => {
    expect(getReconciliationSummary([])).toEqual({
      matchedCount: 0,
      unmatchedCount: 0,
      reviewCount: 0,
      openReviewCount: 0,
      resolvedReviewCount: 0,
    });
  });
});
