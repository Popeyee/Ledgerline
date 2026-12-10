import type {
  FilterTransactionsProps,
  Transaction,
} from "../types/transactionTypes";

export function filterTransactions({
  transactions,
  urlSearch,
  statusFilter,
}: FilterTransactionsProps): Transaction[] {
  return transactions.filter((transaction) => {
    const matchesMerchant = (transaction.merchant ?? "")
      .toLowerCase()
      .includes(urlSearch.trim().toLowerCase());

    const matchesStatus =
      statusFilter === "All" || transaction.status === statusFilter;

    return matchesMerchant && matchesStatus;
  });
}
