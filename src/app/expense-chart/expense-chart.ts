import { Component, Input, OnChanges, SimpleChange, SimpleChanges } from '@angular/core';
import { Expense } from '../expense.model';
import { ChartConfiguration, ChartType } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { categoryList } from '../categories';

@Component({
  selector: 'app-expense-chart',
  imports: [BaseChartDirective],
  templateUrl: './expense-chart.html',
  styleUrl: './expense-chart.css',
})
export class ExpenseChart implements OnChanges {

  @Input() categoryItems: string[] = [];

  getCategoryNames(): String[] {
    return [... new Set(this.categoryItems)];
  }

  getCategoryParts(): number[] {
    const sumCount = this.categoryItems.length;

    if (sumCount === 0) return [];

    const uniqueCategories = this.getCategoryNames();

    return uniqueCategories.map(name => {
      const count = this.categoryItems.filter(item => item === name).length;
      return count / sumCount;
    });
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
    const newLabels = this.getCategoryNames();
    const newData = this.getCategoryParts();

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
    if (changes['categoryItems']) {
      const change = changes['categoryItems']

      if (change.previousValue?.length !== change.currentValue?.length) {
        this.updateChart();
      }
    }
  }

}
