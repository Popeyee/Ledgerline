import type { ReconciliationViewItem } from "./reconciliation-mappers";
export type ReconciliationSummaryCounts = {
  matchedCount: number;
  unmatchedCount: number;
  reviewCount: number;
  openReviewCount: number;
  resolvedReviewCount: number;
};
type ReconciliationDifferenceInput = Pick<
  ReconciliationViewItem,
  "expectedAmount" | "observedAmount"
>;

export function getReconciliationDifference(
  item: ReconciliationDifferenceInput,
): number | null {
  if (item.expectedAmount === null || item.observedAmount === null) {
    return null;
  }

  return item.observedAmount - item.expectedAmount;
}

export type ReconciliationSummaryInput = Pick<
  ReconciliationViewItem,
  "status" | "reviewState"
>;

export function getReconciliationSummary(
  items: ReconciliationSummaryInput[],
): ReconciliationSummaryCounts {
  return {
    matchedCount: items.filter((item) => item.status === "Matched").length,

    unmatchedCount: items.filter((item) => item.status === "Unmatched").length,

    reviewCount: items.filter((item) => item.status === "Needs review").length,

    openReviewCount: items.filter((item) => item.reviewState === "Open").length,

    resolvedReviewCount: items.filter((item) => item.reviewState === "Resolved")
      .length,
  };
}
