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
  transactions: PaginatedTransactionsResult;
};

export type TransactionsFiltersProps = {
  searchInput: string;
  statusFilter: StatusFilter;
  hasActiveFilters: boolean;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: StatusFilter) => void;
  onClearFilters: () => void;
};

export type CalculateOffsetParams = {
  page: number;
  pageSize: number;
};

export type CalculateTotalPagesParams = {
  totalTransactions: number;
  pageSize: number;
};

export type PaginationMetadata = {
  page: number;
  pageSize: number;
  totalTransactions: number;
  totalPages: number;
  offset: number;
};

export type PaginatedTransactionsResult = {
  data: Transaction[];
  pagination: PaginationMetadata;
};

export type GetTransactionParams = {
  page: number;
  pageSize: number;
};
