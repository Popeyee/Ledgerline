import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { mockTransactions } from "@/features/transactions/data/transactions";
import { mockAccounts } from "@/features/accounts/data/accounts";

import { formatCurrency } from "@/lib/formatters";

import {
  calculatePendingTransactions,
  calculateTotalBalance,
  calculateTotalExpenses,
  calculateTotalIncome,
} from "../utils/overview-calculations";

type SummaryItem = {
  title: string;
  value: string;
  description: string;
  detail: string;
};

const totalIncome = calculateTotalIncome(mockTransactions);
const totalExpenses = calculateTotalExpenses(mockTransactions);
const totalPending = calculatePendingTransactions(mockTransactions);
const totalBalance = calculateTotalBalance(mockAccounts);

const pendingCount = mockTransactions.filter(
  (transaction) => transaction.status === "Pending",
).length;

const summaryItems: SummaryItem[] = [
  {
    title: "Total balance",
    value: formatCurrency(totalBalance),
    description: "Across all accounts",
    detail: "Includes credit balance",
  },
  {
    title: "Total income",
    value: formatCurrency(totalIncome),
    description: "October 2026",
    detail: "Completed inflows",
  },
  {
    title: "Total expenses",
    value: formatCurrency(totalExpenses),
    description: "October 2026",
    detail: "Completed outflows",
  },
  {
    title: "Pending amount",
    value: formatCurrency(totalPending),
    description: "Awaiting settlement",
    detail: `${pendingCount} pending ${pendingCount === 1 ? "transaction" : "transactions"}`,
  },
];

export function SummaryCards() {
  return (
    <section
      aria-label="Financial summary"
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {summaryItems.map((item) => (
        <Card key={item.title}>
          <CardHeader className="pb-2">
            <CardDescription>{item.title}</CardDescription>
            <CardTitle className="text-2xl font-semibold tracking-tight tabular-nums">
              {item.value}
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-sm text-muted-foreground">{item.description}</p>
            <p className="mt-2 text-xs text-muted-foreground">{item.detail}</p>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
