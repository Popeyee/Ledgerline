import type { FinancialAccount } from "@/features/accounts/data/accounts";
import { Transaction } from "@/features/transactions/types/transactionTypes";

export function calculateTotalBalance(accounts: FinancialAccount[]) {
  return accounts.reduce((total, account) => total + account.balance, 0);
}

export function calculateTotalIncome(transactions: Transaction[]) {
  return transactions.reduce((total, transaction) => {
    if (transaction.status !== "Completed" || transaction.amount <= 0) {
      return total;
    }

    return total + transaction.amount;
  }, 0);
}

export function calculateTotalExpenses(transactions: Transaction[]) {
  return transactions.reduce((total, transaction) => {
    if (transaction.status !== "Completed" || transaction.amount >= 0) {
      return total;
    }

    return total + Math.abs(transaction.amount);
  }, 0);
}

export function calculatePendingTransactions(transactions: Transaction[]) {
  return transactions.reduce((total, transaction) => {
    if (transaction.status !== "Pending") {
      return total;
    }

    return total + Math.abs(transaction.amount);
  }, 0);
}
