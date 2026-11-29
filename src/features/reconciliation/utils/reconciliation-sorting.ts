import { getReconciliationDifference } from "./reconciliation-calculations";
import { ReconciliationViewItem } from "./reconciliation-mappers";

type SortReconciliationItemsProps = {
  items: ReconciliationViewItem[];
  sortBy: "date" | "difference";
  direction: "asc" | "desc";
};

export function sortReconciliationItems({
  items,
  sortBy = "date",
  direction = "asc",
}: SortReconciliationItemsProps) {
  const clonedItems = [...items];
  const multiplier = direction === "asc" ? 1 : -1;

  // date
  if (sortBy == "date") {
    clonedItems.sort((a, b) => {
      return (
        (new Date(a.transactionDate).getTime() -
          new Date(b.transactionDate).getTime()) *
        multiplier
      );
    });
  }

  // difference
  if (sortBy == "difference") {
    clonedItems.sort((a, b) => {
      const differenceA = getReconciliationDifference(a);
      const differenceB = getReconciliationDifference(b);
      if (differenceA === null && differenceB === null) return 0;
      if (differenceA === null) return 1;
      if (differenceB === null) return -1;

      return (differenceA - differenceB) * multiplier;
    });
  }

  return clonedItems;
}
