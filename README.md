# Onda Finance

Aplicação web simulando um app bancário simples, desenvolvida como desafio técnico para a **JobZ_Talentos**.

---

## Como rodar o projeto

### Pré-requisitos

- Node.js >= 18
- npm >= 9

### Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>
cd ProjetoJOBZ

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:5173](http://localhost:5173)

### Credenciais de acesso (mock)

```
E-mail:  user@ondafinance.com
Senha:   senha123
```

### Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run preview` | Preview do build |
| `npm test` | Executa os testes |

---

## Decisões técnicas

### Arquitetura: Feature-based

A estrutura de pastas foi organizada por **feature** em vez de por tipo de arquivo. Cada feature encapsula seus próprios componentes, hooks, stores e tipos — facilitando manutenção, escalabilidade e localização de código.

```
src/
  app/
    providers/       # Providers globais (QueryClient, etc.)
    routes/          # Definição de rotas com lazy loading
  features/
    auth/            # Login, store de autenticação, hooks
    account/         # Store global de saldo e transações
    dashboard/       # Cards de saldo, stats, lista de transações
    transfer/        # Formulário de transferência
    extract/         # Histórico de transações
    settings/        # Configurações do usuário
  shared/
    components/
      ui/            # Componentes reutilizáveis (Button, Input, Card...)
      layout/        # Sidebar, Header, AppLayout, ProtectedRoute
    lib/             # Utilitários (cn, formatCurrency, formatCPF...)
    types/           # Tipos TypeScript globais
  mocks/             # Dados e API mock (axios + delay simulado)
  test/              # Configuração global de testes
```

### Estado global: Zustand + persist

- **`authStore`**: Gerencia sessão do usuário. Persistido no `localStorage` para manter login entre recarregamentos.
- **`accountStore`**: Armazena saldo e lista de transações. Também persistido, garantindo que transferências não sejam perdidas ao recarregar.

Zustand foi escolhido pela leveza e API simples — sem boilerplate de reducers ou actions.

### Requisições: React Query + Axios Mock

React Query gerencia cache, loading e error states das chamadas. Como não há backend real, foi criada uma camada de mock em `src/mocks/api.ts` usando Axios com delay simulado (`setTimeout`), reproduzindo o comportamento de uma API real.

### Formulários: React Hook Form + Zod

Toda validação é feita no schema Zod, desacoplada do componente. Isso garante:
- Tipagem automática dos dados do formulário
- Mensagens de erro consistentes
- Fácil extensão de regras de validação

### Componentes: CVA + Tailwind

Os componentes de UI (`Button`, `Card`, `Badge`, etc.) usam **CVA (class-variance-authority)** para gerenciar variantes de estilo de forma type-safe, evitando condicionais manuais de className.

### Lazy Loading

Todas as páginas são carregadas com `React.lazy` + `Suspense`. O bundle principal fica enxuto e cada rota só é baixada quando acessada pela primeira vez. Um skeleton loader é exibido durante o carregamento.

### Testes: Vitest + Testing Library

Testes focados em comportamento (não implementação). O fluxo coberto é o de **transferência**:
- Renderização do formulário
- Erros de validação para campos vazios
- Erro de CPF inválido
- Erro de valor acima do saldo
- Estado do botão de submit
- Submissão bem-sucedida

---

## Segurança

> Conforme solicitado no desafio, as proteções abaixo são conceituais — não foram implementadas nesta versão mock.

### Proteção contra Engenharia Reversa

- **Minificação e ofuscação**: O Vite/Rollup minifica o bundle em produção. Ferramentas como `javascript-obfuscator` podem ser integradas ao build para tornar o código ilegível.
- **Source maps desativados em produção**: `sourcemap: false` no `vite.config.ts` evita que o código-fonte original seja exposto via DevTools.
- **Environment variables**: Chaves de API e segredos nunca ficam no bundle — devem vir de variáveis de ambiente (`VITE_*`) injetadas no CI/CD, nunca commitadas.
- **Code splitting**: O bundle é fragmentado em chunks por rota (lazy loading), dificultando a análise do fluxo completo da aplicação.

### Proteção contra Vazamento de Dados

- **HTTPS obrigatório**: Toda comunicação deve ocorrer via TLS para evitar interceptação (man-in-the-middle).
- **HttpOnly Cookies para tokens**: Em vez de armazenar JWT no `localStorage` (vulnerável a XSS), o ideal é usar `httpOnly cookies`, inacessíveis via JavaScript.
- **Content Security Policy (CSP)**: Headers HTTP que restringem as fontes de scripts/estilos executáveis, mitigando ataques XSS.
- **Sanitização e validação dupla**: Todos os inputs são validados no cliente (Zod) e devem ser revalidados no servidor — nunca confiar apenas no frontend.
- **Rate limiting**: No backend, limitar requisições por IP/usuário para prevenir força bruta em endpoints de autenticação e transferência.
- **Logs de auditoria**: Registrar todas as operações financeiras com timestamp e identificação do usuário para rastreabilidade e detecção de anomalias.

---

## Melhorias futuras

- [ ] **Autenticação real** com JWT, refresh token e `httpOnly cookies`
- [ ] **Backend** com Node.js/Fastify + PostgreSQL
- [ ] **PIX** — chave aleatória, CPF, e-mail, telefone
- [ ] **Comprovante de transferência** em PDF (usando `react-pdf`)
- [ ] **Gráficos** de evolução de saldo e gastos por categoria (`recharts`)
- [ ] **Notificações push** para transações recebidas
- [ ] **Multi-fator (MFA)** com TOTP (Google Authenticator)
- [ ] **Testes E2E** com Playwright ou Cypress
- [ ] **Internacionalização (i18n)** com `react-i18next`
- [ ] **Acessibilidade (a11y)** — auditoria completa com axe-core
- [ ] **PWA** — instalável no celular com service workers

---

## Stack utilizada

| Tecnologia | Versão | Uso |
|---|---|---|
| React | 18 | UI |
| TypeScript | 5 | Tipagem estática |
| Vite | 5 | Bundler e dev server |
| Tailwind CSS | 4 | Estilização utility-first |
| CVA | 0.7 | Variantes de componentes type-safe |
| Radix UI | — | Componentes acessíveis headless |
| React Router | 6 | Roteamento SPA |
| TanStack Query | 5 | Cache e async state |
| Zustand | 5 | Estado global leve |
| React Hook Form | 7 | Formulários performáticos |
| Zod | 3 | Validação de schemas |
| Axios | 1 | HTTP client |
| Vitest | 4 | Test runner |
| Testing Library | 16 | Testes de componente |
