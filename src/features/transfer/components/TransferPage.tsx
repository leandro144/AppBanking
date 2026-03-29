import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/shared/components/ui/Button";
import { Card, CardHeader, CardTitle } from "@/shared/components/ui/Card";
import { Avatar, AvatarFallback } from "@/shared/components/ui/Avatar";
import { TransferForm } from "./TransferForm";
import { mockRecipients } from "@/mocks/data";

export function TransferPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Transferir</h1>
          <p className="text-sm text-muted-foreground">
            Envie dinheiro para qualquer pessoa
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-2">
          <TransferForm onSuccess={() => navigate("/dashboard")} />
        </div>

        {/* Recent recipients sidebar */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Contatos recentes</CardTitle>
            </CardHeader>
            <div className="space-y-2">
              {mockRecipients.map((recipient) => {
                const initials = recipient.name
                  .split(" ")
                  .slice(0, 2)
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase();

                return (
                  <div
                    key={recipient.id}
                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-muted cursor-pointer transition-colors"
                  >
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="text-xs">{initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {recipient.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {recipient.bank}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Tips card */}
          <div className="mt-4 p-4 rounded-2xl bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-800">
            <h4 className="text-sm font-semibold text-primary-700 dark:text-primary-300 mb-2">
              💡 Dica
            </h4>
            <p className="text-xs text-primary-600 dark:text-primary-400 leading-relaxed">
              Transferências via Pix são instantâneas, 24 horas por dia, 7 dias por semana.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
