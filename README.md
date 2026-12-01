# SOC-unisul

Projeto acadêmico de IHC & UX — A3 2026.2, da Unisul.

## Sobre o projeto

O SOC-unisul é uma proposta de interface para acompanhar alertas de segurança da informação. A ideia é reunir indicadores, lista de alertas e detalhes dos eventos em um fluxo simples, para que a pessoa encontre as informações importantes sem precisar procurar em várias telas.

O trabalho é de **prototipação e experiência do usuário**. Os eventos e indicadores serão simulados: não há coleta de logs, monitoramento real nem resposta automática a incidentes.

## O que está previsto

- Resumo dos alertas com indicadores e período de referência.
- Lista de eventos fictícios com severidade, estado e informações essenciais.
- Filtros por severidade e estado e pesquisa por identificador ou texto.
- Detalhes do evento, incluindo ativo afetado e horário.
- Retorno à lista preservando os filtros, quando possível.
- Estados de carregamento, erro, sucesso e ausência de resultados.
- Cuidados de acessibilidade e avaliação de usabilidade nas etapas próprias.

O fluxo principal é: **encontrar um alerta de alta severidade que esteja aberto, verificar qual ativo foi afetado e quando ocorreu e voltar para a lista**.

## Como visualizar

1. Baixe o repositório ou abra a pasta `04-superficie/prototipo/` no navegador, começando por `index.html`.
2. O protótipo é navegável: visão geral → lista com filtros → detalhe do alerta → retorno com filtros preservados.
3. Na página **Alertas**, a barra "Demonstração de estados" mostra carregamento, erro e lista vazia.
4. Os componentes e estados estão no [UI Kit](04-superficie/ui-kit.html), e as decisões em [síntese de decisões](04-superficie/sintese-decisoes.md).
5. Não é preciso servidor nem instalação: é HTML, CSS e JavaScript puro, com dados fictícios.

## Equipe

Rafael, Matheus, Juan e Arthur.

A elaboração do trabalho contou com colaboração da equipe, conforme informado pelo grupo. Parte do versionamento foi centralizada em uma conta do GitHub; por isso, o histórico de commits, isoladamente, não representa toda a participação no projeto. O detalhamento e a confirmação de contribuições estão em [registro da equipe](01-estrategia-escopo/contribuicoes-equipe.md).

## Documentação

| Material | Situação |
| --- | --- |
| [Sprint 1 — Estratégia e escopo](01-estrategia-escopo/sprint-1-estrategia-escopo.md) | Documento-base produzido |
| [Revisão documental — 05/11/2026](01-estrategia-escopo/revisao-documental-2026-11-05.md) | Análise de coerência registrada |
| [Contribuições e versionamento](01-estrategia-escopo/contribuicoes-equipe.md) | Participação coletiva registrada; atribuições específicas sujeitas a confirmação |
| [Mapa de navegação e rótulos](02-estrutura/mapa-navegacao.md) | Sprint 2 — estrutura das seções e nomenclatura |
| [Fluxo da tarefa prioritária](02-estrutura/fluxo-tarefa-prioritaria.md) | Sprint 2 — diagrama, decisões e estados |
| [Cenários e estados da interação](02-estrutura/cenarios-e-estados.md) | Sprint 2 — cenários, feedbacks e preparação do teste |
| [Wireframes](03-esqueleto/wireframes/index.html) | Sprint 3 — telas de baixa fidelidade em HTML |
| [Avaliação exploratória](03-esqueleto/avaliacao-exploratoria.md) | Sprint 3 — inspeção heurística e melhorias |
| [Protótipo de alta fidelidade](04-superficie/prototipo/index.html) | Sprint 4 — telas navegáveis com dados fictícios |
| [UI Kit](04-superficie/ui-kit.html) | Sprint 4 — componentes e estados |
| [Guia visual](04-superficie/guia-visual.md) | Sprint 4 — paleta, tipografia e padrões |
| [Síntese das decisões](04-superficie/sintese-decisoes.md) | Sprint 4 — decisões de design justificadas |
| [Teste de usabilidade — 26/11](evidencias/teste-usabilidade-2026-11-26.md) | Sprint 4 — 2 participantes e melhorias incorporadas |
| [Plano da apresentação](apresentacao/plano-apresentacao.md) | Entrega final — roteiro de 10 minutos |

## Acompanhamento

- [Issue #1 — Estratégia e escopo](https://github.com/arthurfp-code/SOC-unisul/issues/1)
- [Issue #2 — Revisão e registro de contribuições](https://github.com/arthurfp-code/SOC-unisul/issues/2)
- [Issue #3 — Mapa de navegação e rótulos](https://github.com/arthurfp-code/SOC-unisul/issues/3)
- [Issue #4 — Fluxo da tarefa prioritária](https://github.com/arthurfp-code/SOC-unisul/issues/4)
- [Issue #5 — Cenários, estados e feedbacks](https://github.com/arthurfp-code/SOC-unisul/issues/5)
- [Issue #6 — Wireframes e avaliação](https://github.com/arthurfp-code/SOC-unisul/issues/6)
- [Issue #7 — Sprint 4: superfície e validação](https://github.com/arthurfp-code/SOC-unisul/issues/7)
- [Issues abertas do projeto](https://github.com/arthurfp-code/SOC-unisul/issues)
