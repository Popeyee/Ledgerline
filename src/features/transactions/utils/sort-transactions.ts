import { Transaction } from "../types/transactionTypes";

type SortTransactionsProps = {
  items: Transaction[];
  sortBy: "date" | "amount";
  direction: "asc" | "desc";
};

export function sortTransactions({
  items,
  sortBy,
  direction,
}: SortTransactionsProps) {
  const clonedItems = [...items];
  const multiplier = direction === "asc" ? 1 : -1;

  // date
  if (sortBy === "date") {
    clonedItems.sort((a, b) => {
      return a.date.localeCompare(b.date) * multiplier;
    });
  }

  // amount
  if (sortBy === "amount") {
    clonedItems.sort((a, b) => {
      return (a.amount - b.amount) * multiplier;
    });
  }

  return clonedItems;
}
