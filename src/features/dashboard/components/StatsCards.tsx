import { TrendingUp, TrendingDown } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";
import { useMonthlyStats } from "../hooks/useTransactions";
import { formatCurrency } from "@/shared/lib/utils";

export function StatsCards() {
  const { totalIncome, totalExpenses } = useMonthlyStats();

  const savingsRate = totalIncome > 0
    ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100)
    : 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* Income card */}
      <Card padding="md" className="relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-success-500/5 -translate-y-1/2 translate-x-1/4" />
        <div className="relative">
          <div className="flex items-center justify-between mb-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-success-50 dark:bg-success-900/20">
              <TrendingUp className="h-4 w-4 text-success-600 dark:text-success-400" />
            </div>
            <span className="text-xs font-medium text-success-600 dark:text-success-400 bg-success-50 dark:bg-success-900/20 px-2 py-0.5 rounded-full">
              +{savingsRate}% poupado
            </span>
          </div>
          <p className="text-xs text-muted-foreground mb-0.5">Entradas do mês</p>
          <p className="text-xl font-bold text-foreground">
            {formatCurrency(totalIncome)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Março de 2026
          </p>
        </div>
      </Card>

      {/* Expenses card */}
      <Card padding="md" className="relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-danger-500/5 -translate-y-1/2 translate-x-1/4" />
        <div className="relative">
          <div className="flex items-center justify-between mb-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-danger-50 dark:bg-danger-900/20">
              <TrendingDown className="h-4 w-4 text-danger-500 dark:text-danger-400" />
            </div>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
              totalExpenses > totalIncome
                ? "text-danger-600 bg-danger-50 dark:bg-danger-900/20"
                : "text-muted-foreground bg-muted"
            }`}>
              {totalExpenses > totalIncome ? "Acima do limite" : "Dentro do limite"}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mb-0.5">Saídas do mês</p>
          <p className="text-xl font-bold text-foreground">
            {formatCurrency(totalExpenses)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Março de 2026
          </p>
        </div>
      </Card>
    </div>
  );
}
