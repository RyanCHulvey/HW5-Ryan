/**
 * Calculates totals across all expenses and salaries.
 */
export class SummaryService {
  /**
   * @param {import('../repositories/Ledger.js').Ledger} expenses - Ledger of expenses.
   * @param {import('../repositories/Ledger.js').Ledger} salaries - Ledger of salaries.
   */
  constructor(expenses, salaries) {
    this.expenses = expenses;
    this.salaries = salaries;
  }

  /**
   * Returns the summary totals, each rounded to 2 decimal places.
   *
   * @returns {{ salary: number, basic: number, extra: number, total: number, savings: number }}
   */
  getSummary() {
    // TODO: Add up the amounts of all salaries.
    const allSalaries = this.salaries.findAll();
    let sum = 0;
    for (const salary of allSalaries) {
      sum += salary.amount;
    }


    const allBasicExpenses = this.expenses.findAll().filter(expense => expense.category === 'basic');
    let basicSum = 0;
    for (const basic of allBasicExpenses) {
      basicSum += basic.amount;
    }

    const allExtraExpenses = this.expenses.findAll().filter((expense) => expense.category === "extra");
    let extraSum = 0;
    for (const extra of allExtraExpenses) {
      extraSum += extra.amount;
    }
  
    // TODO: Round every total to 2 decimal places.
    return {
      salary: Math.round(sum * 100) / 100,
      basic: Math.round(basicSum * 100) / 100,
      extra: Math.round(extraSum * 100) / 100,
      total: Math.round((basicSum + extraSum) * 100) / 100,
      savings: Math.round((sum - (basicSum + extraSum)) * 100) / 100,
    };
  }
}