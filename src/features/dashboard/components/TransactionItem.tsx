import React from "react";
import {
  ArrowUpRight,
  ArrowDownLeft,
  ShoppingCart,
  Banknote,
  Wifi,
  Zap,
  TrendingUp,
  RefreshCw,
  QrCode,
  DollarSign,
} from "lucide-react";
import { Badge } from "@/shared/components/ui/Badge";
import type { Transaction, TransactionCategory } from "@/shared/types";
import { formatCurrency, formatDate } from "@/shared/lib/utils";

const categoryConfig: Record<
  TransactionCategory,
  { icon: React.ElementType; label: string }
> = {
  transfer: { icon: ArrowUpRight, label: "Transferência" },
  payment: { icon: Wifi, label: "Pagamento" },
  deposit: { icon: Banknote, label: "Depósito" },
  withdrawal: { icon: ArrowDownLeft, label: "Saque" },
  pix: { icon: QrCode, label: "Pix" },
  salary: { icon: DollarSign, label: "Salário" },
  purchase: { icon: ShoppingCart, label: "Compra" },
  investment: { icon: TrendingUp, label: "Investimento" },
  refund: { icon: RefreshCw, label: "Estorno" },
};

interface TransactionItemProps {
  transaction: Transaction;
}

export function TransactionItem({ transaction }: TransactionItemProps) {
  const config = categoryConfig[transaction.category];
  const Icon = config.icon;
  const isCredit = transaction.type === "credit";

  return (
    <div className="flex items-center gap-4 py-3 px-4 rounded-xl hover:bg-muted/50 transition-colors group">
      {/* Icon */}
      <div
        className={`
          flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl
          ${isCredit
            ? "bg-success-50 dark:bg-success-900/20 text-success-600 dark:text-success-400"
            : "bg-muted text-muted-foreground"
          }
        `}
      >
        <Icon className="h-4 w-4" />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          {transaction.description}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <p className="text-xs text-muted-foreground">
            {formatDate(transaction.date)}
          </p>
          <Badge
            variant={transaction.category}
            className="text-[10px] py-0 px-1.5"
          >
            {config.label}
          </Badge>
        </div>
      </div>

      {/* Amount */}
      <div className="text-right flex-shrink-0">
        <p
          className={`text-sm font-semibold ${
            isCredit ? "text-success-600 dark:text-success-400" : "text-foreground"
          }`}
        >
          {isCredit ? "+" : "-"}
          {formatCurrency(transaction.amount)}
        </p>
      </div>
    </div>
  );
}
