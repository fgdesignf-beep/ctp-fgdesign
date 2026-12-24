---
name: carrossel-fg
description: Cria carrosséis, posts e stories da FG Design e dos clientes dela, da copy ao PNG e PDF vetorial. Use quando pedirem arte, carrossel, post, story ou criativo.
---
# Carrossel FG

1. **Leia a base** em `dados/`: marca-fg, linguagens, estruturas-copy, clientes, pautas-fg. Para cliente com `cores` ou `logo` vazios, peça o material. Nunca use a identidade da FG em peça de cliente.
2. **Copy primeiro.** Uma ideia por lâmina, título de até 6 palavras, português falado. Não invente número, depoimento, preço nem resultado.
3. **Escolha a linguagem** pela pauta. Não repita a mesma em dois posts seguidos. Cada lâmina tem um só elemento dominante e muda de fundo ou de escala em relação à anterior.
4. **Monte** `artes/NN-nome/index.html` com `.slide` (1080x1350) ou `.slide.story` (1080x1920), partindo do exemplo indicado na linguagem. Logo: `<fg-simbolo cor="metal">` e `<fg-logo>`.
5. **Gere:** `node .claude/skills/carrossel-fg/scripts/gerar.js artes/NN-nome` (requer Playwright). Resolva todo AVISO.
6. **Olhe cada PNG.** O validador não vê cor, imagem cortada nem composição fraca. Depois atualize `pautas-fg.json`.

## Regras visuais
- Margem de 80 px; texto nunca menor que 38 px. No story, deixe livres 250 px no topo e 340 px na base.
- Título em Rajdhani 700, entrelinha de .92 ou mais, para os acentos não encostarem.
- Texto sobre verde é sempre preto. Metal só em um elemento, nunca atrás de texto corrido.
- Raio de canto de 14 px, como no símbolo. Sem brilho, sombra difusa ou ícone decorativo.
- Última lâmina: um pedido só, com palavra-chave para o direct.
