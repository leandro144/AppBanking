import { useMutation } from "@tanstack/react-query";
import { useAccountStore } from "@/features/account/store/accountStore";
import { mockApi } from "@/mocks/api";
import type { TransferFormData } from "@/shared/types";
import { parseCurrencyToNumber } from "@/shared/lib/utils";

export function useTransfer() {
  const { addTransaction, deductBalance, balance } = useAccountStore();

  const mutation = useMutation({
    mutationFn: async (data: TransferFormData) => {
      const amount = parseCurrencyToNumber(data.amount);
      const transaction = await mockApi.sendTransfer({
        recipientName: data.recipientName,
        recipientCpf: data.cpf.replace(/\D/g, ""),
        amount,
        description: data.description,
      });
      return { transaction, amount };
    },
    onSuccess: ({ transaction, amount }) => {
      deductBalance(amount);
      addTransaction(transaction);
    },
  });

  return {
    transfer: mutation.mutateAsync,
    isPending: mutation.isPending,
    isSuccess: mutation.isSuccess,
    isError: mutation.isError,
    error: mutation.error,
    balance,
    reset: mutation.reset,
  };
}
