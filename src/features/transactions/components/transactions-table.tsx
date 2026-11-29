"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency, formatDate } from "@/lib/formatters";
import { mockTransactions, type TransactionStatus } from "../data/transactions";
import { TransactionStatusBadge } from "./transaction-status-badge";

type StatusFilter = "All" | TransactionStatus;

function isValidStatus(value: string | null): value is TransactionStatus {
  return value === "Completed" || value === "Pending" || value === "Failed";
}

export function TransactionsTable() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlSearch = searchParams.get("search") ?? "";
  const urlStatus = searchParams.get("status");

  const statusFilter: StatusFilter = isValidStatus(urlStatus)
    ? urlStatus
    : "All";

  useEffect(() => {
    if (urlStatus === null || isValidStatus(urlStatus)) {
      return;
    }

    const params = new URLSearchParams(searchParams.toString());
    params.delete("status");

    const query = params.toString();
    const nextUrl = query ? `${pathname}?${query}` : pathname;

    router.replace(nextUrl, { scroll: false });
  }, [pathname, router, searchParams, urlStatus]);

  const [searchInput, setSearchInput] = useState(urlSearch);
  const debounceTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function cancelSearchDebounce() {
    if (debounceTimeoutRef.current !== null) {
      clearTimeout(debounceTimeoutRef.current);
      debounceTimeoutRef.current = null;
    }
  }

  useEffect(() => {
    const handle = window.setTimeout(() => {
      setSearchInput(urlSearch);
    }, 0);

    return () => window.clearTimeout(handle);
  }, [urlSearch]);

  const updateUrlFilters = useCallback(
    (nextSearch: string, nextStatus: StatusFilter) => {
      const params = new URLSearchParams(searchParams.toString());

      const normalizedSearch = nextSearch.trim();

      if (normalizedSearch) {
        params.set("search", normalizedSearch);
      } else {
        params.delete("search");
      }

      if (nextStatus !== "All") {
        params.set("status", nextStatus);
      } else {
        params.delete("status");
      }

      const query = params.toString();
      const nextUrl = query ? `${pathname}?${query}` : pathname;
      const currentUrl = query
        ? `${pathname}?${searchParams.toString()}`
        : pathname;

      if (nextUrl !== currentUrl) {
        router.replace(nextUrl, { scroll: false });
      }
    },
    [pathname, router, searchParams],
  );

  // Debounce changes to the search input before updating the URL.
  useEffect(() => {
    if (searchInput === urlSearch) return;

    const timeoutId = setTimeout(() => {
      updateUrlFilters(searchInput, statusFilter);
      debounceTimeoutRef.current = null;
    }, 300);

    debounceTimeoutRef.current = timeoutId;

    return () => {
      clearTimeout(timeoutId);

      if (debounceTimeoutRef.current === timeoutId) {
        debounceTimeoutRef.current = null;
      }
    };
  }, [searchInput, urlSearch, statusFilter, updateUrlFilters]);

  const search = urlSearch;

  const filteredTransactions = mockTransactions.filter((transaction) => {
    const matchesMerchant = (transaction.merchant ?? "")
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesStatus =
      statusFilter === "All" || transaction.status === statusFilter;

    return matchesMerchant && matchesStatus;
  });

  const hasActiveFilters = search.length > 0 || statusFilter !== "All";

  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            aria-label="Search transactions by merchant"
            placeholder="Search merchants..."
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            className="sm:max-w-sm"
          />

          <Select
            value={statusFilter}
            onValueChange={(value) => {
              if (
                value === "All" ||
                value === "Completed" ||
                value === "Pending" ||
                value === "Failed"
              ) {
                cancelSearchDebounce();
                updateUrlFilters(searchInput, value);
              }
            }}
          >
            <SelectTrigger
              aria-label="Filter transactions by status"
              className="sm:w-44"
            >
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="All">All statuses</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Failed">Failed</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            disabled={!hasActiveFilters && !searchInput}
            onClick={() => {
              cancelSearchDebounce();
              setSearchInput("");
              updateUrlFilters("", "All");
            }}
          >
            Clear filters
          </Button>
        </div>

        <p aria-live="polite" className="text-sm text-muted-foreground">
          {filteredTransactions.length}{" "}
          {filteredTransactions.length === 1 ? "transaction" : "transactions"}
        </p>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Merchant</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell className="font-medium">
                      {transaction.merchant}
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
