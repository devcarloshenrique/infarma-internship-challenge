import type { TransactionRepository } from "../repositories/TransactionRepository";
import type { ResultadoFinanceiro } from "../domain/types";

export class FinancialSummaryService {
  constructor(private readonly repository: TransactionRepository) {}

  execute(): ResultadoFinanceiro {
    const transacoes = this.repository.findAll();

    let totalEntradas = 0;
    let totalSaidas = 0;
    let maiorGasto: ResultadoFinanceiro["maiorGasto"] = null;

    for (const t of transacoes) {
      if (t.tipo === "entrada") {
        totalEntradas += t.valor;
      } else {
        totalSaidas += t.valor;
        if (maiorGasto === null || t.valor > maiorGasto.valor) {
          maiorGasto = t;
        }
      }
    }

    return {
      saldoFinal: totalEntradas - totalSaidas,
      maiorGasto,
    };
  }
}
