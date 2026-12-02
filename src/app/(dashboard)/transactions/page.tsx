import TransactionsOverview from "@/features/transactions/components/transactions-overview";
import { getTransactions } from "@/features/transactions/data/get-transactions";

type TransactionsPageProps = {
  searchParams: Promise<{ page?: string; pageSize?: string }>;
};

export default async function TransactionsPage({
  searchParams,
}: TransactionsPageProps) {
  const params = await searchParams;
  const page = Number(params.page ?? "1");
  const pageSize = Number(params.pageSize ?? "5");
  const transactions = await getTransactions({ page, pageSize });

  return <TransactionsOverview transactions={transactions} />;
}
