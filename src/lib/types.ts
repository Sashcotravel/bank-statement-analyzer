import { z } from "zod";

export type FilterType = "All" | "Income" | "Expense" | null;

export const TransactionSchema = z.object({
  date: z.string().min(1, "Date required"),
  counterparty: z.string().min(1, "Counterparty is required"),
  description: z.string(),
  amount: z.preprocess((val) => Number(val), z.number()),
});

export type Transaction = z.infer<typeof TransactionSchema>;

export interface StatementStats {
  income: number;
  expenses: number;
  net: number;
  count: number;
  topCounterparties: { name: string; amount: number }[];
}
