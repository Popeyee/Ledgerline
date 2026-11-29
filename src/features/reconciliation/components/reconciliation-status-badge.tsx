import type { ReconciliationStatus } from "../data/reconciliation";

const statusStyles: Record<ReconciliationStatus, string> = {
  Matched: "bg-emerald-100 text-emerald-800",
  Unmatched: "bg-amber-100 text-amber-800",
  "Needs review": "bg-red-100 text-red-800",
};

type ReconciliationStatusBadgeProps = {
  status: ReconciliationStatus;
};

export function ReconciliationStatusBadge({
  status,
}: ReconciliationStatusBadgeProps) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}
