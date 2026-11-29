import { Suspense } from "react";
import { TransactionsTable } from "@/features/transactions/components/transactions-table";

export default function TransactionsPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">Transactions</h1>
        <p className="text-sm text-muted-foreground">
          Review and manage financial transactions.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="rounded-lg border p-6 text-sm text-muted-foreground">
            Loading transactions...
          </div>
        }
      >
        <TransactionsTable />
      </Suspense>
    </div>
  );
}
