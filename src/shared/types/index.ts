export interface User {
  id: string;
  name: string;
  email: string;
  cpf: string;
  agency: string;
  account: string;
  avatarUrl?: string;
}

export type TransactionType = "credit" | "debit";

export type TransactionCategory =
  | "transfer"
  | "payment"
  | "deposit"
  | "withdrawal"
  | "pix"
  | "salary"
  | "purchase"
  | "investment"
  | "refund";

export interface Transaction {
  id: string;
  type: TransactionType;
  category: TransactionCategory;
  description: string;
  amount: number;
  date: string;
  recipientName?: string;
  recipientCpf?: string;
  balance?: number;
}

export interface TransferFormData {
  recipientName: string;
  cpf: string;
  amount: string;
  description?: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}
