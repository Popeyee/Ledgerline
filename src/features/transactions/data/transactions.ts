export type TransactionStatus = "Completed" | "Pending" | "Failed";

export type Transaction = {
  id: string;
  accountId: string;
  merchant: string | null;
  description: string;
  date: string;
  amount: number;
  currency: "USD";
  status: TransactionStatus;
};

export const mockTransactions: Transaction[] = [
  {
    id: "txn_1001",
    accountId: "acc_1001",
    merchant: "Stripe",
    description: "Payment processing",
    date: "2026-10-14",
    amount: 1240.5,
    currency: "USD",
    status: "Completed",
  },
  {
    id: "txn_1002",
    accountId: "acc_1001",
    merchant: "AWS",
    description: "Cloud infrastructure",
    date: "2026-10-13",
    amount: -289.99,
    currency: "USD",
    status: "Completed",
  },
  {
    id: "txn_1003",
    accountId: "acc_1002",
    merchant: "Figma",
    description: "Design subscription",
    date: "2026-10-13",
    amount: -48,
    currency: "USD",
    status: "Pending",
  },
  {
    id: "txn_1004",
    accountId: "acc_1002",
    merchant: "Acme Corp",
    description: "Invoice payment",
    date: "2026-10-12",
    amount: 3750,
    currency: "USD",
    status: "Completed",
  },
  {
    id: "txn_1005",
    accountId: "acc_1002",
    merchant: "Notion",
    description: "Workspace subscription",
    date: "2026-10-11",
    amount: -20,
    currency: "USD",
    status: "Failed",
  },
  {
    id: "txn_001",
    accountId: "acc_1001",
    merchant: "Staples",
    description: "Office supplies",
    date: "2026-10-01",
    amount: -125.5,
    currency: "USD",
    status: "Completed",
  },
  {
    id: "txn_002",
    accountId: "acc_1002",
    merchant: "Adobe",
    description: "Software subscription",
    date: "2026-10-02",
    amount: -99.99,
    currency: "USD",
    status: "Completed",
  },
  {
    id: "txn_003",
    accountId: "acc_1001",
    merchant: "External account",
    description: "External bank transfer",
    date: "2026-10-03",
    amount: 450,
    currency: "USD",
    status: "Completed",
  },
  {
    id: "txn_004",
    accountId: "acc_1002",
    merchant: "Northstar Labs",
    description: "Client payment",
    date: "2026-10-04",
    amount: 1250,
    currency: "USD",
    status: "Completed",
  },
];
