import { TransactionList } from "@/features/dashboard/components/TransactionList";

export function ExtractPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Extrato</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Histórico completo de transações
        </p>
      </div>
      <TransactionList />
    </div>
  );
}
