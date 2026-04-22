import { Transaction, StatementStats } from "./types";

export const calculateStatementStats = (
  transactions: Transaction[],
): StatementStats => {
  let income = 0;
  let expenses = 0;
  const counterpartyExpenses: Record<string, number> = {};

  for (const t of transactions) {
    if (t.amount > 0) {
      income += t.amount;
    } else {
      const absExpense = Math.abs(t.amount);
      expenses += absExpense;
      counterpartyExpenses[t.counterparty] =
        (counterpartyExpenses[t.counterparty] || 0) + absExpense;
    }
  }

  const topCounterparties = Object.entries(counterpartyExpenses)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([name, amount]) => ({ name, amount }));

  return {
    income,
    expenses,
    net: income - expenses,
    count: transactions.length,
    topCounterparties,
  };
};
