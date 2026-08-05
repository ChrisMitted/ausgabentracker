import { Expense } from "./expense.model";

export function getAmountSum(expenses: Expense[]): number {
    let sum = 0;
    for (let i = 0; i < expenses.length; i++) {
      sum += expenses[i].amount;
    }
    return sum;
  }

  export function getAmountMax(expenses: Expense[]):number{
    let maxAmount =0;
    for (let i = 0; i < expenses.length; i++) {
        if(expenses[i].amount > maxAmount){
            maxAmount = expenses[i].amount;
        }
    }
    return maxAmount;
  }