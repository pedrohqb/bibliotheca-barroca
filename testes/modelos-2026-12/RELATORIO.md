# Teste de modelos: Opus, Sonnet e Haiku na primeira versão da tradução

Pedido do Pedro, 2026-12-01: ver se modelos mais baratos (Sonnet e Haiku) perdem qualidade na tradução, em comparação com o Opus, que faz a produção.

## Como foi feito

- **Amostra:** quatro capítulos já debatidos, cerca de 4.300 palavras de latim e 46 trechos. C1 = *Augustinus* `t2-lp-03` e C2 = `t2-lp-09` (teologia); C3 = Oñate `t1-d001-s01` e C4 = `t1-d001-s03` (direito).
- **Tradução:** cada modelo (Claude Opus 5.5, Sonnet 5.5 e Haiku 5.5) traduziu os quatro do latim com o mesmo roteiro (`ROTEIRO.md`), os critérios do projeto e o glossário da obra, sem acesso às traduções existentes nem aos debates. Só a primeira versão; não houve debate.
- **Conferência mecânica:** `conferir.mjs` (trechos alinhados, termos fora do glossário, mesóclises, notas, tamanho).
- **Avaliação às cegas:** Claude Fable 5.2, que não é nenhum dos concorrentes, um avaliador por capítulo (`JUIZ.md`), com as versões embaralhadas em X, Y e Z (`mapa.json`, revelado só no fim). Ele contou erros graves e materiais pelos critérios do debate, comparando cada versão com o latim; a versão debatida do projeto foi dada como apoio, não como gabarito.

## Resultado

| | Opus | Sonnet | Haiku |
|---|---|---|---|
| Nota geral (soma de 4 capítulos, máx. 40) | **35** | 27 | 21 |
| Erros graves | 0 | 0 | 0 |
| Erros materiais | **2** | 9 | 23 |
| Problemas menores (estilo) | 16 | 36 | 47 |
| Fidelidade / registro / glossário (soma, máx. 20 cada) | 19 / 18 / 20 | 15 / 14 / 16 | 12 / 13 / 15 |
| Melhor versão do capítulo | 4 de 4 | 0 | 0 |
| Pior versão do capítulo | 0 | 1 | 3 |

Por capítulo (nota geral e erros materiais):

| | Opus | Sonnet | Haiku |
|---|---|---|---|
| C1, *Augustinus* | 8 (2) | 7 (2) | 5 (7) |
| C2, *Augustinus* | 9 (0) | 6 (2) | 7 (2) |
| C3, Oñate | 9 (0) | 7 (2) | 5 (6) |
| C4, Oñate | 9 (0) | 7 (3) | 4 (8) |

Na parte mecânica os três se saíram bem: todos os trechos alinhados, nenhuma mesóclise, desvios de glossário raros (Opus 1, Sonnet 3, Haiku 4, em 137 usos). O Opus anotou mais (63 notas, contra 19 do Sonnet e 35 do Haiku).

## Leitura

- **Haiku perde qualidade de forma clara:** cerca de 5 erros materiais por mil palavras de latim, concentrados na sintaxe difícil (relativas e ablativos ligados ao termo errado, *probanda* lido como "provar" em vez de "aprovar", remissão omitida, acréscimo no corpo do texto). A prosa é fluente, o que torna os erros mais difíceis de ver.
- **Sonnet fica no meio:** cerca de 2 erros materiais por mil palavras, sem erro grave; erra antecedentes e omite partículas (*semper*), e uma vez pôs em nota uma informação falsa sobre Agostinho. Anota pouco.
- **Opus foi a melhor versão nos quatro capítulos**, com 2 erros materiais no total (um deles uma emenda declarada em nota).

## Limites do teste

- Amostra pequena (4 capítulos) e um só avaliador por capítulo; a diferença entre Opus e Haiku é grande o bastante para não depender disso, a entre Opus e Sonnet é menos firme.
- O glossário do *Augustinus* (213 entradas) esbarrou no limite de leitura do plugin do escritório: o Haiku fez C1 e C2 com um recorte autorizado pelo Pedro (os 16 termos usados nesses capítulos); o Sonnet leu o glossário pelo terminal, só com parte das notas; o Opus leu o glossário. O efeito na contagem é pequeno (os termos do recorte são os mesmos).
- Mediu-se só a primeira versão. Não se sabe quantos dos erros do Sonnet o debate corrigiria; isso pediria um segundo teste (Sonnet + debate contra Opus + debate).
- O custo não foi medido em dinheiro. Tokens consumidos nas traduções: Opus cerca de 162 mil, Sonnet 139 mil, Haiku 274 mil (contando a segunda rodada, de C1 e C2); a economia vem do preço por token de cada modelo, não de usar menos tokens.

## Arquivos

`entrada/` (latim e glossários), `saida/<modelo>/` (as traduções), `avaliacao/entrada/` (o que o avaliador recebeu), `avaliacao/Cn.json` (avaliação de cada capítulo, com cada erro citado), `mapa.json` (letra → modelo), `mecanica.json`, `conferir.mjs`, `preparar-avaliacao.mjs`, `ROTEIRO.md`, `JUIZ.md`.
