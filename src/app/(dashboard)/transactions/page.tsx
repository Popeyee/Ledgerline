import TransactionsOverview from "@/features/transactions/components/transactions-overview";
import { GetTransactions } from "@/features/transactions/data/get-transactions";

export default async function TransactionsPage() {
  const transactions = await GetTransactions();

  return <TransactionsOverview transactions={transactions} />;
}
