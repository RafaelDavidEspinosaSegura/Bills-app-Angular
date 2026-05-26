import { Component, signal, Inject, PLATFORM_ID, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { isPlatformBrowser } from '@angular/common';

interface ExpenseModel {
  id: number;
  description: string;
  amount: number;
  date: Date;
}

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './expense-list.html',
  styleUrls: ['./expense-list.css']
})
export class ExpenseList implements OnInit {
  showAddForm = signal(false);
  description = signal('');
  amount = signal(0);
  date = signal(new Date());
  expenses = signal<ExpenseModel[]>([]);
  editingExpense = signal<ExpenseModel | null>(null);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('expenses');
      if (saved) {
        this.expenses.set(JSON.parse(saved));
      }
    }
  }

  toggleAddForm() {
    this.showAddForm.update(v => !v);
  }

  addExpense() {
    const newExpense: ExpenseModel = {
      id: Date.now(),
      description: this.description(),
      amount: this.amount(),
      date: this.date()
    };

    this.expenses.update(list => {
      const updated = [...list, newExpense];
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem('expenses', JSON.stringify(updated));
      }
       console.log('Lista actualizada:', updated)
      return updated;
    });

    this.toggleAddForm();
  }

  updateDate(value: string) {
    this.date.set(new Date(value));
  }

  updateEditDate(value: string) {
    if (this.editingExpense()) {
      this.editingExpense()!.date = new Date(value);
    }
  }

  startEdit(expense: ExpenseModel) {
    this.editingExpense.set({ ...expense });
  }

  deleteExpense(id: number) {
    this.expenses.update(list => {
      const updated = list.filter(e => e.id !== id);
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem('expenses', JSON.stringify(updated));
      }
      return updated;
    });
  }

  saveEdit() {
    if (this.editingExpense()) {
      this.expenses.update(list => {
        const updated = list.map(e =>
          e.id === this.editingExpense()!.id ? this.editingExpense()! : e
        );
        if (isPlatformBrowser(this.platformId)) {
          localStorage.setItem('expenses', JSON.stringify(updated));
        }
        return updated;
      });
      this.editingExpense.set(null);
    }
  }

  cancelEdit() {
    this.editingExpense.set(null);
  }
}