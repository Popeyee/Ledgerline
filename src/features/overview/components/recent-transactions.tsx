import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TransactionStatusBadge } from "@/features/transactions/components/transaction-status-badge";
import { mockTransactions } from "@/features/transactions/data/transactions";
import { formatCurrency, formatDate } from "@/lib/formatters";

const sortedTransactions = [...mockTransactions]
  .sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  })
  .slice(0, 5);

export function RecentTransactions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent transactions</CardTitle>
        <CardDescription>
          The latest activity across your accounts.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Merchant</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {sortedTransactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell>
                    <div className="font-medium">
                      {transaction.merchant ?? "Unknown merchant"}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {transaction.description}
                    </div>
                  </TableCell>

                  <TableCell className="whitespace-nowrap">
                    {formatDate(transaction.date)}
                  </TableCell>

                  <TableCell>
                    <TransactionStatusBadge status={transaction.status} />
                  </TableCell>

                  <TableCell
                    className={`whitespace-nowrap text-right font-medium tabular-nums ${
                      transaction.amount > 0
                        ? "text-emerald-700"
                        : transaction.amount < 0
                          ? "text-foreground"
                          : "text-muted-foreground"
                    }`}
                  >
                    {transaction.amount > 0
                      ? `+${formatCurrency(transaction.amount)}`
                      : formatCurrency(transaction.amount)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
