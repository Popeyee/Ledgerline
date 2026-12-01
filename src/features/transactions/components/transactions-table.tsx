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
import { mockTransactions } from "../data/transactions";
import { filterTransactions } from "../utils/filter-transactions";
import { sortTransactions } from "../utils/sort-transactions";
import { useState } from "react";

type TransactionsTableProps = {
  onClickTransaction: (transactionId: string) => void;
};

export function TransactionsTable({
  onClickTransaction,
}: TransactionsTableProps) {
  //

  const [sortBy, setSortBy] = useState<"date" | "amount">("date");
  const {
    searchInput,
    statusFilter,
    urlSearch,
    handleSearchChange,
    handleStatusChange,
    handleClearFilters,
  } = useTransactionFilters();

  const hasActiveFilters =
    urlSearch.trim().length > 0 || statusFilter !== "All";

  const filteredTransactions = filterTransactions({
    transactions: mockTransactions,
    urlSearch,
    statusFilter,
  });

  const sortedTransactions = sortTransactions({
    items: filteredTransactions,
    sortBy,
    direction: "desc",
  });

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
          {filteredTransactions.length}
          {filteredTransactions.length === 1 ? "transaction" : "transactions"}
        </p>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Merchant</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>
                  <button onClick={() => setSortBy("date")}>Date</button>
                </TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">
                  <button onClick={() => setSortBy("amount")}>Amount</button>
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {sortedTransactions.length > 0 ? (
                sortedTransactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell className="font-medium">
                      <Button
                        variant="link"
                        size="sm"
                        onClick={() => onClickTransaction(transaction.id)}
                      >
                        {transaction.merchant}
                      </Button>
                    </TableCell>
                    <TableCell>{transaction.description}</TableCell>
                    <TableCell>{formatDate(transaction.date)}</TableCell>
                    <TableCell>
                      <TransactionStatusBadge status={transaction.status} />
                    </TableCell>
                    <TableCell className="text-right font-medium tabular-nums">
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
