import type {
  ReviewFilter,
  StatusFilter,
} from "../types/reconciliation-filters";

import type { ReconciliationViewItem } from "./reconciliation-mappers";

type FilterReconciliationItemsParams = {
  items: ReconciliationViewItem[];
  search: string;
  status: StatusFilter;
  review: ReviewFilter;
  accountNames: Readonly<Record<string, string>>;
};

export function filterReconciliationItems({
  items,
  search,
  status,
  review,
  accountNames,
}: FilterReconciliationItemsParams): ReconciliationViewItem[] {
  const normalizedSearch = search.trim().toLowerCase();

  return items.filter((item) => {
    const accountName = accountNames[item.accountId] ?? item.accountId;

    const matchesSearch = [
      item.description,
      accountName,
      item.transactionId ?? "",
    ].some((value) => value.toLowerCase().includes(normalizedSearch));

    const matchesStatus = status === "All" || item.status === status;

    const matchesReview = review === "All" || item.reviewState === review;

    return matchesSearch && matchesStatus && matchesReview;
  });
}
