"use client";

import { Suspense, useState } from "react";
import { TransactionsTable } from "./transactions-table";
import TransactionDetailSheet from "./transaction-detail-sheet";
import type { TransactionsOverviewProps } from "../types/transactionTypes";
import LoadingPage from "@/app/(dashboard)/transactions/loading";

const TransactionsOverview = ({ transactions }: TransactionsOverviewProps) => {
  const [selectedTransactionId, setSelectedTransactionId] = useState<
    string | null
  >(null);

  const selectedTransaction = transactions.data.find(
    (trsx) => trsx.id === selectedTransactionId,
  );

  const handleOnClickTransaction = (transactionId: string) => {
    setSelectedTransactionId(transactionId);
  };
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">Transactions</h1>
        <p className="text-sm text-muted-foreground">
          Review and manage financial transactions.
        </p>
      </div>

      <Suspense fallback={<LoadingPage />}>
        <TransactionsTable
          transactions={transactions.data}
          onClickTransaction={handleOnClickTransaction}
        />
      </Suspense>

      <TransactionDetailSheet
        open={selectedTransactionId ? true : false}
        transaction={selectedTransaction ?? null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedTransactionId(null);
          }
        }}
      />
    </div>
  );
};

export default TransactionsOverview;
