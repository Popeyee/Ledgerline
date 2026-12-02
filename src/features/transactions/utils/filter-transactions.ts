import type { StatusFilter, Transaction } from "../types/transactionTypes";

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
