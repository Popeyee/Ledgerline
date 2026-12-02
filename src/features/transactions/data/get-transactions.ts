import type {
  GetTransactionParams,
  PaginatedTransactionsResult,
} from "../types/transactionTypes";
import { calculateOffset, calculateTotalPages } from "../utils/pagination";
import { mockTransactions } from "./transactions";

export async function getTransactions({
  page,
  pageSize,
}: GetTransactionParams): Promise<PaginatedTransactionsResult> {
  const totalTransactions = mockTransactions.length;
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
    data: mockTransactions.slice(offset, pageSize * page),
    pagination,
  };
}
