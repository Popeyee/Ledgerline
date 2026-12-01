import React from "react";
import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  GitCompareArrows,
} from "lucide-react";
import type { ReconciliationSummaryCounts } from "../utils/reconciliation-calculations";
import { ReconciliationSummary } from "./reconciliationSummary";

type ReconciliationSummaryCardsProps = ReconciliationSummaryCounts & {
  itemsLength: number;
};

export function ReconciliationSummaryCards({
  itemsLength,
  matchedCount,
  unmatchedCount,
  reviewCount,
  openReviewCount,
  resolvedReviewCount,
}: ReconciliationSummaryCardsProps) {
  return (
    <section
      aria-label="Reconciliation summary"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      <ReconciliationSummary
        title="Total records"
        value={itemsLength}
        description="Records in the current dataset"
        icon={ClipboardList}
      />

      <ReconciliationSummary
        title="Matched"
        value={matchedCount}
        description="Expected and observed amounts agree"
        icon={CheckCircle2}
      />

      <ReconciliationSummary
        title="Unmatched"
        value={unmatchedCount}
        description="Records without a corresponding transaction"
        icon={GitCompareArrows}
      />

      <ReconciliationSummary
        title="Needs review"
        value={reviewCount}
        description="Records requiring further investigation"
        icon={AlertCircle}
      />

      <ReconciliationSummary
        title="Open reviews"
        value={openReviewCount}
        description="Records awaiting review resolution"
        icon={ClipboardList}
      />

      <ReconciliationSummary
        title="Resolved reviews"
        value={resolvedReviewCount}
        description="Records marked as resolved"
        icon={CheckCircle2}
      />
    </section>
  );
}
