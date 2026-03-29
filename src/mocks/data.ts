import type { Transaction, User } from "@/shared/types";

export const mockUser: User = {
  id: "usr-001",
  name: "Leandro Castro",
  email: "user@ondafinance.com",
  cpf: "123.456.789-00",
  agency: "0001",
  account: "12345-6",
};

export const mockTransactions: Transaction[] = [
  {
    id: "tx-001",
    type: "credit",
    category: "salary",
    description: "Salário - Tech Corp LTDA",
    amount: 8500.0,
    date: "2026-03-05T09:00:00.000Z",
    recipientName: "Leandro Castro",
  },
  {
    id: "tx-002",
    type: "debit",
    category: "pix",
    description: "Pix enviado - Aluguel",
    amount: 2100.0,
    date: "2026-03-06T14:30:00.000Z",
    recipientName: "Imobiliária Horizonte",
    recipientCpf: "321.654.987-11",
  },
  {
    id: "tx-003",
    type: "debit",
    category: "purchase",
    description: "Supermercado Extra - Compras da semana",
    amount: 387.5,
    date: "2026-03-08T11:15:00.000Z",
  },
  {
    id: "tx-004",
    type: "credit",
    category: "refund",
    description: "Estorno - Compra cancelada",
    amount: 150.0,
    date: "2026-03-09T16:45:00.000Z",
  },
  {
    id: "tx-005",
    type: "debit",
    category: "payment",
    description: "Conta de luz - ENEL",
    amount: 213.4,
    date: "2026-03-10T10:00:00.000Z",
  },
  {
    id: "tx-006",
    type: "debit",
    category: "payment",
    description: "Internet - Vivo Fibra",
    amount: 109.9,
    date: "2026-03-10T10:05:00.000Z",
  },
  {
    id: "tx-007",
    type: "debit",
    category: "transfer",
    description: "Transferência para Carlos Souza",
    amount: 500.0,
    date: "2026-03-12T13:20:00.000Z",
    recipientName: "Carlos Souza",
    recipientCpf: "456.789.012-33",
  },
  {
    id: "tx-008",
    type: "credit",
    category: "pix",
    description: "Pix recebido - Ana Lima",
    amount: 250.0,
    date: "2026-03-13T09:30:00.000Z",
    recipientName: "Ana Lima",
    recipientCpf: "789.012.345-44",
  },
  {
    id: "tx-009",
    type: "debit",
    category: "purchase",
    description: "iFood - Jantar Thai Kitchen",
    amount: 67.9,
    date: "2026-03-14T20:00:00.000Z",
  },
  {
    id: "tx-010",
    type: "debit",
    category: "investment",
    description: "Aporte CDB - Renda Fixa 110% CDI",
    amount: 1000.0,
    date: "2026-03-15T11:00:00.000Z",
  },
  {
    id: "tx-011",
    type: "credit",
    category: "investment",
    description: "Rendimento - Poupança",
    amount: 42.3,
    date: "2026-03-15T00:01:00.000Z",
  },
  {
    id: "tx-012",
    type: "debit",
    category: "purchase",
    description: "Farmácia Drogasil",
    amount: 89.6,
    date: "2026-03-16T15:30:00.000Z",
  },
  {
    id: "tx-013",
    type: "debit",
    category: "purchase",
    description: "Posto Shell - Gasolina",
    amount: 178.0,
    date: "2026-03-18T08:45:00.000Z",
  },
  {
    id: "tx-014",
    type: "credit",
    category: "pix",
    description: "Pix recebido - Lucas Ferreira",
    amount: 320.0,
    date: "2026-03-19T14:00:00.000Z",
    recipientName: "Lucas Ferreira",
    recipientCpf: "654.321.098-55",
  },
  {
    id: "tx-015",
    type: "debit",
    category: "payment",
    description: "Streaming - Netflix",
    amount: 39.9,
    date: "2026-03-20T00:00:00.000Z",
  },
  {
    id: "tx-016",
    type: "debit",
    category: "payment",
    description: "Academia Smart Fit",
    amount: 99.9,
    date: "2026-03-21T07:00:00.000Z",
  },
  {
    id: "tx-017",
    type: "credit",
    category: "deposit",
    description: "Depósito em conta",
    amount: 500.0,
    date: "2026-03-22T16:00:00.000Z",
  },
  {
    id: "tx-018",
    type: "debit",
    category: "purchase",
    description: "Livraria Cultura - Livros",
    amount: 143.7,
    date: "2026-03-24T12:30:00.000Z",
  },
  {
    id: "tx-019",
    type: "debit",
    category: "pix",
    description: "Pix enviado - Juliana Matos",
    amount: 200.0,
    date: "2026-03-25T10:15:00.000Z",
    recipientName: "Juliana Matos",
    recipientCpf: "111.222.333-44",
  },
  {
    id: "tx-020",
    type: "debit",
    category: "purchase",
    description: "Restaurante Água na Boca",
    amount: 124.8,
    date: "2026-03-27T13:00:00.000Z",
  },
];

export const mockRecipients: Recipient[] = [
  {
    id: "rec-001",
    name: "Carlos Souza",
    cpf: "456.789.012-33",
    bank: "Onda Finance",
    agency: "0001",
    account: "54321-0",
  },
  {
    id: "rec-002",
    name: "Ana Lima",
    cpf: "789.012.345-44",
    bank: "Nubank",
    agency: "0001",
    account: "67890-1",
  },
  {
    id: "rec-003",
    name: "Lucas Ferreira",
    cpf: "654.321.098-55",
    bank: "Itaú",
    agency: "1234",
    account: "98765-4",
  },
  {
    id: "rec-004",
    name: "Juliana Matos",
    cpf: "111.222.333-44",
    bank: "Bradesco",
    agency: "5678",
    account: "11223-3",
  },
  {
    id: "rec-005",
    name: "Roberto Silva",
    cpf: "999.888.777-66",
    bank: "Inter",
    agency: "0001",
    account: "44556-7",
  },
];

export const INITIAL_BALANCE = 12450.75;

export interface Recipient {
  id: string;
  name: string;
  cpf: string;
  bank: string;
  agency: string;
  account: string;
  avatarUrl?: string;
}
