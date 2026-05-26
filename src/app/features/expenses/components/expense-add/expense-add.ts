import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from '../../../../core/services/expense.service';
import { ExpenseModel } from '../../models/expenseModels';

@Component({
  selector: 'app-expense-add',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './expense-add.html',
  styleUrls: ['./expense-add.css']
})
export class ExpenseAdd {
  description: string = '';
  amount: number = 0;
  date: string = '';

  constructor(private expenseService: ExpenseService) {}

  addExpense() {
    const newExpense: ExpenseModel = {
      id: 0,
      description: this.description,
      amount: this.amount,
      date: this.date
    };
    this.expenseService.addExpense(newExpense);

    this.description = '';
    this.amount = 0;
    this.date = '';
  }
}
