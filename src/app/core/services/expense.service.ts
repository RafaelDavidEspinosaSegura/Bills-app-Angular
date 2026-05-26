import { Injectable } from '@angular/core';
import { ExpenseModel } from '../../features/expenses/models/expenseModels';


@Injectable({
  providedIn: 'root'
})
export class ExpenseService {
  private expensesList: ExpenseModel[] = [];

  constructor() {
    this.loadExpenses(); 
  }
  getExpenses(): ExpenseModel[] {
    return this.expensesList;
  }
  addExpense(expense: ExpenseModel): void {
    this.expensesList.push(expense);
    localStorage.setItem('expenses', JSON.stringify(this.expensesList));
  }
  loadExpenses(): void {
    const data = localStorage.getItem('expenses');
    if (data) {
      this.expensesList = JSON.parse(data);
    }
  }
  deleteExpense(id: number): void {
    this.expensesList = this.expensesList.filter(e => e.id !== id);
    localStorage.setItem('expenses', JSON.stringify(this.expensesList));
  }
  editExpense(updatedExpense: ExpenseModel): void {
    const index = this.expensesList.findIndex(e => e.id === updatedExpense.id);
    if (index !== -1) {}
  }
}
