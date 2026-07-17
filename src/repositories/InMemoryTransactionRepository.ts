import type { Transacao } from "../domain/types";
import type { TransactionRepository } from "./TransactionRepository";

export class InMemoryTransactionRepository implements TransactionRepository {
  private readonly transacoes: Transacao[];

  constructor(transacoes: Transacao[]) {
    this.transacoes = transacoes;
  }

  findAll(): Transacao[] {
    return this.transacoes;
  }
}
