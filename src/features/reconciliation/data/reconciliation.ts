export type ReconciliationStatus = "Matched" | "Unmatched" | "Needs review";

export type ReconciliationReviewState = "Open" | "Resolved";

export type ReconciliationRecord = {
  id: string;
  accountId: string;
  transactionId: string | null;
  expectedAmount: number | null;
  currency: "USD";
  status: ReconciliationStatus;
  reviewState: ReconciliationReviewState | null;
  notes: string | null;
  expectedDescription?: string;
  expectedDate?: string;
  resolutionNote: string | null;
};

export type ReconciliationViewItem = ReconciliationRecord & {
  description: string;
  transactionDate: string;
  observedAmount: number | null;
};

export const mockReconciliationItems: ReconciliationRecord[] = [
  {
    id: "rec_001",
    accountId: "acc_1001",
    transactionId: "txn_001",
    expectedAmount: 125.5,
    currency: "USD",
    status: "Matched",
    reviewState: null,
    notes: null,
    resolutionNote: null,
  },
  {
    id: "rec_002",
    accountId: "acc_1002",
    transactionId: "txn_002",
    expectedAmount: 89.99,
    currency: "USD",
    status: "Needs review",
    reviewState: "Open",
    notes: "Observed amount differs from expected amount.",
    resolutionNote: null,
  },
  {
    id: "rec_003",
    accountId: "acc_1001",
    transactionId: "txn_003",
    expectedAmount: null,
    currency: "USD",
    status: "Unmatched",
    reviewState: "Open",
    notes: "No corresponding internal transaction was found.",
    resolutionNote: null,
  },
  {
    id: "rec_004",
    accountId: "acc_1002",
    transactionId: "txn_004",
    expectedAmount: 1250,
    currency: "USD",
    status: "Matched",
    reviewState: null,
    notes: null,
    resolutionNote: null,
  },
  {
    id: "rec_005",
    accountId: "acc_1001",
    transactionId: null,
    expectedAmount: 320,
    currency: "USD",
    status: "Needs review",
    reviewState: "Open",
    notes: "No corresponding observed transaction is available.",
    expectedDescription: "Vendor payment",
    expectedDate: "2026-10-05",
    resolutionNote: null,
  },
  {
    id: "rec_006",
    accountId: "acc_1002",
    transactionId: null,
    expectedAmount: 450,
    currency: "USD",
    status: "Needs review",
    reviewState: "Open",
    notes: "Expected payment has not appeared in the bank account.",
    expectedDescription: "Monthly software subscription",
    expectedDate: "2026-10-12",
    resolutionNote: null,
  },
  {
    id: "rec_007",
    accountId: "acc_1003",
    transactionId: null,
    expectedAmount: 785.25,
    currency: "USD",
    status: "Needs review",
    reviewState: "Resolved",
    notes: "Missing transaction investigated and documented.",
    expectedDescription: "Office equipment purchase",
    expectedDate: "2026-10-15",
    resolutionNote: null,
  },
  {
    id: "rec_008",
    accountId: "acc_1001",
    transactionId: "txn_001",
    expectedAmount: 125.5,
    currency: "USD",
    status: "Matched",
    reviewState: "Resolved",
    notes: "Transaction verified against the bank statement.",
    resolutionNote: null,
  },
  {
    id: "rec_009",
    accountId: "acc_1003",
    transactionId: null,
    expectedAmount: 2100,
    currency: "USD",
    status: "Needs review",
    reviewState: "Open",
    notes: "Large vendor payment requires investigation.",
    expectedDescription: "Quarterly vendor invoice",
    expectedDate: "2026-10-20",
    resolutionNote: null,
  },
];
