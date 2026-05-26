import { Routes } from '@angular/router';
import { Layout } from './layout/layout/layout';
import { ExpenseList } from './features/expenses/components/expense-list/expense-list';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
       { 
        path: 'login', 
        loadComponent: () => import('./features/auth/login/login').then(m => m.LoginComponent) 
      },
      { 
        path: 'register', 
        loadComponent: () => import('./features/auth/register/register').then(m => m.RegisterComponent) 
      },
      { path: 'expenses', component: ExpenseList, canActivate: [authGuard] },
      { path: 'reports', loadComponent: () => import('./features/reports/reports').then(m => m.Reports) },
      { path: 'marketing', redirectTo: 'newsletter' },
      { path: 'legal/:id', redirectTo: 'users/:id' },
      { path: '**', redirectTo: 'login' }
    ]
  }
];
