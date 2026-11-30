# Guia visual — SOC-unisul

**Projeto:** SOC-unisul
**Etapa:** Sprint 4 — Superfície
**Onde está o código:** `04-superficie/prototipo/` (CSS em `app.css`)

## 1. Paleta

| Nome | Hex | Uso |
| --- | --- | --- |
| Fundo | `#f1f2f4` | Fundo das páginas |
| Superfície | `#ffffff` | Cartões, tabelas, formulários |
| Tinta | `#1b1b18` | Texto principal e cabeçalho |
| Tinta média | `#55534c` | Texto secundário e rótulos auxiliares |
| Linha | `#d9d7ce` | Bordas e divisórias |
| Acento | `#14453d` | Links, botão primário, marca |
| Alta | `#a4261c` | Etiqueta e barra de severidade Alta |
| Média | `#8a5a00` | Etiqueta de severidade Média e estado Em análise |
| Baixa | `#4f5a63` | Etiqueta de severidade Baixa |
| Resolvido | `#1e6b3a` | Estado Resolvido |
| Foco | `#0b5fcc` | Anel de foco por teclado (3 px) |

Contraste conferido: texto de corpo `#1b1b18` sobre `#f1f2f4` = 15,4:1; texto sobre etiqueta Alta = 6,9:1; ambos acima do mínimo da WCAG 2.2 (4,5:1). O acento `#14453d` sobre branco = 10,9:1.

Nenhum estado é comunicado só por cor: toda etiqueta traz a palavra (Alta, Aberto, Em análise…), e as barras da distribuição mostram o número ao lado.

## 2. Tipografia

| Papel | Família | Tamanho |
| --- | --- | --- |
| Títulos | Georgia, serif | 30 px (h1), 20 px (h2) |
| Corpo e controles | system-ui, Segoe UI, Arial | 15 px |
| Dados, IDs, horários | ui-monospace, Consolas | 12–14 px |
| Rótulos de seção | monoespaçada, caixa alta, 1 px de entrelinha | 12 px |

Motivo da divisão: serifa dá voz editorial aos títulos sem parecer relatório genérico; a sans mantém os controles familiares; a mono alinha identificadores e horários em coluna.

## 3. Espaçamento e layout

- Escala usada: 4, 8, 10, 14, 18, 22, 28, 34 px.
- Página com no máximo 1060 px, respiro de 24 px nas laterais.
- Cabeçalho escuro de 56 px com navegação simples (Visão geral, Alertas, UI Kit).
- Cartões de indicador em grade responsiva (mínimo 200 px por coluna).

## 4. Ícones e símbolos

Sem biblioteca externa: apenas os caracteres do próprio sistema — `←` para retorno, `✕` para remover filtro, seta de texto "ver lista" no rodapé do indicador. Nenhum emoji no interface.

## 5. Padrões de interação

| Situação | Comportamento |
| --- | --- |
| Foco por teclado | Anel azul de 3 px, visível em todos os elementos interativos |
| Hover de link de indicador | Borda superior vira acento e fundo clareia levemente |
| Chip de filtro | Botão: remove só aquele filtro e recarrega a lista |
| Aplicar filtro | Atualiza a URL (`?sev=Alta&est=Aberto`), a lista recarrega em 600 ms com estado de carregamento |
| Erro de consulta | Mensagem no lugar da tabela, com "Tentar mesmo" e filtros preservados |
| Lista vazia | Mensagem cita os filtros ativos e oferece "Limpar filtros" |
| Ação simulada | Confirmação fixa embaixo com "Desfazer", some em 5 segundos |
| Movimento | Animação do esqueleto desligada em `prefers-reduced-motion` |

## 6. Responsividade

- Abaixo de 720 px: campos dos filtros empilham, a ficha do detalhe vira bloco, colunas de estado e origem saem da tabela antes das colunas principais.
- Testado por inspeção em 360 px e 1280 px. Com participante real ainda não foi — registrado como pendência no teste de usabilidade.

## 7. Estados de sistema

Carregamento (esqueleto com texto), erro com nova tentativa, vazio com limpeza, sucesso com contagem. Todos descritos em `04-superficie/ui-kit.html`, seção 6.

## Fontes

1. W3C WAI. WCAG 2.2 — Understanding Success Criterion 1.4.3: Contrast (Minimum).
   https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
2. Componentes e estados: `04-superficie/ui-kit.html`
3. Teste que originou os ajustes: `evidencias/teste-usabilidade-2026-11-26.md`
