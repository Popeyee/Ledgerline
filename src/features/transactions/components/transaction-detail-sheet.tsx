import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { TransactionStatusBadge } from "./transaction-status-badge";
import { formatCurrency, formatDate } from "@/lib/formatters";
import { Transaction } from "../types/transactionTypes";

type TransactionDetailSheetProps = {
  transaction: Transaction | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function TransactionDetailSheet({
  transaction,
  open,
  onOpenChange,
}: TransactionDetailSheetProps) {
  const amount = transaction?.amount ?? 0;

  const formattedAmount =
    amount > 0
      ? `+${formatCurrency(amount, transaction?.currency)}`
      : formatCurrency(amount, transaction?.currency);

  const amountColor =
    amount > 0
      ? "text-emerald-600 dark:text-emerald-400"
      : amount < 0
        ? "text-foreground text-red-500"
        : "text-muted-foreground";

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto p-6 sm:max-w-lg">
        {transaction ? (
          <div className="flex flex-col gap-6">
            <SheetHeader className="gap-3">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Transaction
              </span>

              <SheetTitle className="text-xl">
                {transaction.merchant ?? "Unknown merchant"}
              </SheetTitle>

              <SheetDescription>{transaction.description}</SheetDescription>
            </SheetHeader>

            <section className="space-y-4">
              <h3 className="text-sm font-semibold">Transaction information</h3>

              <dl className="divide-y rounded-lg border px-3">
                <div className="flex flex-col gap-1 py-3">
                  <dt className="text-sm text-muted-foreground">
                    Transaction ID
                  </dt>
                  <dd className="break-all text-sm font-medium">
                    {transaction.id}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-sm text-muted-foreground">Account ID</dt>
                  <dd className="break-all text-right text-sm font-medium">
                    {transaction.accountId}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-sm text-muted-foreground">
                    Transaction date
                  </dt>
                  <dd className="text-right text-sm font-medium">
                    {formatDate(transaction.date)}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-sm text-muted-foreground">Status</dt>
                  <dd>
                    <TransactionStatusBadge status={transaction.status} />
                  </dd>
                </div>
              </dl>
            </section>

            <section className="space-y-3">
              <h3 className="text-sm font-semibold">Transaction amount</h3>

              <div className="rounded-lg border bg-muted/50 p-4">
                <p className="text-xs text-muted-foreground">Amount</p>

                <p
                  className={`mt-2 text-2xl font-semibold tabular-nums ${amountColor}`}
                >
                  {formattedAmount}
                </p>
              </div>
            </section>

            <SheetFooter>
              <SheetClose asChild>
                <Button variant="outline">Close</Button>
              </SheetClose>
            </SheetFooter>
          </div>
        ) : (
          <SheetHeader>
            <SheetTitle>Transaction details</SheetTitle>
            <SheetDescription>
              No transaction is currently selected.
            </SheetDescription>
          </SheetHeader>
        )}
      </SheetContent>
    </Sheet>
  );
}
