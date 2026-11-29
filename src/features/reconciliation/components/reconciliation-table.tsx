import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/formatters";

import { AmountCell, DifferenceCell } from "./reconciliation-amount-cells";
import { ReconciliationStatusBadge } from "./reconciliation-status-badge";

import type { ReconciliationViewItem } from "../utils/reconciliation-mappers";
import { ListSortAscending, ListSortDescending } from "lucide-react";

type ReconciliationTableProps = {
  items: ReconciliationViewItem[];
  accountNames: Record<string, string>;
  onReviewAction: (itemId: string) => void;
  onSelectItem: (item: ReconciliationViewItem) => void;
  direction: "asc" | "desc";
  onSorting: (type: "date" | "difference") => void;
  sortBy: "date" | "difference";
};

export function ReconciliationTable({
  items,
  accountNames,
  onReviewAction,
  onSelectItem,
  direction,
  onSorting,
  sortBy,
}: ReconciliationTableProps) {
  const handleSorting = (type: "date" | "difference") => {
    onSorting(type);
  };

  return (
    <div className="w-full min-w-0 overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="min-w-48">Description</TableHead>
            <TableHead className="whitespace-nowrap">Account</TableHead>
            <TableHead
              aria-sort={sortBy == "date" ? `${direction}ending` : "none"}
              className="whitespace-nowrap"
            >
              <Button
                aria-label={`Sort by date, ${
                  direction === "asc" ? "oldest first" : "newest first"
                }`}
                variant="ghost"
                size="sm"
                onClick={() => handleSorting("date")}
              >
                Date
                {sortBy === "date" &&
                  (direction === "asc" ? (
                    <ListSortAscending />
                  ) : (
                    <ListSortDescending />
                  ))}
              </Button>
            </TableHead>
            <TableHead className="whitespace-nowrap">Expected</TableHead>
            <TableHead className="whitespace-nowrap">Observed</TableHead>
            <TableHead
              aria-sort={sortBy == "difference" ? `${direction}ending` : "none"}
              className="whitespace-nowrap"
            >
              <Button
                aria-label={`Sort by date, ${
                  direction === "asc" ? "lowest first" : "highest first"
                }`}
                variant="ghost"
                size="sm"
                onClick={() => handleSorting("difference")}
              >
                Difference
                {sortBy === "difference" &&
                  (direction === "asc" ? (
                    <ListSortAscending />
                  ) : (
                    <ListSortDescending />
                  ))}
              </Button>
            </TableHead>
            <TableHead className="whitespace-nowrap">Status</TableHead>
            <TableHead className="whitespace-nowrap">Review</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {items.length > 0 ? (
            items.map((item) => (
              <TableRow
                key={item.id}
                className="cursor-pointer"
                onClick={() => onSelectItem(item)}
              >
                <TableCell className="min-w-48">
                  <div className="font-medium">{item.description}</div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {item.transactionId
                      ? `Transaction: ${item.transactionId}`
                      : "No linked transaction"}
                  </div>
                </TableCell>

                <TableCell className="whitespace-nowrap">
                  {accountNames[item.accountId] ?? item.accountId}
                </TableCell>

                <TableCell className="whitespace-nowrap">
                  {item.transactionDate
                    ? formatDate(item.transactionDate)
                    : "Unavailable"}
                </TableCell>

                <TableCell>
                  <AmountCell amount={item.expectedAmount} />
                </TableCell>

                <TableCell>
                  <AmountCell amount={item.observedAmount} />
                </TableCell>

                <TableCell>
                  <DifferenceCell item={item} />
                </TableCell>

                <TableCell>
                  <ReconciliationStatusBadge status={item.status} />
                </TableCell>

                <TableCell>
                  {item.reviewState === null ? (
                    <span className="text-sm text-muted-foreground">
                      Not required
                    </span>
                  ) : (
                    <div className="flex flex-col items-start gap-2">
                      <span className="text-sm text-muted-foreground">
                        {item.reviewState}
                      </span>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(event) => {
                          event.stopPropagation();
                          onReviewAction(item.id);
                        }}
                      >
                        {item.reviewState === "Resolved" ? "Reopen" : "Resolve"}
                      </Button>
                    </div>
                  )}
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={8}
                className="h-24 text-center text-muted-foreground"
              >
                No reconciliation records match your filters.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
