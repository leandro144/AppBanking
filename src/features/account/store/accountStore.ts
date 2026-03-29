import { create } from "zustand";
import { persist } from "zustand/middleware";
import { mockTransactions, INITIAL_BALANCE } from "@/mocks/data";
import type { Transaction } from "@/shared/types";

interface AccountState {
  balance: number;
  transactions: Transaction[];
  addTransaction: (tx: Transaction) => void;
  deductBalance: (amount: number) => void;
  resetAccount: () => void;
}

export const useAccountStore = create<AccountState>()(
  persist(
    (set) => ({
      balance: INITIAL_BALANCE,
      transactions: [...mockTransactions].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      ),

      addTransaction: (tx: Transaction) => {
        set((state) => ({
          transactions: [tx, ...state.transactions],
        }));
      },

      deductBalance: (amount: number) => {
        set((state) => ({
          balance: Math.max(0, state.balance - amount),
        }));
      },

      resetAccount: () => {
        set({
          balance: INITIAL_BALANCE,
          transactions: [...mockTransactions].sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
          ),
        });
      },
    }),
    {
      name: "onda-account-storage",
    }
  )
);
