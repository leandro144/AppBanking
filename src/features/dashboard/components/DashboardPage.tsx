import { BalanceCard } from "./BalanceCard";
import { StatsCards } from "./StatsCards";
import { TransactionList } from "./TransactionList";

export function DashboardPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Page title */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Visão geral da sua conta
        </p>
      </div>

      {/* Balance card */}
      <BalanceCard />

      {/* Stats */}
      <StatsCards />

      {/* Transactions */}
      <TransactionList />
    </div>
  );
}
