# Desafio Técnico - Processador de Transações | Infarma Sistemas

Imagine que você está ajudando a desenvolver o módulo inicial de um sistema de gestão financeira. O sistema recebe uma lista com as movimentações de um usuário, que podem ser de dois tipos: **entradas** (receitas) ou **saídas** (despesas).

### A Tarefa

1. **Calcular o Saldo Final:** Qual é o valor total que sobra após somar todas as entradas e subtrair todas as saídas?
2. **Identificar o Maior Gasto:** Qual foi a transação de "saída" com o maior valor? 
3. *(Bônus)* **Desafio SQL:** Query para buscar transações do tipo "saida" ordenadas da maior para a menor.

### Exemplo de Entrada

```json
[
  { "id": 1, "tipo": "entrada", "valor": 1500.00, "descricao": "Projeto Freelance" },
  { "id": 2, "tipo": "saida", "valor": 200.00, "descricao": "Conta de Energia" },
  { "id": 3, "tipo": "saida", "valor": 450.00, "descricao": "Supermercado" },
  { "id": 4, "tipo": "entrada", "valor": 100.00, "descricao": "Cashback" }
]

```

---

## Sobre esta solução

**Linguagem:** TypeScript

**Autor:** Carlos Henrique

**Testes:** Vitest

**Branch:** `feat/solucao-carlos-henrique`

### 🧠 Decisões Técnicas

A solução foi estruturada aplicando os princípios **SOLID** com separação clara de responsabilidades em camadas. Embora o problema pudesse ser resolvido em um único arquivo, optei por focar em **escalabilidade** e **testabilidade**, refletindo um ambiente de produção real:

* **Inversão de Dependência & Repository Pattern:** A regra de negócios (`FinancialSummaryService`) não sabe de onde os dados vêm. Eles são injetados via interface (`TransactionRepository`). Isso permite que, no futuro, a implementação em memória seja trocada por um banco de dados real sem alterar o serviço.
* **Performance (O(N)):** O cálculo do saldo e a identificação do maior gasto são feitos em uma única iteração sobre o array, evitando o uso de múltiplos métodos encadeados que varreriam a lista várias vezes.
* **Testes Unitários:** A injeção de dependência facilitou a criação de mocks para cobrir os cenários de sucesso e casos extremos (edge cases) no Vitest.
---

## Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Executar o programa com os dados de exemplo
npm run dev

# 3. Rodar a suíte de testes
npm test

```

**Pré-requisito:** Node.js 18+

### Saída esperada

```text
Saldo Final: R$ 950.00
Maior Gasto: Supermercado - R$ 450.00

```

---

## Estrutura do projeto

```text
src/
  domain/
    types.ts                          # Tipos Transacao e ResultadoFinanceiro
  repositories/
    TransactionRepository.ts          # Interface (abstração) do repositório
    InMemoryTransactionRepository.ts  # Implementação concreta em memória
  services/
    FinancialSummaryService.ts         # Lógica de cálculo do resumo financeiro
    FinancialSummaryService.test.ts    # Testes unitários (Vitest)
  index.ts                             # Entry point — injeção de dependências
desafio-sql/
  query.sql                            # Resposta do desafio bônus SQL
```