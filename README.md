# Cancelamento de contratos Barter

Item de catálogo que busca contratos de compra e venda no ERP e cancela vários em uma única solicitação.

**Área:** Catálogo e widgets

![Protótipo](tela.png)

## Problema
O cancelamento exigia identificar contratos do ERP e informar volume, multa e motivo de cada um, com risco de digitação errada.

## Solução
- Widgets de busca múltipla que consultam o ERP em tempo real por número, pessoa ou safra
- Contrato de venda vinculado é adicionado automaticamente no tipo "Compra e Venda"
- Validação do volume (nunca acima do contratado), motivo obrigatório e totalizadores
- Gravação em Multi-Row Variable Set e tarefas geradas por Flow para a área responsável

## Como funciona
```mermaid
flowchart LR
  U[Solicitante] --> W[Widget de contratos]
  W --> R[Scripted REST] --> M[MID Server] --> E[(ERP)]
  W --> V[MRVS] --> S{onSubmit válido?}
  S -- sim --> F[Flow: tarefas da área]
```

## Tecnologias
Service Portal widgets · Scripted REST API · MID Server · Catalog Client Scripts · MRVS · Flow Designer

## Neste repositório
- `prototipo.html`: protótipo navegável no navegador (baixe e abra)
- `vinculo-contratos.js`: trecho resumido da técnica

> Projeto desenvolvido na Agro Amazônia. Telas recriadas para portfólio no padrão visual do ConectAA, com dados fictícios; trechos de código, quando há, foram reescritos e resumidos e não são o código de produção.
