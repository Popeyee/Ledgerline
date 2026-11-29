"use client";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { Separator } from "@/components/ui/separator";

import { formatDate } from "@/lib/formatters";

import { AmountCell, DifferenceCell } from "./reconciliation-amount-cells";
import { ReconciliationStatusBadge } from "./reconciliation-status-badge";

import type { ReconciliationViewItem } from "../utils/reconciliation-mappers";
import { Button } from "@/components/ui/button";

type ReconciliationDetailsSheetProps = {
  item: ReconciliationViewItem | null;
  accountNames: Record<string, string>;
  onOpenChange: (open: boolean) => void;
  onReviewAction: (itemId: string) => void;
};

export function ReconciliationDetailsSheet({
  item,
  accountNames,
  onOpenChange,
  onReviewAction,
}: ReconciliationDetailsSheetProps) {
  const resolutionNote = item?.resolutionNote;
  return (
    <Sheet open={item !== null} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto p-6 sm:max-w-lg">
        {" "}
        {item && (
          <div className="flex flex-col gap-6">
            <SheetHeader className="gap-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Reconciliation record
                </span>
                <ReconciliationStatusBadge status={item.status} />
              </div>

              <SheetTitle className="text-xl">{item.description}</SheetTitle>

              <SheetDescription>Record ID: {item.id}</SheetDescription>
            </SheetHeader>

            {/* Record information */}
            <section className="space-y-4">
              <h3 className="text-sm font-semibold">Record information</h3>

              <div className="divide-y rounded-lg border px-3">
                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="text-sm text-muted-foreground">Account</span>
                  <span className="text-right text-sm font-medium">
                    {accountNames[item.accountId] ?? item.accountId}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="text-sm text-muted-foreground">
                    Transaction ID
                  </span>
                  <span className="text-right text-sm font-medium">
                    {item.transactionId ?? "Not linked"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="text-sm text-muted-foreground">
                    Transaction date
                  </span>
                  <span className="text-sm font-medium">
                    {item.transactionDate
                      ? formatDate(item.transactionDate)
                      : "Unavailable"}
                  </span>
                </div>
              </div>
            </section>

            <Separator />

            {/* Amount comparison */}
            <section className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold">Amount comparison</h3>
                <p className="text-xs text-muted-foreground">
                  Expected amount compared with observed amount
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-muted/50 p-3">
                  <p className="text-xs text-muted-foreground">Expected</p>
                  <div className="mt-2 text-lg font-semibold">
                    <AmountCell amount={item.expectedAmount} />
                  </div>
                </div>

                <div className="rounded-lg bg-muted/50 p-3">
                  <p className="text-xs text-muted-foreground">Observed</p>
                  <div className="mt-2 text-lg font-semibold">
                    <AmountCell amount={item.observedAmount} />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <p className="text-sm font-medium">Difference</p>
                  <p className="text-xs text-muted-foreground">
                    Observed minus expected
                  </p>
                </div>

                <div className="text-lg font-semibold">
                  <DifferenceCell item={item} />
                </div>
              </div>
            </section>

            <Separator />

            {/* Reconciliation status */}
            <section className="space-y-3">
              <h3 className="text-sm font-semibold">Reconciliation status</h3>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                <ReconciliationStatusBadge status={item.status} />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Review state
                </span>
                <span className="text-sm font-medium">
                  {item.reviewState ?? "Not required"}
                </span>
              </div>
            </section>

            {/* Reconciliation resolution note */}
            {resolutionNote?.trim() && (
              <section className="space-y-3">
                <h3 className="text-sm font-semibold">Resolution note</h3>

                <div className="rounded-lg border bg-muted/50 p-4">
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                    {resolutionNote}
                  </p>
                </div>
              </section>
            )}

            {/* Reconciliation button */}
            <section className="gap-3 ">
              {item.reviewState !== null && (
                <Button onClick={() => onReviewAction(item.id)}>
                  {item.reviewState === "Resolved"
                    ? "Reopen review"
                    : "Resolve review"}
                </Button>
              )}
            </section>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
