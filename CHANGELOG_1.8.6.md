# Vivendo o Passado 1.8.6 — capas sob demanda

- Cartões do catálogo deixam de consultar capas remotas todos de uma vez ao montar vitrines.
- Capas passam a ser carregadas quando o cartão está próximo da área visível, usando `IntersectionObserver` com margem de pré-carregamento.
- Cache em memória registra também resultados sem imagem, evitando consultas repetidas no mesmo ciclo.
- Fallback permanece para navegadores sem `IntersectionObserver`.
- Cache do service worker atualizado para v1.8.6, evitando servir lógica antiga após atualização.
- Não alterou dados, títulos ou status de reprodução do catálogo.

**Validação:** sintaxe JavaScript validada com `node --check`; JSON do catálogo e ZIP serão validados no pacote. Não foi realizado teste visual no navegador nem instalação Android nesta etapa.
