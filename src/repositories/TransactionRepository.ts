import type { Transacao } from "../domain/types";

export interface TransactionRepository {
  findAll(): Transacao[];
}
