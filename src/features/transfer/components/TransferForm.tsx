import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { User, FileText, DollarSign, CheckCircle2 } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";
import { Card } from "@/shared/components/ui/Card";
import { useTransfer } from "../hooks/useTransfer";
import { useToast } from "@/shared/components/ui/Toast";
import { formatCPF, formatCurrency, parseCurrencyToNumber } from "@/shared/lib/utils";

const transferSchema = z.object({
  recipientName: z
    .string()
    .min(3, "Nome deve ter pelo menos 3 caracteres")
    .max(100, "Nome muito longo"),
  cpf: z
    .string()
    .min(1, "CPF é obrigatório")
    .refine((val) => {
      const cleaned = val.replace(/\D/g, "");
      return cleaned.length === 11;
    }, "CPF deve ter 11 dígitos"),
  amount: z
    .string()
    .min(1, "Valor é obrigatório")
    .refine((val) => {
      const num = parseCurrencyToNumber(val);
      return num > 0;
    }, "Valor deve ser maior que zero"),
  description: z.string().max(200, "Descrição muito longa").optional(),
});

type TransferFormValues = z.infer<typeof transferSchema>;

interface TransferFormProps {
  onSuccess?: () => void;
}

export function TransferForm({ onSuccess }: TransferFormProps) {
  const { transfer, isPending, balance } = useTransfer();
  const { addToast } = useToast();
  const [isSuccessful, setIsSuccessful] = React.useState(false);
  const [amountDisplay, setAmountDisplay] = React.useState("");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<TransferFormValues>({
    resolver: zodResolver(transferSchema),
    defaultValues: {
      recipientName: "",
      cpf: "",
      amount: "",
      description: "",
    },
  });

  const watchedAmount = watch("amount", "");
  const transferAmount = parseCurrencyToNumber(watchedAmount || "");
  const exceedsBalance = transferAmount > balance;

  const handleCPFChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCPF(e.target.value);
    setValue("cpf", formatted, { shouldValidate: true });
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "");
    if (raw === "") {
      setAmountDisplay("");
      setValue("amount", "", { shouldValidate: false });
      return;
    }
    const number = Number(raw) / 100;
    const formatted = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(number);
    setAmountDisplay(formatted);
    setValue("amount", formatted, { shouldValidate: true });
  };

  const onSubmit = async (data: TransferFormValues) => {
    const amount = parseCurrencyToNumber(data.amount);
    if (amount > balance) {
      addToast({
        title: "Saldo insuficiente",
        description: `Seu saldo disponível é ${formatCurrency(balance)}`,
        variant: "error",
      });
      return;
    }

    try {
      await transfer(data);
      setIsSuccessful(true);
      addToast({
        title: "Transferência realizada!",
        description: `${formatCurrency(amount)} enviado para ${data.recipientName}`,
        variant: "success",
      });
      setTimeout(() => {
        setIsSuccessful(false);
        reset();
        setAmountDisplay("");
        onSuccess?.();
      }, 2000);
    } catch {
      addToast({
        title: "Erro na transferência",
        description: "Ocorreu um erro ao processar sua transferência. Tente novamente.",
        variant: "error",
      });
    }
  };

  if (isSuccessful) {
    return (
      <Card className="flex flex-col items-center justify-center py-12 text-center animate-bounce-light">
        <div className="h-16 w-16 rounded-full bg-success-50 dark:bg-success-900/20 flex items-center justify-center mb-4">
          <CheckCircle2 className="h-8 w-8 text-success-600" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-1">
          Transferência enviada!
        </h3>
        <p className="text-sm text-muted-foreground">
          O valor foi debitado da sua conta
        </p>
      </Card>
    );
  }

  return (
    <Card>
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-foreground">Nova Transferência</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Saldo disponível:{" "}
          <span className="font-semibold text-foreground">
            {formatCurrency(balance)}
          </span>
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Recipient name */}
        <Input
          label="Nome do destinatário"
          placeholder="Ex: João da Silva"
          leftIcon={<User className="h-4 w-4" />}
          error={errors.recipientName?.message}
          {...register("recipientName")}
        />

        {/* CPF */}
        <div className="flex flex-col gap-1.5 w-full">
          <label className="text-sm font-medium text-foreground">CPF do destinatário</label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              <FileText className="h-4 w-4" />
            </div>
            <input
              type="text"
              placeholder="000.000.000-00"
              maxLength={14}
              className={`
                flex h-11 w-full rounded-xl border border-input bg-background px-4 pl-10 py-2 text-sm
                placeholder:text-muted-foreground
                focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500
                disabled:cursor-not-allowed disabled:opacity-50
                transition-all duration-200
                ${errors.cpf ? "border-danger-500 focus:ring-danger-500/30 focus:border-danger-500" : ""}
              `}
              {...register("cpf")}
              onChange={handleCPFChange}
            />
          </div>
          {errors.cpf && (
            <p className="text-xs text-danger-500 flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.cpf.message}
            </p>
          )}
        </div>

        {/* Amount */}
        <div className="flex flex-col gap-1.5 w-full">
          <label className="text-sm font-medium text-foreground">Valor</label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              <DollarSign className="h-4 w-4" />
            </div>
            <input
              type="text"
              placeholder="R$ 0,00"
              value={amountDisplay}
              className={`
                flex h-11 w-full rounded-xl border border-input bg-background px-4 pl-10 py-2 text-sm
                placeholder:text-muted-foreground
                focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500
                disabled:cursor-not-allowed disabled:opacity-50
                transition-all duration-200
                ${errors.amount || exceedsBalance ? "border-danger-500 focus:ring-danger-500/30 focus:border-danger-500" : ""}
              `}
              onChange={handleAmountChange}
            />
          </div>
          {errors.amount && (
            <p className="text-xs text-danger-500 flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.amount.message}
            </p>
          )}
          {exceedsBalance && !errors.amount && (
            <p className="text-xs text-danger-500 flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              Valor excede seu saldo disponível de {formatCurrency(balance)}
            </p>
          )}
        </div>

        {/* Description */}
        <div className="flex flex-col gap-1.5 w-full">
          <label className="text-sm font-medium text-foreground">
            Descrição{" "}
            <span className="text-muted-foreground font-normal">(opcional)</span>
          </label>
          <textarea
            placeholder="Ex: Pagamento de conta, presente, etc."
            rows={3}
            className="
              flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm
              placeholder:text-muted-foreground
              focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500
              disabled:cursor-not-allowed disabled:opacity-50
              transition-all duration-200 resize-none
            "
            {...register("description")}
          />
          {errors.description && (
            <p className="text-xs text-danger-500">{errors.description.message}</p>
          )}
        </div>

        {/* Submit */}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          loading={isPending}
          disabled={exceedsBalance}
        >
          {isPending ? "Processando..." : "Transferir agora"}
        </Button>
      </form>
    </Card>
  );
}
