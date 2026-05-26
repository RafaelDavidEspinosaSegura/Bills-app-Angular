export interface ExpenseModel {
  id: number;
  description: string;
  amount: number;
  date: string;  
  category?: string; 
}
