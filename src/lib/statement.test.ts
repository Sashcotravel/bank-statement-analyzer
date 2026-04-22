import { expect, test, describe } from "vitest";
import { calculateStatementStats } from "./statement";
import { Transaction } from "./types";

describe("calculateStatementStats", () => {
  test("повинна коректно розраховувати доходи, витрати та топ-5", () => {
    const mockData: Transaction[] = [
      {
        date: "2025-01-01",
        counterparty: "ФОП А",
        description: "Оплата",
        amount: 1000,
      },
      {
        date: "2025-01-02",
        counterparty: "Сільпо",
        description: "Кава",
        amount: -200,
      },
      {
        date: "2025-01-03",
        counterparty: "Сільпо",
        description: "Печиво",
        amount: -150,
      },
      {
        date: "2025-01-04",
        counterparty: "Розетка",
        description: "Мишка",
        amount: -800,
      },
      {
        date: "2025-01-05",
        counterparty: "АТБ",
        description: "Вода",
        amount: -50,
      },
      {
        date: "2025-01-06",
        counterparty: "ФОП Б",
        description: "Послуги",
        amount: -300,
      },
      {
        date: "2025-01-07",
        counterparty: "АЗС",
        description: "Бензин",
        amount: -100,
      },
      {
        date: "2025-01-08",
        counterparty: "Канцтовари",
        description: "Папір",
        amount: -20,
      },
    ];

    const stats = calculateStatementStats(mockData);

    expect(stats.income).toBe(1000);
    expect(stats.expenses).toBe(1620);
    expect(stats.net).toBe(-620);
    expect(stats.count).toBe(8);

    expect(stats.topCounterparties).toHaveLength(5);
    expect(stats.topCounterparties[0].name).toBe("Розетка");
    expect(stats.topCounterparties[1].name).toBe("Сільпо");
    expect(stats.topCounterparties[1].amount).toBe(350);
  });
});
