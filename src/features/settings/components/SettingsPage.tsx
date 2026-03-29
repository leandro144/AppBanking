import { Card, CardHeader, CardTitle, CardDescription } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useAccountStore } from "@/features/account/store/accountStore";
import { Avatar, AvatarFallback } from "@/shared/components/ui/Avatar";
import { LogOut, RefreshCw, User, Bell, Shield, CreditCard } from "lucide-react";

export function SettingsPage() {
  const { user, logout } = useAuth();
  const { resetAccount } = useAccountStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleReset = () => {
    resetAccount();
    navigate("/dashboard");
  };

  const initials = user?.name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase() || "U";

  const settingsSections = [
    {
      icon: User,
      title: "Perfil",
      description: "Editar informações pessoais",
      action: () => {},
    },
    {
      icon: Bell,
      title: "Notificações",
      description: "Gerenciar preferências de notificação",
      action: () => {},
    },
    {
      icon: Shield,
      title: "Segurança",
      description: "Alterar senha e autenticação",
      action: () => {},
    },
    {
      icon: CreditCard,
      title: "Cartões",
      description: "Gerenciar seus cartões",
      action: () => {},
    },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Configurações</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Gerencie sua conta e preferências
        </p>
      </div>

      {/* Profile card */}
      <Card>
        <div className="flex items-center gap-4">
          <Avatar className="h-14 w-14">
            <AvatarFallback className="text-lg">{initials}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold text-foreground">{user?.name}</h3>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              CPF: {user?.cpf} · Ag. {user?.agency} · Conta {user?.account}
            </p>
          </div>
        </div>
      </Card>

      {/* Settings list */}
      <Card padding="sm">
        <div className="divide-y divide-border">
          {settingsSections.map((section) => (
            <button
              key={section.title}
              onClick={section.action}
              className="flex items-center gap-4 w-full px-3 py-4 hover:bg-muted rounded-xl transition-colors text-left"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-muted">
                <section.icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{section.title}</p>
                <p className="text-xs text-muted-foreground">{section.description}</p>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-muted-foreground" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </button>
          ))}
        </div>
      </Card>

      {/* Danger zone */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base text-danger-500">Zona de perigo</CardTitle>
          <CardDescription>Ações irreversíveis na sua conta</CardDescription>
        </CardHeader>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            className="flex-1 gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Resetar dados da conta
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={handleLogout}
            className="flex-1 gap-2"
          >
            <LogOut className="h-4 w-4" />
            Sair da conta
          </Button>
        </div>
      </Card>
    </div>
  );
}
