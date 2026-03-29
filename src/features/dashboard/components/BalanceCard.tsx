import React from "react";
import { Eye, EyeOff, ArrowUpRight, ArrowDownLeft, Plus, QrCode } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { useAccountStore } from "@/features/account/store/accountStore";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { formatCurrency } from "@/shared/lib/utils";

export function BalanceCard() {
  const [visible, setVisible] = React.useState(true);
  const { balance } = useAccountStore();
  const { user } = useAuth();
  const navigate = useNavigate();

  const firstName = user?.name.split(" ")[0] || "Usuário";

  const quickActions = [
    {
      icon: ArrowUpRight,
      label: "Transferir",
      onClick: () => navigate("/transfer"),
      color: "text-primary-500",
      bg: "bg-primary-50 dark:bg-primary-900/20 hover:bg-primary-100 dark:hover:bg-primary-900/30",
    },
    {
      icon: ArrowDownLeft,
      label: "Depositar",
      onClick: () => {},
      color: "text-success-600",
      bg: "bg-success-50 dark:bg-success-900/20 hover:bg-success-100 dark:hover:bg-success-900/30",
    },
    {
      icon: QrCode,
      label: "Pix",
      onClick: () => navigate("/transfer"),
      color: "text-blue-600",
      bg: "bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30",
    },
    {
      icon: Plus,
      label: "Mais",
      onClick: () => {},
      color: "text-muted-foreground",
      bg: "bg-muted hover:bg-muted/80",
    },
  ];

  return (
    <div
      className="relative rounded-2xl overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #4c1d95 0%, #6C47FF 50%, #9C74FF 100%)",
      }}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/5 translate-y-1/3 -translate-x-1/4" />

      <div className="relative p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <p className="text-white/60 text-sm mb-0.5">Olá, {firstName}</p>
            <p className="text-white/90 text-sm">
              Ag. {user?.agency} · Conta {user?.account}
            </p>
          </div>
          <button
            onClick={() => setVisible(!visible)}
            className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-lg text-white/80 hover:text-white text-xs font-medium transition-all"
          >
            {visible ? (
              <><Eye className="h-3.5 w-3.5" /> Ocultar</>
            ) : (
              <><EyeOff className="h-3.5 w-3.5" /> Exibir</>
            )}
          </button>
        </div>

        {/* Balance */}
        <div className="mb-6">
          <p className="text-white/60 text-sm mb-1">Saldo disponível</p>
          <div className="flex items-baseline gap-2">
            {visible ? (
              <span className="text-4xl font-bold text-white tracking-tight">
                {formatCurrency(balance)}
              </span>
            ) : (
              <span className="text-4xl font-bold text-white tracking-tight">
                R$ ••••••
              </span>
            )}
          </div>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-4 gap-2">
          {quickActions.map((action) => (
            <button
              key={action.label}
              onClick={action.onClick}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all ${action.bg} ${action.color}`}
            >
              <action.icon className="h-5 w-5" />
              <span className="text-xs font-medium">{action.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
