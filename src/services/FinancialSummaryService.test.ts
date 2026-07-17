import { describe, it, expect } from "vitest";
import { FinancialSummaryService } from "./FinancialSummaryService";
import { InMemoryTransactionRepository } from "../repositories/InMemoryTransactionRepository";
import type { Transacao } from "../domain/types";

/**
 * Testes unitários do FinancialSummaryService.
 *
 * Como o serviço depende de uma abstração (TransactionRepository) e não de
 * uma implementação concreta, podemos injetar o InMemoryTransactionRepository
 * com os dados que quisermos para cada cenário de teste.
 */

const dadosExemplo: Transacao[] = [
  { id: 1, tipo: "entrada", valor: 1500.0, descricao: "Projeto Freelance" },
  { id: 2, tipo: "saida", valor: 200.0, descricao: "Conta de Energia" },
  { id: 3, tipo: "saida", valor: 450.0, descricao: "Supermercado" },
  { id: 4, tipo: "entrada", valor: 100.0, descricao: "Cashback" },
];

function criarService(transacoes: Transacao[]): FinancialSummaryService {
  const repo = new InMemoryTransactionRepository(transacoes);
  return new FinancialSummaryService(repo);
}

describe("FinancialSummaryService", () => {
  it("deve calcular saldo final e identificar maior gasto", () => {
    const service = criarService(dadosExemplo);
    const resultado = service.execute();

    expect(resultado.saldoFinal).toBe(950.0);
    expect(resultado.maiorGasto).not.toBeNull();
    expect(resultado.maiorGasto!.id).toBe(3);
    expect(resultado.maiorGasto!.valor).toBe(450.0);
    expect(resultado.maiorGasto!.descricao).toBe("Supermercado");
  });

  it("deve retornar maiorGasto null quando não há saídas", () => {
    const service = criarService([
      { id: 1, tipo: "entrada", valor: 100.0, descricao: "Freelance" },
    ]);
    const resultado = service.execute();

    expect(resultado.saldoFinal).toBe(100.0);
    expect(resultado.maiorGasto).toBeNull();
  });

  it("deve funcionar com lista vazia", () => {
    const service = criarService([]);
    const resultado = service.execute();

    expect(resultado.saldoFinal).toBe(0);
    expect(resultado.maiorGasto).toBeNull();
  });

  it("deve calcular corretamente apenas com saídas", () => {
    const service = criarService([
      { id: 1, tipo: "saida", valor: 50.0, descricao: "Café" },
      { id: 2, tipo: "saida", valor: 300.0, descricao: "Aluguel" },
      { id: 3, tipo: "saida", valor: 100.0, descricao: "Internet" },
    ]);
    const resultado = service.execute();

    expect(resultado.saldoFinal).toBe(-450.0);
    expect(resultado.maiorGasto!.id).toBe(2);
    expect(resultado.maiorGasto!.valor).toBe(300.0);
  });
});
