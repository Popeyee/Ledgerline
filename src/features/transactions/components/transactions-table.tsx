import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency, formatDate } from "@/lib/formatters";
import { TransactionStatusBadge } from "./transaction-status-badge";
import TransactionFilter from "./transaction-filter";
import { useTransactionFilters } from "../hooks/use-transaction-filters";
import { ListSortAscending, ListSortDescending } from "lucide-react";
import { TransactionsTableProps } from "../types/transactionTypes";

export function TransactionsTable({
  transactions,
  onClickTransaction,
}: TransactionsTableProps) {
  //

  const {
    searchInput,
    statusFilter,
    urlSearch,
    sortBy,
    sortDirection,
    handleSearchChange,
    handleStatusChange,
    handleClearFilters,
    handleSortChange,
  } = useTransactionFilters();

  const hasActiveFilters =
    urlSearch.trim().length > 0 || statusFilter !== "All";

  return (
    <Card>
      <CardContent className="space-y-4">
        <TransactionFilter
          searchInput={searchInput}
          statusFilter={statusFilter}
          hasActiveFilters={hasActiveFilters}
          onSearchChange={handleSearchChange}
          onStatusChange={handleStatusChange}
          onClearFilters={handleClearFilters}
        />

        <p aria-live="polite" className="text-sm text-muted-foreground">
          {transactions.length}
          {transactions.length === 1 ? " transaction" : " transactions"}
        </p>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Merchant</TableHead>
                <TableHead>Description</TableHead>
                <TableHead
                  aria-sort={
                    sortBy === "date"
                      ? sortDirection === "desc"
                        ? "descending"
                        : "ascending"
                      : "none"
                  }
                >
                  <button
                    aria-label={
                      sortBy === "date"
                        ? `Sorted by date, currently ${sortDirection === "desc" ? "newest first" : "oldest first"}`
                        : "Sort by date"
                    }
                    onClick={() => handleSortChange("date")}
                  >
                    Date
                    {sortBy === "date" ? (
                      sortDirection === "asc" ? (
                        <ListSortAscending aria-hidden="true" />
                      ) : (
                        <ListSortDescending aria-hidden="true" />
                      )
                    ) : null}
                  </button>
                </TableHead>
                <TableHead>Status</TableHead>
                <TableHead
                  aria-sort={
                    sortBy === "amount"
                      ? sortDirection === "desc"
                        ? "descending"
                        : "ascending"
                      : "none"
                  }
                  className="text-right"
                >
                  <button
                    aria-label={
                      sortBy === "amount"
                        ? `Sorted by amount, currently ${sortDirection === "desc" ? "highest first" : "lowest first"}`
                        : "Sort by amount"
                    }
                    onClick={() => handleSortChange("amount")}
                  >
                    Amount
                    {sortBy === "amount" ? (
                      sortDirection === "asc" ? (
                        <ListSortAscending aria-hidden="true" />
                      ) : (
                        <ListSortDescending aria-hidden="true" />
                      )
                    ) : null}
                  </button>
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {transactions.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No transactions yet.
                  </TableCell>
                </TableRow>
              ) : transactions.length > 0 ? (
                transactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell className="font-medium">
                      <Button
                        aria-label={`${transaction.merchant ?? "No merchant name"}. View transaction details`}
                        variant="link"
                        size="sm"
                        onClick={() => onClickTransaction(transaction.id)}
                      >
                        {transaction.merchant ?? "No merchant name "}
                      </Button>
                    </TableCell>
                    <TableCell>{transaction.description}</TableCell>
                    <TableCell>{formatDate(transaction.date)}</TableCell>
                    <TableCell>
                      <TransactionStatusBadge status={transaction.status} />
                    </TableCell>
                    <TableCell
                      className={`text-right font-medium tabular-nums ${
                        transaction.amount > 0
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {formatCurrency(transaction.amount, transaction.currency)}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No transactions match your filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
