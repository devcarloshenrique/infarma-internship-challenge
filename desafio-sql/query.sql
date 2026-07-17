-- Query principal solicitada no desafio
SELECT *
FROM transacoes
WHERE tipo = 'saida'
ORDER BY valor DESC;

/* 
 * Em um cenário de produção com milhões de registros, essa query faria um Full Table Scan.
 * Para otimizar essa busca, seria ideal criar um índice composto abrangendo 
 * a coluna filtrada (tipo) e a coluna de ordenação (valor):
 * 
 * CREATE INDEX idx_transacoes_tipo_valor ON transacoes(tipo, valor DESC);
 */