"use client";

import { useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  mockReconciliationItems,
  type ReconciliationReviewState,
  type ReconciliationRecord,
} from "@/features/reconciliation/data/reconciliation";
import {
  createTransactionLookup,
  getReconciliationViewItems,
} from "@/features/reconciliation/utils/reconciliation-mappers";
import { ReconciliationFilters } from "./reconciliation-filters";
import { useReconciliationFilters } from "../hooks/use-reconciliation-filters";
import { mockTransactions } from "@/features/transactions/data/transactions";
import { ReconciliationTable } from "./reconciliation-table";
import { filterReconciliationItems } from "../utils/reconciliation-filtering";
import { getReconciliationSummary } from "../utils/reconciliation-calculations";
import { ReconciliationDetailsSheet } from "./reconciliation-details-sheet";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { TextareaField } from "@/components/shared/text-area";
import { sortReconciliationItems } from "../utils/reconciliation-sorting";
import { ReconciliationSummaryCards } from "./reconciliationSummaryCards";

const accountNames: Record<string, string> = {
  acc_1001: "Chase Business Checking",
  acc_1002: "Mercury Operating Savings",
  acc_1003: "American Express Business Credit",
};
const transactionLookup = createTransactionLookup(mockTransactions);

export function ReconciliationOverview() {
  const [reconciliationItems, setReconciliationItems] = useState<
    ReconciliationRecord[]
  >(mockReconciliationItems);

  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  const [isResolveDialogOpen, setIsResolveDialogOpen] = useState(false);

  const [pendingResolveId, setPendingResolveId] = useState<string | null>(null);

  const [resolutionNoteDraft, setResolutionNoteDraft] = useState<string>("");

  const [resolutionError, setResolutionError] = useState<null | string>(null);

  const [sortBy, setSortBy] = useState<"date" | "difference">("date");

  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  const {
    searchInput,
    statusFilter,
    reviewFilter,
    hasActiveFilters,
    handleSearchChange,
    handleStatusChange,
    handleReviewChange,
    handleClearFilters,
  } = useReconciliationFilters();

  const items = getReconciliationViewItems(
    reconciliationItems,
    transactionLookup,
  );

  const selectedItem = items.find((item) => item.id === selectedItemId) ?? null;

  const filteredItems = filterReconciliationItems({
    items,
    search: searchInput,
    status: statusFilter,
    review: reviewFilter,
    accountNames,
  });

  const sortedItems = sortReconciliationItems({
    items: filteredItems,
    sortBy,
    direction: sortDirection,
  });

  const {
    matchedCount,
    unmatchedCount,
    reviewCount,
    openReviewCount,
    resolvedReviewCount,
  } = getReconciliationSummary(items);

  function handleSetReviewState(
    itemId: string,
    targetState: ReconciliationReviewState,
  ) {
    setReconciliationItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== itemId || item.reviewState === null) {
          return item;
        }

        return {
          ...item,
          reviewState: targetState,
        };
      }),
    );
  }

  function handleReviewAction(itemId: string) {
    const item = reconciliationItems.find((record) => record.id === itemId);

    if (!item || item.reviewState === null) return;

    if (item.reviewState === "Open") {
      setPendingResolveId(itemId);
      setIsResolveDialogOpen(true);
      return;
    }
    handleSetReviewState(itemId, "Open");
  }

  function handleConfirmResolve() {
    const item = reconciliationItems.find(
      (record) => record.id === pendingResolveId,
    );

    if (item?.reviewState !== "Open") {
      return;
    }
    if (!resolutionNoteDraft.trim()) {
      setResolutionError("A resolution note is required. ");
      return;
    }

    setResolutionError(null);
    setReconciliationItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== pendingResolveId || item.reviewState !== "Open") {
          return item;
        }
        return {
          ...item,
          resolutionNote: resolutionNoteDraft.trim(),
          reviewState: "Resolved",
        };
      }),
    );
    setIsResolveDialogOpen(false);
    setResolutionNoteDraft("");
    setPendingResolveId(null);
  }

  function handleDialogOpenChange(open: boolean) {
    setIsResolveDialogOpen(open);
    if (!open) {
      setPendingResolveId(null);
      setResolutionNoteDraft("");
      setResolutionError(null);
    }
  }

  const handleResolutionNoteChange = (value: string) => {
    setResolutionNoteDraft(value);
    setResolutionError(null);
  };

  const handleSortChange = (type: "date" | "difference") => {
    setSortBy(type);
    if (type === sortBy) {
      setSortDirection((curr) => (curr === "asc" ? "desc" : "asc"));
    }
  };

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Reconciliation
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Compare expected transactions with observed financial records and
          identify discrepancies.
        </p>
      </div>

      <ReconciliationSummaryCards
        itemsLength={items.length}
        matchedCount={matchedCount}
        unmatchedCount={unmatchedCount}
        reviewCount={reviewCount}
        openReviewCount={openReviewCount}
        resolvedReviewCount={resolvedReviewCount}
      />

      <Card>
        <CardContent className="pt-6">
          <ReconciliationFilters
            searchValue={searchInput}
            statusFilter={statusFilter}
            reviewFilter={reviewFilter}
            hasActiveFilters={hasActiveFilters}
            filteredCount={filteredItems.length}
            totalCount={items.length}
            onSearchChange={handleSearchChange}
            onStatusChange={handleStatusChange}
            onReviewChange={handleReviewChange}
            onClearFilters={handleClearFilters}
          />
        </CardContent>
      </Card>

      <Card className="min-w-0">
        <CardHeader>
          <CardTitle>Reconciliation records</CardTitle>
          <p className="text-sm text-muted-foreground">
            Expected amounts are compared with observed financial records.
            Missing values are shown as unavailable.
          </p>
        </CardHeader>

        <CardContent className="min-w-0">
          <ReconciliationTable
            items={sortedItems}
            accountNames={accountNames}
            onReviewAction={handleReviewAction}
            onSelectItem={(item) => setSelectedItemId(item.id)}
            direction={sortDirection}
            onSorting={handleSortChange}
            sortBy={sortBy}
          />

          <ReconciliationDetailsSheet
            item={selectedItem}
            accountNames={accountNames}
            onOpenChange={(open) => {
              if (!open) {
                setSelectedItemId(null);
              }
            }}
            onReviewAction={handleReviewAction}
          />
        </CardContent>
      </Card>

      <ConfirmationDialog
        open={isResolveDialogOpen}
        title="Resolve this review?"
        description="Are you sure you want to resolve this review?"
        confirmLabel="Resolve review"
        onOpenChange={handleDialogOpenChange}
        onConfirm={handleConfirmResolve}
        resolutionError={resolutionError}
      >
        <TextareaField
          resolutionNote={resolutionNoteDraft}
          onChange={handleResolutionNoteChange}
        />
      </ConfirmationDialog>
    </div>
  );
}
