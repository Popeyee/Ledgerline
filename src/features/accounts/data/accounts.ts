export type AccountType = "Checking" | "Savings" | "Credit";

export type AccountConnectionStatus =
  | "Connected"
  | "Disconnected"
  | "Needs attention";

export type FinancialAccount = {
  id: string;
  institution: string;
  name: string;
  type: AccountType;
  accountNumberLast4: string;
  balance: number;
  currency: "USD";
  connectionStatus: AccountConnectionStatus;
  lastSyncedAt: string | null;
};

export const mockAccounts: FinancialAccount[] = [
  {
    id: "acc_1001",
    institution: "Chase",
    name: "Business Checking",
    type: "Checking",
    accountNumberLast4: "4821",
    balance: 24580.75,
    currency: "USD",
    connectionStatus: "Connected",
    lastSyncedAt: "2026-10-14T14:30:00.000Z",
  },
  {
    id: "acc_1002",
    institution: "Mercury",
    name: "Operating Savings",
    type: "Savings",
    accountNumberLast4: "9016",
    balance: 82500,
    currency: "USD",
    connectionStatus: "Connected",
    lastSyncedAt: "2026-10-14T14:25:00.000Z",
  },
  {
    id: "acc_1003",
    institution: "American Express",
    name: "Business Credit",
    type: "Credit",
    accountNumberLast4: "1138",
    balance: -1240.5,
    currency: "USD",
    connectionStatus: "Needs attention",
    lastSyncedAt: null,
  },
];
