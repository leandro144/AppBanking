import { useQuery } from "@tanstack/react-query";
import { useAccountStore } from "@/features/account/store/accountStore";
import { mockApi } from "@/mocks/api";

export function useTransactions() {
  const { transactions } = useAccountStore();

  const query = useQuery({
    queryKey: ["transactions"],
    queryFn: () => mockApi.getTransactions(),
    staleTime: 5 * 60 * 1000,
    initialData: transactions,
  });

  // Always prefer the store data (which has live updates)
  return {
    ...query,
    data: transactions,
  };
}

export function useMonthlyStats() {
  const { transactions } = useAccountStore();

  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const monthlyTransactions = transactions.filter((tx) => {
    const date = new Date(tx.date);
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
  });

  const totalIncome = monthlyTransactions
    .filter((tx) => tx.type === "credit")
    .reduce((acc, tx) => acc + tx.amount, 0);

  const totalExpenses = monthlyTransactions
    .filter((tx) => tx.type === "debit")
    .reduce((acc, tx) => acc + tx.amount, 0);

  return {
    totalIncome,
    totalExpenses,
    transactionCount: monthlyTransactions.length,
  };
}
