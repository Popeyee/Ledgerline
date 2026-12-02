import type { TransactionStatus } from "@/features/transactions/types/transactionTypes";

type TransactionStatusBadgeProps = {
  status: TransactionStatus;
};

const statusStyles: Record<TransactionStatus, string> = {
  Completed: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Pending: "bg-amber-50 text-amber-700 ring-amber-600/20",
  Failed: "bg-red-50 text-red-700 ring-red-600/20",
};

export function TransactionStatusBadge({
  status,
}: TransactionStatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}
