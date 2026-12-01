import type { Transaction } from "../data/transactions";
import type { StatusFilter } from "../types/transaction-filters";

type FilterTransactionsProps = {
  transactions: Transaction[];
  urlSearch: string;
  statusFilter: StatusFilter;
};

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
