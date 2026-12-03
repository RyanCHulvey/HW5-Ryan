import { describe, it, expect } from "vitest";
import { SummaryService } from "../../src/services/SummaryService.js";
import { Expense } from "../../src/models/Expense.js";
import { Salary } from "../../src/models/Salary.js";



describe("SummaryService", () => {

     const expenses = {
       findAll() {
         return [
           new Expense({ description: 'Rent', amount: 1200, category: 'basic', date: '2026-11-01' }),
           new Expense({ description: 'Movie', amount: 15, category: 'extra', date: '2026-11-05' }),
         ];
       },
     };
  
     const salaries = {
       findAll() {
         return [new Salary({ amount: 3000, date: '2026-11-01' })];
       },
     };
  

  describe("getSummary()", () => {
    it("returns all zeros when there are no expenses or salaries", () => {
      const empty = {findAll() {return [];} };
      const summary = new SummaryService(empty, empty).getSummary();

      expect(summary.basic).toBe(0);
      expect(summary.extra).toBe(0);
      expect(summary.salary).toBe(0);
    });
    it("adds up all salaries", () => {
      const summary = new SummaryService(expenses, salaries).getSummary();

      expect(summary.salary).toBe(3000);
    });
    it("adds up basic and extra expenses separately", () => {
      const summary = new SummaryService(expenses, salaries).getSummary();

      expect(summary.basic).toBe(1200);
      expect(summary.extra).toBe(15);
    });
    it("calculates the total of all expenses", () => {
      const summary = new SummaryService(expenses, salaries).getSummary();
      expect(summary.total).toBe(1215);
    });
    it("calculates savings as total salary minus total expenses", () => {
      const summary = new SummaryService(expenses, salaries).getSummary();

      expect(summary.savings).toBe(1785);
    });
    it("returns negative savings when expenses are higher than salary", () => {
      const highExpenses = {
        findAll() {
          return [
            new Expense({ description: 'Rent', amount: 3500, category: 'basic', date: '2026-11-01' }),
            new Expense({ description: 'Movie', amount: 15, category: 'extra', date: '2026-11-05' }),
            new Expense({ description: 'Dinner', amount: 50, category: 'extra', date: '2026-11-06' }),
          ];
        },
      };
      const summary = new SummaryService(highExpenses, salaries).getSummary();

      expect(summary.savings).toBe(-565);
    });
    it("rounds totals to 2 decimal places", () => {
      const summary = new SummaryService(expenses, salaries).getSummary();

      expect(summary.basic).toBe(1200.00);
      expect(summary.extra).toBe(15.00);
      expect(summary.salary).toBe(3000.00);
      expect(summary.total).toBe(1215.00);
      expect(summary.savings).toBe(1785.00);
    });
  });
});
