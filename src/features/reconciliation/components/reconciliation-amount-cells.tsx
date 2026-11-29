import { formatCurrency } from "@/lib/formatters";

import type { ReconciliationViewItem } from "../utils/reconciliation-mappers";
import { getReconciliationDifference } from "../utils/reconciliation-calculations";

type AmountCellProps = {
  amount: number | null;
};

type DifferenceCellProps = {
  item: ReconciliationViewItem;
};

// Displays an amount or a fallback when the amount is unavailable.
export function AmountCell({ amount }: AmountCellProps) {
  return (
    <span className="whitespace-nowrap tabular-nums">
      {amount === null ? "Unavailable" : formatCurrency(amount)}
    </span>
  );
}

// Displays the calculated financial difference.
export function DifferenceCell({ item }: DifferenceCellProps) {
  const difference = getReconciliationDifference(item);
  if (difference === null) {
    return <span className="text-muted-foreground">Unavailable</span>;
  }

  if (difference === 0) {
    return (
      <span className="whitespace-nowrap font-medium tabular-nums text-blue-800 ">
        {formatCurrency(0)}
      </span>
    );
  }

  return (
    <span
      className={`whitespace-nowrap font-medium tabular-nums ${
        difference > 0 ? "text-red-600" : "text-emerald-700"
      }`}
    >
      {difference > 0 ? "+" : ""}
      {formatCurrency(difference)}
    </span>
  );
}
