import { Component, EventEmitter, Input } from '@angular/core';
import { Expense } from '../expense.model';
import { categoryList } from '../categories';
import { DecimalPipe } from '@angular/common';
import { ExpenseChart } from '../expense-chart/expense-chart';
import { BaseChartDirective } from 'ng2-charts';
import { FormsModule } from "@angular/forms";


@Component({
  selector: 'app-expense-list',
  imports: [DecimalPipe, FormsModule],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.css',
})
export class ExpenseList {
  @Input() expenseItems: Expense[] = [];

  getCategoryLabel(value: string): string {
    return categoryList.find(category => category.value === value)?.label ?? value;
  }

  deleteExpense(index: number){
    this.expenseItems.splice(index,1);
  }
}

