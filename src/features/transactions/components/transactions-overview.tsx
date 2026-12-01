"use client";

import React, { Suspense, useState } from "react";
import { TransactionsTable } from "./transactions-table";
import TransactionDetailSheet from "./transaction-detail-sheet";
import { mockTransactions } from "../data/transactions";

const TransactionsOverview = () => {
  const [selectedTransactionId, setSelectedTransactionId] = useState<
    string | null
  >(null);

  const selectedTransaction = mockTransactions.find(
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

      <Suspense
        fallback={
          <div className="rounded-lg border p-6 text-sm text-muted-foreground">
            Loading transactions...
          </div>
        }
      >
        <TransactionsTable onClickTransaction={handleOnClickTransaction} />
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
