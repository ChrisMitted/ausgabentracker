import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpenseAmountChart } from './expense-amount-chart';

describe('ExpenseAmountChart', () => {
  let component: ExpenseAmountChart;
  let fixture: ComponentFixture<ExpenseAmountChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseAmountChart],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpenseAmountChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
