import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { TransferForm } from "./TransferForm";
import { ToastProvider } from "@/shared/components/ui/Toast";
import { useAccountStore } from "@/features/account/store/accountStore";

// Mock the account store
vi.mock("@/features/account/store/accountStore", () => ({
  useAccountStore: vi.fn(),
}));

// Mock the API
vi.mock("@/mocks/api", () => ({
  mockApi: {
    sendTransfer: vi.fn().mockResolvedValue({
      id: "tx-test",
      type: "debit",
      category: "pix",
      description: "Test transfer",
      amount: 100,
      date: new Date().toISOString(),
    }),
  },
  default: {
    sendTransfer: vi.fn(),
  },
}));

const createWrapper = (queryClient?: QueryClient) => {
  const client = queryClient || new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });

  return function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <BrowserRouter>
        <QueryClientProvider client={client}>
          <ToastProvider>{children}</ToastProvider>
        </QueryClientProvider>
      </BrowserRouter>
    );
  };
};

const mockAccountStore = {
  balance: 1000,
  transactions: [],
  addTransaction: vi.fn(),
  deductBalance: vi.fn(),
  resetAccount: vi.fn(),
};

describe("TransferForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (useAccountStore as unknown as ReturnType<typeof vi.fn>).mockReturnValue(mockAccountStore);
  });

  it("renders the transfer form correctly", () => {
    render(<TransferForm />, { wrapper: createWrapper() });

    expect(screen.getByText("Nova Transferência")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Ex: João da Silva")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("000.000.000-00")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("R$ 0,00")).toBeInTheDocument();
    expect(screen.getByText("Transferir agora")).toBeInTheDocument();
  });

  it("shows the available balance", () => {
    render(<TransferForm />, { wrapper: createWrapper() });
    expect(screen.getByText(/R\$\s*1\.000,00/)).toBeInTheDocument();
  });

  it("shows validation errors on empty form submit", async () => {
    const user = userEvent.setup();
    render(<TransferForm />, { wrapper: createWrapper() });

    const submitButton = screen.getByText("Transferir agora");
    await user.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText("Nome deve ter pelo menos 3 caracteres")
      ).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByText("CPF é obrigatório")).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByText("Valor é obrigatório")).toBeInTheDocument();
    });
  });

  it("shows CPF format validation error for invalid CPF", async () => {
    const user = userEvent.setup();
    render(<TransferForm />, { wrapper: createWrapper() });

    const cpfInput = screen.getByPlaceholderText("000.000.000-00");
    await user.type(cpfInput, "123");

    const submitButton = screen.getByText("Transferir agora");
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("CPF deve ter 11 dígitos")).toBeInTheDocument();
    });
  });

  it("shows error message when amount exceeds balance", async () => {
    render(<TransferForm />, { wrapper: createWrapper() });

    const amountInput = screen.getByPlaceholderText("R$ 0,00");

    // Simulate typing an amount that exceeds balance
    fireEvent.change(amountInput, { target: { value: "200000" } });

    await waitFor(() => {
      expect(
        screen.getByText(/Valor excede seu saldo disponível/)
      ).toBeInTheDocument();
    });
  });

  it("disables submit button when amount exceeds balance", async () => {
    render(<TransferForm />, { wrapper: createWrapper() });

    const amountInput = screen.getByPlaceholderText("R$ 0,00");
    fireEvent.change(amountInput, { target: { value: "200000" } });

    await waitFor(() => {
      const submitButton = screen.getByText("Transferir agora");
      expect(submitButton).toBeDisabled();
    });
  });

  it("allows submission with valid data within balance", async () => {
    const user = userEvent.setup();
    const onSuccess = vi.fn();

    render(<TransferForm onSuccess={onSuccess} />, { wrapper: createWrapper() });

    await user.type(screen.getByPlaceholderText("Ex: João da Silva"), "João da Silva");

    const cpfInput = screen.getByPlaceholderText("000.000.000-00");
    fireEvent.change(cpfInput, { target: { value: "12345678901" } });

    const amountInput = screen.getByPlaceholderText("R$ 0,00");
    fireEvent.change(amountInput, { target: { value: "10000" } }); // R$ 100,00

    const submitButton = screen.getByText("Transferir agora");
    expect(submitButton).not.toBeDisabled();
  });
});
