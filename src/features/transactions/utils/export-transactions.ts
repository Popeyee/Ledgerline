import type { Transaction } from "../data/transactions";

function escapeCsvValue(value: string | number | null): string {
  if (value == null) return "";
  const stringValue = String(value);
  const needsQuotes =
    stringValue.includes(",") ||
    stringValue.includes('"') ||
    stringValue.includes("\n") ||
    stringValue.includes("\r");

  if (needsQuotes) {
    const escapedValue = stringValue.replace(/"/g, '""');
    return `"${escapedValue}"`;
  }
  return stringValue;
}

export function exportTransactions(transactions: Transaction[]) {
  const headers = [
    "id",
    "date",
    "merchant",
    "description",
    "amount",
    "currency",
    "status",
  ];

  const rows = transactions.map((transaction) => [
    transaction.id,
    transaction.date,
    transaction.merchant,
    transaction.description,
    transaction.amount,
    transaction.currency,
    transaction.status,
  ]);

  //   const rows = [
  //   [
  //     "txn_1001",
  //     "2026-10-14",
  //     "Stripe",
  //     "Payment processing",
  //     1240.5,
  //     "USD",
  //     "Completed",
  //   ],

  const csvRows = rows.map((row) =>
    row.map((value) => escapeCsvValue(value)).join(","),
  );
  const csv = [headers.join(","), ...csvRows].join("\n");

  return csv;
}
