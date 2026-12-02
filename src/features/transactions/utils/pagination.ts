import type {
  CalculateOffsetParams,
  CalculateTotalPagesParams,
} from "../types/transactionTypes";

export function calculateOffset({ page, pageSize }: CalculateOffsetParams) {
  if (page <= 0 || pageSize <= 0) return 0;
  if (!Number.isInteger(page) || !Number.isInteger(pageSize)) return 0;
  const offset = (page - 1) * pageSize;
  return offset;
}

export function calculateTotalPages({
  totalTransactions,
  pageSize,
}: CalculateTotalPagesParams) {
  if (totalTransactions < 0 || pageSize <= 0) return 0;
  if (!Number.isInteger(totalTransactions) || !Number.isInteger(pageSize))
    return 0;

  return Math.ceil(totalTransactions / pageSize);
}
