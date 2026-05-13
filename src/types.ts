export type TransactionType = 'expense' | 'income';

export interface Transaction {
  id: string;
  date: Date;
  account: string;
  category: string;
  note: string;
  amount: number;
  type: TransactionType;
}

export interface FormState {
  date: string;
  account: string;
  category: string;
  note: string;
  amount: string;
}

export type ActiveField = 'date' | 'account' | 'category' | 'note' | 'amount' | null;
export type FilterTab = 'date' | 'category' | 'account';
