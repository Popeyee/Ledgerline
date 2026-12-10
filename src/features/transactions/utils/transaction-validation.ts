import { TransactionStatus } from "../types/transactionTypes";

export const isValidSortBy = (
  value: string | null,
): value is "date" | "amount" => {
  return value === "date" || value === "amount";
};
export const isValidDirection = (
  value: string | null,
): value is "asc" | "desc" => {
  return value === "asc" || value === "desc";
};
export function isValidStatus(
  value: string | null,
): value is TransactionStatus {
  return value === "Completed" || value === "Pending" || value === "Failed";
}
