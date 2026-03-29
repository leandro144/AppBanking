import axios from "axios";
import { mockTransactions, mockUser, mockRecipients } from "./data";
import type { Transaction, User } from "@/shared/types";
import type { Recipient } from "./data";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const apiClient = axios.create({
  baseURL: "/api",
  timeout: 10000,
});

// Mock API functions that simulate network calls
export const mockApi = {
  async getUser(): Promise<User> {
    await delay(300);
    return { ...mockUser };
  },

  async getTransactions(): Promise<Transaction[]> {
    await delay(500);
    return [...mockTransactions].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  },

  async getRecipients(): Promise<Recipient[]> {
    await delay(200);
    return [...mockRecipients];
  },

  async login(email: string, password: string): Promise<User> {
    await delay(800);
    if (email === "user@ondafinance.com" && password === "senha123") {
      return { ...mockUser };
    }
    throw new Error("Credenciais inválidas. Verifique seu email e senha.");
  },

  async sendTransfer(data: {
    recipientName: string;
    recipientCpf: string;
    amount: number;
    description?: string;
  }): Promise<Transaction> {
    await delay(1200);

    const newTransaction: Transaction = {
      id: `tx-${Date.now()}`,
      type: "debit",
      category: "pix",
      description: data.description || `Pix enviado - ${data.recipientName}`,
      amount: data.amount,
      date: new Date().toISOString(),
      recipientName: data.recipientName,
      recipientCpf: data.recipientCpf,
    };

    return newTransaction;
  },
};

export default mockApi;
