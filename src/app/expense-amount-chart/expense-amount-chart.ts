import { Component, OnChanges, Input, SimpleChanges } from '@angular/core';
import { ExpenseList } from '../expense-list/expense-list';
import { Expense } from '../expense.model';
import { ChartConfiguration, ChartType } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-expense-amount-chart',
  imports: [BaseChartDirective],
  templateUrl: './expense-amount-chart.html',
  styleUrl: './expense-amount-chart.css',
})
export class ExpenseAmountChart implements OnChanges {

  @Input() expenses: Expense[] = [];

  totals: Record<string, number> = {};

  getTotalsPerCategory(): Record<string, number> {
  
    this.expenses.forEach(expense => {
      if(this.totals[expense.category])
      {
        this.totals[expense.category] += expense.amount;
      }else
      {
        this.totals[expense.category] = expense.amount;
      }
    });
    return this.totals;
  }

public pieChartType: ChartType = 'pie';
  public pieChartData: ChartConfiguration<'pie'>['data'] =
    {
      labels: [''],
      datasets: [
        {
          data: []
        }
      ]
    };
    
updateChart(): void {
    const newLabels = Object.keys(this.totals);
    const newData = Object.values(this.totals);

    this.pieChartData = {
      labels: newLabels,
      datasets: [
        {
          data: newData
        }
      ]
    }
  }

   ngOnChanges(changes: SimpleChanges): void {
    if (changes['expenses']) {
      const change = changes['expenses']

      if (change.previousValue?.length !== change.currentValue?.length) {
        this.updateChart();
      }
    }
  }
}
