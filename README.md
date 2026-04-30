# Desafio Técnico - Estágio em Desenvolvimento | Infarma Sistemas

Bem-vindo(a)! Ficamos muito felizes com o seu interesse em fazer parte do nosso time na Infarma Sistemas. 

Este desafio foi criado para entendermos como você pensa, como organiza suas ideias e como resolve problemas com lógica de programação. Não buscamos a solução mais complexa do mundo, mas sim clareza, organização e vontade de aprender.

## ⚠️ Sobre o uso de Inteligência Artificial
Sabemos que ferramentas de IA (ChatGPT, Copilot, Gemini, etc.) fazem parte do dia a dia do desenvolvimento moderno. No entanto, para esta etapa, **queremos avaliar a SUA lógica e o SEU raciocínio.** 

Para garantir uma avaliação justa e transparente:
1. **Histórico de Commits:** Não avaliaremos Pull Requests com um único commit contendo a "solução completa". Queremos ver a evolução do seu pensamento. Faça commits pequenos, descritivos e frequentes (ex: `feat: setup inicial`, `feat: cálculo do saldo`, `fix: correção na lógica de maior despesa`).
2. **Entrevista de Code Review:** Se o seu código for aprovado, a próxima etapa será um bate-papo técnico ao vivo. Nele, pediremos para você explicar as decisões que tomou linha por linha e, possivelmente, pediremos para adicionar uma pequena funcionalidade nova na hora.

---

## 💻 O Desafio: Processador de Transações

Imagine que você está ajudando a desenvolver o módulo inicial de um sistema de gestão financeira. O sistema recebe uma lista com as movimentações de um usuário, que podem ser de dois tipos: **entradas** (receitas) ou **saídas** (despesas).

### A Tarefa
Crie um programa (em Java, JavaScript/TypeScript ou na linguagem em que se sentir mais confortável) que receba essa lista de transações e resolva os seguintes pontos:

1. **Calcular o Saldo Final:** Qual é o valor total que sobra após somar todas as entradas e subtrair todas as saídas?
2. **Identificar o Maior Gasto:** Qual foi a transação de "saída" com o maior valor? 
3. *(Bônus)* **Desafio SQL:** Imagine que essas transações estão salvas em uma tabela chamada `transacoes` no banco de dados. Escreva (em um arquivo de texto separado) uma query simples para buscar apenas as transações do tipo "saida", ordenadas da maior para a menor.

### Exemplo de Entrada (Dados)
Você pode fixar (hardcode) esses dados no seu código usando a estrutura de dados que preferir (Arrays, Listas, Objetos).
```json
[
  { "id": 1, "tipo": "entrada", "valor": 1500.00, "descricao": "Projeto Freelance" },
  { "id": 2, "tipo": "saida", "valor": 200.00, "descricao": "Conta de Energia" },
  { "id": 3, "tipo": "saida", "valor": 450.00, "descricao": "Supermercado" },
  { "id": 4, "tipo": "entrada", "valor": 100.00, "descricao": "Cashback" }
]
```

---

## 🚀 Como entregar seu teste

Você não deve tentar fazer um push direto neste repositório. Siga o fluxo padrão de código aberto (Fork & Pull Request) abaixo:

1. **Faça o Fork:** Clique no botão `Fork` no canto superior direito desta página para criar uma cópia deste repositório na sua conta pessoal do GitHub.
2. **Clone o seu Fork:** Faça o clone do repositório que agora está na sua conta para a sua máquina local.
3. **Crie uma Branch:** Crie uma branch específica para o seu desenvolvimento, usando o seu nome (ex: `feat/solucao-joao-silva`).
4. **Codifique:** Desenvolva a sua solução. **Lembre-se da nossa regra sobre o histórico de commits:** faça commits pequenos, descritivos e frequentes mostrando a evolução do seu raciocínio.
5. **Documente a sua solução:** Crie um arquivo `INSTRUCOES.md` separado incluindo:
   * Qual linguagem você escolheu para resolver o desafio.
   * O passo a passo exato de como devemos rodar o seu código na nossa máquina (ex: `node index.js`, `javac Main.java`, etc.).
   * A sua resposta para o *Desafio SQL (Bônus)*.
   * (Opcional) Breve explicação de como você pensou para estruturar a solução.
6. **Faça o Push:** Envie seu código para a sua cópia do repositório no GitHub.
7. **Abra um Pull Request (PR):** Acesse o repositório original (este onde você leu o desafio) e abra um Pull Request comparando a sua branch com a nossa branch `main`. 
   * No título do PR, coloque o seu nome (Ex: `Solução Desafio - João da Silva`).
   * Verifique se todos os arquivos necessários estão no PR.

Boa sorte e divirta-se codando!
