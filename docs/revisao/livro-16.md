# Revisão independente: Digesto, livro XVI (D. 16.1 a 16.3)

Revisor: Claude, sem participação na tradução, segundo `docs/revisao-digesto.md`. Data: 2026-12-12. Não foram alterados `estado`, `processo`, glossário, catálogo, `tools/` nem `docs/` (salvo este relatório).

Método: tradução lida contra o latim em todos os trechos; latim conferido contra a impressão de 1889 (Krueger) por amostragem (pelo menos um trecho em cada cinco, por colunas inteiras); cotejo de controle com as traduções de apoio nos pontos suspeitos.

## Resumo

- **Trechos lidos:** 209 (D. 16.1: 80; D. 16.2: 31; D. 16.3: 98), todos contra o latim.
- **Latim conferido na impressão:** cerca de 56 trechos (mais de 1 em 4), sem nenhuma divergência; o grego de D. 16.1 s7 consta só da nota e o de D. 16.3 s87 confere com a impressão.
- **Erros corrigidos:** 10, todos em D. 16.1.

| Tipo | Nº | Onde |
|---|---|---|
| Sentido (acréscimo) | 1 | 16.1 s15 |
| Forma fixada | 6 | 16.1 s1 (nota, 2 termos), s14, s56 (corpo e nota), s63 |
| Ortografia | 2 | 16.1 s1, s5 ("pleníssimo") |
| Nota | 1 | 16.1 s18 |

- **Pontos a decidir:** 5 (16.1 s47; 16.3 s38, s70, s95; uniformidade de *fideiubere* em D. 14.3).
- **Observação de processo:** a pasta de rascunho (`scratchpad`) é compartilhada com outros revisores que trabalham em paralelo; um script meu (`fix.py`) foi sobrescrito por outro com correções do livro XV. Ao rodá-lo por engano, ele parou na primeira asserção (correção já aplicada) antes de gravar qualquer arquivo; não houve dano. Passei a usar nomes próprios (`rev16/`). Convém dar a cada revisor a sua subpasta.
- **Validador:** `node tools/validar.mjs` com 0 erros; no livro XVI, um só aviso (D. 16.1 s57, *ius* em *in iure*, "perante o magistrado"), já explicado em nota.
- Imagens do scan apagadas (`trabalho/rev-16`).

## D. 16.1 — Do senatus-consulto Veleiano

Trechos: 80, todos lidos contra o latim. Latim conferido na impressão nas colunas de s18-s24, s52-s56 e s66-s70 (cerca de 20 trechos): sem divergência.

Correções:

| Trecho | Antes | Depois | Motivo |
|---|---|---|---|
| s1, s5 | "de modo plenissimo" | "de modo pleníssimo" | ortografia (acento) |
| s1 (nota) | *expromittere*, "expromitir"; *fideiubere*, "afiançar" | "prometer como expromitente"; "fazer-se fiador" | forma fixada (brief: *expromittere*; livros XIV-XV: *fideiubere*) |
| s14 | "que tenham afiançado pelo defensor" | "que se tenham feito fiadores pelo defensor" | forma fixada (*fideiubere*) |
| s63 | "se afiançou por ele" | "se se fez fiadora por ele" | forma fixada (*fideiubere*) |
| s56 (corpo e nota) | "o expromita … se ela o expromitir"; "ao expromitir" | "o prometa como expromitente … se ela o prometer como expromitente"; "ao prometer como expromitente" | forma fixada (*expromittere*) |
| s15 | "ignorância de um fato seu" | "ignorância do fato" | acréscimo: o latim (*facti … ignorationem*) não tem "seu", que sugeria fato do próprio fiador; Otto, Schilling e Sintenis: "Nichtwissen der Thatsache" |
| s18 (nota) | "pela dívida de Primo (a Segundo devida por ela)" | "pela dívida de Primo (ela, por sua vez, já devia a Primo pela primeira intercessão)" | nota: o parêntese dizia que ela devia a Segundo, o que não está no caso |

A decidir:
- s47 *apud eundem pro eo ipso*: "perante alguém pelo próprio" é seco e quase obscuro (Otto, Schilling e Sintenis: "bei einem und demselben für ihn selbst"); proposta: "perante alguém em favor dessa mesma pessoa".
- Uniformidade no corpus: D. 14.3 (s. com *fideiussit*) usa "afiançou", contra a forma fixada "fazer-se fiador"; aqui apliquei a forma do roteiro.

## D. 16.2 — Das compensações

Trechos: 31, todos lidos contra o latim. Latim conferido na impressão em s4-s11 e s20-s27 (16 trechos): sem divergência. Remissões internas das notas (D. 16.2.10, 17, 20, 21) conferidas com as referências do latim.

Correções: nenhuma.

A decidir: nada de relevo.

## D. 16.3 — Da ação de depósito e da contrária

Trechos: 98, todos lidos contra o latim. Latim conferido na impressão em s5-s11, s52-s56, s83-s88 (com o grego de s87, acentos e espíritos incluídos), cerca de 20 trechos: sem divergência. Remissões internas das notas (lei 1.8, 1.26, 1.47, 5.pr, 6, 17.1, 32) conferidas com as referências do latim.

Correções: nenhuma. A tradução é cuidadosa; as notas sobre leituras do aparato e divergências das traduções de apoio são pertinentes.

A decidir:
- s38 *non esse cogendum a praetore iudicium suscipere*: "ele não deve ser coagido" deixa vago o sujeito (o depositário); poderia ser "o depositário não deve ser coagido".
- s95 *mihi reddenda sunt, quo facto scelestissimo adempta sunt*: "a mim, a quem foi tirado" segue de fato a conjectura *cui* (Brencmann) que a nota registra; à letra da impressão seria "a mim, já que por um ato tão criminoso me foi tirado". Diferença mínima de sentido.
- s70 *cautela idonea*: "cautela idônea" está certo à letra (*cautela*, não *cautio*), mas o coordenador pode preferir "caução idônea" por uniformidade.
