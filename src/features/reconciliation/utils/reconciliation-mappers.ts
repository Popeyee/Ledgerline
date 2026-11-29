import type { ReconciliationRecord } from "../data/reconciliation";

type TransactionLookupItem = {
  id: string;
  description: string;
  date: string;
  amount: number;
};

export type ReconciliationViewItem = ReconciliationRecord & {
  description: string;
  transactionDate: string;
  observedAmount: number | null;
};

export function createTransactionLookup(
  transactions: TransactionLookupItem[],
): ReadonlyMap<string, TransactionLookupItem> {
  return new Map(
    transactions.map((transaction) => [transaction.id, transaction]),
  );
}

export function getReconciliationViewItems(
  records: ReconciliationRecord[],
  transactionsById: ReadonlyMap<string, TransactionLookupItem>,
): ReconciliationViewItem[] {
  return records.map((record) => {
    const transaction = record.transactionId
      ? transactionsById.get(record.transactionId)
      : undefined;

    return {
      ...record,
      description:
        transaction?.description ??
        record.expectedDescription ??
        "Unknown transaction",
      transactionDate: transaction?.date ?? record.expectedDate ?? "",
      observedAmount: transaction?.amount ?? null,
    };
  });
}
