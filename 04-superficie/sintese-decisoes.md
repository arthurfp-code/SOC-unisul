# Síntese das decisões de design

**Projeto:** SOC-unisul
**Etapa:** Sprint 4 — consolidação das decisões (modelo do Anexo B das orientações)
**Data:** 11/2026

## Decisão 1 — Filtro mora na URL

- **Qual problema?** Abrir o detalhe do alerta e voltar refazia a filtragem; a pessoa perdia o contexto da triagem.
- **Qual evidência?** Dificuldade da persona Camila ("consultar detalhes sem perder a referência") e requisito RF10; na avaliação da Sprint 3 o retorno refazendo o filtro foi apontado como achado de severidade alta.
- **Qual decisão?** Guardar severidade, estado e pesquisa em parâmetros de URL (`alertas.html?sev=Alta&est=Aberto`). O botão "Voltar para a lista (filtros mantidos)" leva esses parâmetros de volta.
- **Por que ajuda?** Remove dois passos da tarefa e não exige memorizar o que estava filtrado (ergonomia cognitiva: reconhecimento em vez de memorização).
- **Como verificar?** Na demonstração: filtrar, abrir ALT-0001, voltar — a lista aparece idêntica, com os chips no lugar.

## Decisão 2 — Indicador da visão geral é a porta de entrada da lista

- **Qual problema?** Diego precisa ir do número ao evento correspondente, sem recomeçar a navegação.
- **Qual evidência?** Cenário do Diego (Sprint 2); no teste de 26/11, P1 clicou no número do indicador esperando que ele abrisse a lista.
- **Qual decisão?** A caixa inteira do indicador é um link, com rodapé "ver lista" e foco visível; o clique já leva à lista filtrada.
- **Por que ajuda?** Atende à expectativa da pessoa em vez de corrigi-la depois, e encurta o caminho número → evento.
- **Como verificar?** Clicar em "Alta severidade" e conferir a lista já filtrada com o chip correspondente.

## Decisão 3 — Período único nos dois lugares

- **Qual problema?** No teste, P2 perguntou "esse 14 é de hoje?" — indicador sem período comum à lista vira dúvida de interpretação.
- **Qual evidência?** Teste de 26/11 (P2) e requisito RC04; heurística de visibilidade do estado do sistema.
- **Qual decisão?** Todo indicador e o rodapé da lista mostram o mesmo período: "08/11 a 12/11/2026".
- **Por que ajuda?** Impede leitura de número fora de contexto e reduz a chance de erro na explicação dos indicadores.
- **Como verificar?** Conferir que o período escrito no card, na distribuição e na lista é idêntico.

## Decisão 4 — Legenda de estados fixa acima da tabela

- **Qual problema?** P2 não sabia o que significava "Em análise" ao ler a coluna Estado.
- **Qual evidência?** Teste de 26/11 (P2); RC03 pede termos consistentes, mas consistência não explica o termo para quem chega agora.
- **Qual decisão?** Linha fixa acima dos resultados: "Aberto = ainda não tratado · Em análise = alguém está avaliando · Resolvido = tratamento concluído".
- **Por que ajuda?** Elimina memorização e ambiguidade sem poluir a linha de cada registro.
- **Como verificar?** Na lista, ler a legenda antes de qualquer registro e responder o que cada estado significa.

## Decisão 5 — Chip de filtro como botão com rótulo acessível

- **Qual problema?** P1 hesitou diante do "✕": não sabia se removia um filtro ou todos.
- **Qual evidência?** Teste de 26/11 (P1); requisito RUA04 (rótulos claros).
- **Qual decisão?** Chip é `<button>` com "Remover filtro: Severidade Alta" no aria-label, alvo de clique de 28 px, e a remoção é sempre de um único filtro.
- **Por que ajuda?** A ação é nomeada, reversível e limitada: erro de clique custa um passo.
- **Como verificar?** Tab até o chip, ouvir o rótulo no leitor de tela, remover um e ver o outro continuar ativo.

## Decisão 6 — Toda ação simulada tem volta

- **Qual problema?** "Marcar em análise" sem retorno daria impressão de alteração real em sistema de produção.
- **Qual evidência?** RF08, RC06 (não apresentar dado simulado como real) e a heurística de prevenção de erros.
- **Qual decisão?** Botão dispara confirmação fixa com "Desfazer" por 5 segundos, texto "ação simulada" ao lado e aviso de dados fictícios no rodapé.
- **Por que ajuda?** A pessoa corrige o clique imediatamente e nunca confunde o protótipo com um sistema real.
- **Como verificar?** Clicar em "Marcar em análise", usar "Desfazer" dentro de 5 segundos e ver o alerta voltar ao estado original.

## Evolução do esqueleto para a superfície

| Decisão da Sprint 3 (wireframe) | Como ficou na Sprint 4 |
| --- | --- |
| Retorno com filtros mantidos | Implementado por parâmetros na URL (decisão 1) |
| Indicador clicável apenas anotado | Caixa inteira é link, com "ver lista" (decisão 2) |
| Período repetido em cada bloco | Período único e idêntico ao da lista (decisão 3) |
| Estados com mensagem e ação | Mesmos textos, agora com botões funcionais e contagem por `aria-live` |
| Sem menu lateral | Mantido: cabeçalho com três itens |

## Participação

- Responsável pela implementação: Rafael, com revisão de Matheus.
- Ajustes propostos a partir do teste: registrados em `evidencias/teste-usabilidade-2026-11-26.md`.
- Decisões anteriores (estrutura e esqueleto): `02-estrutura/` e `03-esqueleto/avaliacao-exploratoria.md`.
