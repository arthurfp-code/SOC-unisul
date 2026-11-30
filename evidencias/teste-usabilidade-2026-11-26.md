# Teste de usabilidade — 26/11/2026

**Projeto:** SOC-unisul
**Etapa:** Sprint 4 — Superfície e validação
**Tarefa testada:** "Encontre um alerta de alta severidade que ainda esteja aberto e consulte qual ativo foi afetado e quando o evento ocorreu."
**Como foi aplicado:** o participante recebeu a tarefa escrita e o endereço do protótipo, sem nenhuma instrução sobre onde clicar. O moderador não orientou em nenhum momento.

## Participantes

Código e contexto, sem nome, contato ou imagem — os dois são externos à equipe e autorizaram a participação por escrito, com dados fictícios em todo o protótipo.

| Código | Contexto | Uso de computador | Conhecia a ferramenta |
| --- | --- | --- | --- |
| P1 | Técnico de suporte, 28 anos, atende chamados todos os dias | Alto, interfaces administrativas rotineiramente | Não |
| P2 | Estudante de redes, 22 anos, estágio em infraestrutura | Médio, pouca experiência com painéis de monitoramento | Não |

## Registro por participante

### P1

- **Concluiu sem ajuda:** Sim, em cerca de 1 minuto e 20 segundos.
- **Caminho observado:** visão geral → indicador "Alta severidade" → lista → chip de filtro → registro ALT-0001 → leitura do ativo e do horário → voltou para a lista.
- **Obstáculos:**
  - Clicou duas vezes no número do indicador "Alta severidade" esperando que ele abrisse a lista. Só percebeu que a caixa inteira era um link depois de passar o mouse por ela.
  - Hesitou 8 segundos diante do chip "Severidade: Alta": não sabia se o "✕" removia o filtro ou limparia tudo.
  - Sem outras dúvidas. Não errou o caminho.

### P2

- **Concluiu sem ajuda:** Parcialmente, em cerca de 2 minutos.
- **Caminho observado:** visão geral → leu os indicadores → botão "Alertas" → aplicou filtros → abriu ALT-0001 → leu o ativo.
- **Obstáculos:**
  - Antes de dizer o horário do evento, perguntou: "esse 14 do card é de hoje?". Não conectou o período do indicador com o período da lista.
  - Ao ver a coluna Estado, perguntou o que significava "Em análise". Leu a palavra, mas não tinha referência.
  - Não achou a pesquisa no primeiro olhar; os três campos numa mesma linha confundiram a ordem de leitura.
- **Conclusão da tarefa:** conseguiu o ativo e o horário depois de reler a página, sem ajuda do moderador.

## Melhorias incorporadas

| Observação | Participante | Melhoria | Onde está no protótipo |
| --- | --- | --- | --- |
| Número do indicador não parecia clicável | P1 | Caixa do indicador virou link de verdade, com rodapé "ver lista" e foco visível | `prototipo/index.html` — blocos de indicador |
| "✕" do chip ambíguo | P1 | Chip com rótulo acessível "Remover filtro: …" e alvo de clique maior | `prototipo/app.js` — montarChips |
| Período do indicador desconectado da lista | P2 | Mesmo período ("08/11 a 12/11/2026") no indicador, na distribuição e no rodapé da lista | `prototipo/index.html` e `prototipo/alertas.html` |
| "Em análise" sem explicação | P2 | Legenda fixa acima da tabela com os três estados por extenso | `prototipo/alertas.html` — legenda-estados |
| Campos de filtro em linha única difíceis de ler | P2 | Campo de pesquisa primeiro, com rótulo próprio, e legend no grupo de filtros | `prototipo/alertas.html` — fieldset |

## O que continua pendente

- Repetir a tarefa com um terceiro participante depois da apresentação, se o professor solicitar.
- Ajuste de layout em tela de celular com participante real ainda não foi feito: a responsividade foi conferida por inspeção, não por teste.

## Referências de registro

- [Cenários e estados — tarefa de teste preparada](../02-estrutura/cenarios-e-estados.md)
- [Avaliação exploratória da Sprint 3](../03-esqueleto/avaliacao-exploratoria.md)
- [Protótipo de alta fidelidade](../04-superficie/prototipo/index.html)
