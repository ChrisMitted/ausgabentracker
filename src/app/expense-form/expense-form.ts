import { Component, EventEmitter, Output } from '@angular/core';
import { Expense } from '../expense.model';
import { FormsModule } from '@angular/forms';
import { categoryList } from '../categories';

@Component({
  selector: 'app-expense-form',
  imports: [FormsModule],
  templateUrl: './expense-form.html',
  styleUrl: './expense-form.css',
})
export class ExpenseForm {
  @Output() expenseAdded = new EventEmitter<Expense>();

  amount?: number;
  category: string = '';
  date: string = '';

  categoryList = categoryList;

  onSubmit(): void {
    if (!this.amount ||this.amount <= 0 || this.category.trim() === '' || this.date.trim() === '') {
      return;
    }
    else {
      const newExpense: Expense = {
        id: Date.now(),
        amount: this.amount,
        category: this.category,
        date: this.date,
      };
      this.expenseAdded.emit(newExpense);
      this.amount = undefined;
      this.category = '';
      this.date = '';
    }
  }
}
