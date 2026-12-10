import TransactionsOverview from "@/features/transactions/components/transactions-overview";
import { getTransactions } from "@/features/transactions/data/get-transactions";
import { transactionQuerySchema } from "@/features/transactions/schemas/transaction-query-schema";

type TransactionsPageProps = {
  searchParams: Promise<{
    page?: string;
    pageSize?: string;
    search?: string;
    status?: string;
    sortBy?: string;
    direction?: string;
  }>;
};

export default async function TransactionsPage({
  searchParams,
}: TransactionsPageProps) {
  const params = await searchParams;
  const result = transactionQuerySchema.safeParse(params);

  if (!result.success) {
    throw result.error;
  }
  const query = result.data;
  const transactions = await getTransactions({
    page: query.page,
    pageSize: query.pageSize,
    urlSearch: query.search,
    statusFilter: query.status,
    sortBy: query.sortBy,
    direction: query.direction,
  });

  return <TransactionsOverview transactions={transactions} />;
}
