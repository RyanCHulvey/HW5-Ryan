import { MoneyEntry } from './MoneyEntry.js';

export class Salary extends MoneyEntry {
  constructor({ id, amount, date }) {
    super({ id, amount, date });
  }
}
