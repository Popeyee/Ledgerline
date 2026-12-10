import type {
  GetTransactionsParams,
  PaginatedTransactionsResult,
} from "../types/transactionTypes";
import { filterTransactions } from "../utils/filter-transactions";
import { calculateOffset, calculateTotalPages } from "../utils/pagination";
import { sortTransactions } from "../utils/sort-transactions";
import { mockTransactions } from "./transactions";

export async function getTransactions({
  page,
  pageSize,
  urlSearch,
  statusFilter,
  sortBy,
  direction,
}: GetTransactionsParams): Promise<PaginatedTransactionsResult> {
  //
  const filteredTransactions = filterTransactions({
    transactions: mockTransactions,
    urlSearch,
    statusFilter,
  });
  const sortedTransactions = sortTransactions({
    items: filteredTransactions,
    sortBy,
    direction,
  });
  const totalTransactions = filteredTransactions.length;

  const totalPages = calculateTotalPages({
    totalTransactions,
    pageSize,
  });

  const offset = calculateOffset({ page, pageSize });

  const pagination = {
    page,
    pageSize,
    totalTransactions,
    totalPages,
    offset,
  };

  return {
    data: sortedTransactions.slice(offset, pageSize * page),
    pagination,
  };
}
