import React from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/shared/components/ui/Card";
import { Skeleton } from "@/shared/components/ui/Skeleton";
import { TransactionItem } from "./TransactionItem";
import { useTransactions } from "../hooks/useTransactions";
import type { Transaction, TransactionType } from "@/shared/types";

type FilterTab = "all" | TransactionType;

const filterTabs: { value: FilterTab; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "credit", label: "Entradas" },
  { value: "debit", label: "Saídas" },
];

export function TransactionList() {
  const { data: transactions, isLoading } = useTransactions();
  const [search, setSearch] = React.useState("");
  const [filter, setFilter] = React.useState<FilterTab>("all");

  const filtered = React.useMemo(() => {
    let list = transactions || [];

    if (filter !== "all") {
      list = list.filter((tx: Transaction) => tx.type === filter);
    }

    if (search.trim()) {
      const term = search.toLowerCase();
      list = list.filter(
        (tx: Transaction) =>
          tx.description.toLowerCase().includes(term) ||
          tx.recipientName?.toLowerCase().includes(term)
      );
    }

    return list;
  }, [transactions, filter, search]);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Transações</CardTitle>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </div>

        {/* Search */}
        <div className="relative mt-2">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar transação..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              flex h-10 w-full rounded-xl border border-input bg-muted
              px-4 pl-9 py-2 text-sm
              placeholder:text-muted-foreground
              focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500
              transition-all duration-200
            "
          />
        </div>

        {/* Filter tabs */}
        <div className="flex gap-1 mt-2 bg-muted p-1 rounded-xl">
          {filterTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`
                flex-1 py-1.5 text-xs font-medium rounded-lg transition-all duration-200
                ${filter === tab.value
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </CardHeader>

      <div className="space-y-1 -mx-1">
        {isLoading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4 py-3 px-4">
              <Skeleton className="h-10 w-10 rounded-xl" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
              <Skeleton className="h-4 w-20" />
            </div>
          ))
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-3">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium text-foreground">
              Nenhuma transação encontrada
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {search
                ? "Tente buscar por outro termo"
                : "Você ainda não tem transações nesta categoria"}
            </p>
          </div>
        ) : (
          filtered.map((tx: Transaction) => (
            <TransactionItem key={tx.id} transaction={tx} />
          ))
        )}
      </div>

      {filtered.length > 0 && (
        <p className="text-xs text-muted-foreground text-center mt-4">
          Mostrando {filtered.length} transaç{filtered.length === 1 ? "ão" : "ões"}
        </p>
      )}
    </Card>
  );
}
