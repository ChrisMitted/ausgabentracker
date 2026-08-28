import { Component, signal } from '@angular/core';
import { ExpenseForm } from './expense-form/expense-form';
import { Expense } from './expense.model';
import { ExpenseList } from "./expense-list/expense-list";
import { ExpenseChart } from "./expense-chart/expense-chart";
import { DecimalPipe } from '@angular/common';
import { getAmountMax, getAmountSum } from './expense-utils';
import { ExpenseAmountChart } from "./expense-amount-chart/expense-amount-chart";



@Component({
  selector: 'app-root',
  imports: [ExpenseForm, ExpenseList, ExpenseChart, DecimalPipe, ExpenseAmountChart],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ausgaben-tracker');

  expenses: Expense[] = [];

  onExpenseAdded(expense: Expense) {
    this.expenses = [...this.expenses, expense];
  }

  getCategories(): string[] {
    return this.expenses.map(item => item.category);
  }

  calculateAmountSum(): number {
    return getAmountSum(this.expenses);
  }

  calculateAmountMax(): number {
    return getAmountMax(this.expenses);
  }
}
