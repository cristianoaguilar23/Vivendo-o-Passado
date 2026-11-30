# Vivendo o Passado 1.8.1 — busca ampliada e filtros fáceis

- Busca agora considera título, ano, gêneros e notas do registro.
- Busca não diferencia acentos (ex.: "Patroa" e "Patrôa" normalizam para a mesma base de comparação).
- Botão Limpar filtros restaura tipo, década, gênero e pesquisa, retornando ao catálogo.
- Preservados o filtro Minha Lista e as coleções temáticas.

## Validação
- `catalog-library.js` passou na checagem de sintaxe Node.js.
- IDs `libraryClear` presentes no HTML e conectados no JS.
- Pacote ZIP testado.
- Teste visual em navegador/Android ainda pendente.
