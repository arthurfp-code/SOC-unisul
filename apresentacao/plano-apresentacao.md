# Plano da apresentação final — 10 minutos

**Projeto:** SOC-unisul
**Equipe:** Rafael, Matheus, Juan e Arthur
**Formato:** demonstração do fluxo em navegador + explicação das decisões. Não é leitura de slide.

## Roteiro por tempo

| Tempo | Quem | O que fala | O que aparece |
| --- | --- | --- | --- |
| 0:00–1:00 | Arthur | Nome do projeto, problema central ("muitos alertas sem hierarquia dificulta a triagem") e público (analistas de segurança, personas Camila e Diego) | Abertura com a visão geral do protótipo |
| 1:00–3:00 | Matheus | Pesquisa: Wazuh e Sentinel, o que pegamos (separar indicador de lista, passar de visão geral a detalhe) e o que deixamos de fora; requisitos essenciais RF01–RF07 e RF10 | Documento da Sprint 1 aberto na análise de similares |
| 3:00–5:00 | Juan | Arquitetura: mapa de navegação de três telas, rótulos de severidade e estado, o fluxo prioritário e os estados previstos | Mapa e diagrama da Sprint 2 |
| 5:00–8:00 | Rafael | Demonstração ao vivo do protótipo: indicador → lista filtrada (Alta + Aberto) → detalhe com ativo e horário → retorno com filtros preservados; mostrar estados de carregamento, erro e vazio na barra de demonstração | Protótipo em `04-superficie/prototipo/` |
| 8:00–9:00 | Matheus | Teste de 26/11: tarefa, os dois participantes, duas dificuldades principais (período do indicador, legenda de estados) e o que mudou depois | `evidencias/teste-usabilidade-2026-11-26.md` |
| 9:00–10:00 | Todos (15 s cada) | Evolução no GitHub: uma sprint por pessoa, evidência de commit e revisão; encerramento | Histórico de commits e issues fechadas |

## Perguntas que podem cair e onde responder

| Pergunta | Resposta curta | Onde está |
| --- | --- | --- |
| Por que sem backend? | A UC cobra processo de design; implementação integral não é exigida | README, seção "Sobre o projeto" |
| Como sabem que o filtro funciona? | Filtros na URL, chips removíveis, contagem por `aria-live` | Síntese, decisão 1 |
| O que o teste mudou de verdade? | Indicador virou link, período unificado, legenda de estados, chip acessível | Registro do teste, tabela de melhorias |
| Acessibilidade? | Contraste 15,5:1, foco visível, estado sempre com palavra, sem emoji | Guia visual |
| Quem fez o quê? | Tabela executor/revisor por issue, commits na mesma conta | contribuicoes-equipe.md |

## Combinações de última hora

- Se o navegador não abrir o protótipo por caminho de rede, usar `file://` direto: não depende de servidor.
- Barra de demonstração de estados fica no fim da página **Alertas** — não procurar em menu.
- Dados são fictícios: se perguntarem de onde vieram, responder "gerados pela equipe para demonstração", conforme RC01.
