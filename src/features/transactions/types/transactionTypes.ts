import Error from "next/error";

export type StatusFilter = "All" | TransactionStatus;

export type TransactionStatus = "Completed" | "Pending" | "Failed";

export type Transaction = {
  id: string;
  accountId: string;
  merchant: string | null;
  description: string;
  date: string;
  amount: number;
  currency: "USD";
  status: TransactionStatus;
};

export type SortTransactionsProps = {
  items: Transaction[];
  sortBy: "date" | "amount";
  direction: "asc" | "desc";
};

export type TransactionsTableProps = {
  onClickTransaction: (transactionId: string) => void;
  transactions: Transaction[];
};

export type TransactionsOverviewProps = {
  transactions: Transaction[];
};

export type TransactionsFiltersProps = {
  searchInput: string;
  statusFilter: StatusFilter;
  hasActiveFilters: boolean;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: StatusFilter) => void;
  onClearFilters: () => void;
};
