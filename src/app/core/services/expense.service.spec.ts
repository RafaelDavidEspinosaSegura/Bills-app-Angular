import { TestBed } from '@angular/core/testing';
import { ExpenseService } from './expense.service';
import { ExpenseModel } from '../../features/expenses/models/expenseModels';


describe('ExpenseService', () => {
  let service: ExpenseService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = new ExpenseService();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add an expense', () => {
    const expense: ExpenseModel = {
      id: 1,
      description: 'Comprar empanada',
      amount: 5000,
      date: new Date().toISOString()
    };

    service.addExpense(expense);

    const expenses = service.getExpenses(); 
    expect(expenses.length).toBe(1);
    expect(expenses[0]).toEqual(expense);
  });

  it('should persist expenses in localStorage', () => {
    const expense: ExpenseModel = {
      id: 2,
      description: 'Compra pan',
      amount: 3000,
      date: new Date().toISOString()
    };

    service.addExpense(expense);

    const stored = JSON.parse(localStorage.getItem('expenses') || '[]');
    expect(stored.length).toBe(1);
    expect(stored[0]).toEqual(expense);
  });
});
