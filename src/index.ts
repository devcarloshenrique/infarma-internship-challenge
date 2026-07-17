import { FinancialSummaryService } from "./services/FinancialSummaryService";
import { InMemoryTransactionRepository } from "./repositories/InMemoryTransactionRepository";
import type { Transacao } from "./domain/types";

/**
 * 
 * Se um dia quisermos trocar a fonte de dados (ex: banco, API REST), basta
 * criar uma nova implementação de TransactionRepository e injetá-la aqui.
 */

const transacoes: Transacao[] = [
  { id: 1, tipo: "entrada", valor: 1500.0, descricao: "Projeto Freelance" },
  { id: 2, tipo: "saida", valor: 200.0, descricao: "Conta de Energia" },
  { id: 3, tipo: "saida", valor: 450.0, descricao: "Supermercado" },
  { id: 4, tipo: "entrada", valor: 100.0, descricao: "Cashback" },
];

const repository = new InMemoryTransactionRepository(transacoes);
const service = new FinancialSummaryService(repository);
const resultado = service.execute();

console.log(`Saldo Final: R$ ${resultado.saldoFinal.toFixed(2)}`);
if (resultado.maiorGasto) {
  console.log(
    `Maior Gasto: ${resultado.maiorGasto.descricao} - R$ ${resultado.maiorGasto.valor.toFixed(2)}`
  );
} else {
  console.log("Nenhum gasto encontrado.");
}
