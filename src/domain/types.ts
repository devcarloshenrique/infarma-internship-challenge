export type Transacao = {
  id: number;
  tipo: "entrada" | "saida";
  valor: number;
  descricao: string;
};

export type ResultadoFinanceiro = {
  saldoFinal: number;
  maiorGasto: Transacao | null;
};
