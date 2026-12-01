import { describe, it, expect, beforeEach } from 'vitest';
import { Salary } from '../../src/models/Salary.js';

describe('Salary', () => {
let salary;

  beforeEach(() => {
    salary = new Salary({
      amount: 2500.125,
      date: '2026-11-10',
    });
  });

  it('stores the amount and pay date', () => {
    expect(salary.amount).toBe(2500.13);
    expect(salary.date).toBe('2026-11-10');
  });

  it('rounds the amount to 2 decimal places', () => {
    const result = new Salary({
      amount: 123.456,
      date: '2026-11-10',
    });

    expect(result.amount).toBe(123.46);
  });

  describe('validate()', () => {
    it('returns no errors for a valid salary', () => {
      expect(salary.validate()).toEqual([]);
    });

    it('rejects an amount of zero', () => {
      salary.amount = 0;

      expect(salary.validate()).toEqual([
        'amount must be a number greater than 0',
      ]);
    });

    it('rejects a negative amount', () => {
      salary.amount = -100;

      expect(salary.validate()).toEqual([
        'amount must be a number greater than 0',
      ]);
    });

    it('rejects a pay date in the wrong format', () => {
      salary.date = 'November 10, 2026';

      expect(salary.validate()).toEqual([
        'date must be a valid date in the format YYYY-MM-DD',
      ]);
    });

    it('rejects a pay date that does not exist', () => {
      salary.date = '2026-02-30';

      expect(salary.validate()).toEqual([
        'date must be a valid date in the format YYYY-MM-DD',
      ]);
    });
  });
});
