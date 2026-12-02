import { Transaction } from "../types/transactionTypes";
import { mockTransactions } from "./transactions";

export async function GetTransactions(): Promise<Transaction[]> {
  setTimeout(() => {}, 3000);
  return mockTransactions;
}
