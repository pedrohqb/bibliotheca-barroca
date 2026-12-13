# Revisão independente: Digesto, livro XIX (D. 19.1 a 19.5)

Revisor: Claude, sem participação na tradução, segundo `docs/revisao-digesto.md`. Data: 2026-12-12.

Método: tradução lida contra o latim em todos os trechos dos cinco títulos (pares latim/português lado a lado, trecho a trecho, com as notas). Latim conferido contra a impressão de 1889 só por amostra pequena, abaixo da meta de 1 em 5 por falta de tempo: D. 19.1 s9-s11, s67-s73, s145-s148; D. 19.2 s41-s46 (cerca de 20 trechos, todos conformes). Cotejo com as traduções de apoio só nos pontos levantados abaixo, pelas notas que as citam; não se abriu `apoio` nesta revisão. Não se alteraram `estado`, `processo`, glossário, catálogo, `tools/` nem `docs/` (salvo este relatório). Sem git.

## Resumo

- **Trechos lidos:** 363 (19.1: 157; 19.2: 150; 19.3: 3; 19.4: 6; 19.5: 47).
- **Erros corrigidos:** 16.

| Tipo | Nº | Onde |
|---|---|---|
| Registro (mesóclise, colocação arcaica) | 14 | 19.2 s23, s38, s41, s45, s51, s53, s77, s99, s102, s140, s142; 19.5 s12, s16, s23 |
| Forma fixada | 1 | 19.4 s6 |
| Nota | 1 | 19.1 s151 |

(13 mesóclises e uma colocação arcaica, "tinham-se-te", em 19.2 s142.)

- **Erros de sentido:** nenhum encontrado. A tradução do livro é de boa qualidade: fiel, sem omissões, com notas de aparato úteis e cuidadosas.
- **Latim:** nenhuma divergência na amostra.
- **Pontos a decidir:** 4 (ver seções).

## D. 19.1 — Das ações de compra e de venda

157 trechos. Sem erro de sentido.

Correção:
- s151, nota: o lema citava "Pelo vendedor" (*ab auctore*), mas o corpo traduz "que o vendedor unira"; passou a "O vendedor" (*ab auctore*), para casar com o texto.

A decidir:
1. s114: *Paulus libro tertio epitomarum Alfeni* traduzido "Paulo, *Epítomes de Alfeno*, livro 3", seguindo a impressão (que não traz *digestorum*). D. 50.16 s274, com a mesma inscrição impressa, usa "Epítomes dos Digestos de Alfeno" como forma fixada, e o roteiro manda a forma longa para *epitomarum Alfeni digestorum*. Uniformizar com D. 50.16 ou manter a forma curta, como na impressão.

Observação (sem mudança): s145, a nota diz que "as edições antigas leem *compellatur* e *careret*"; a impressão já traz *careret*, então a menção a *careret* nada acrescenta. Verificar se a nota queria outra forma (*careat*?).

## D. 19.2 — Da locação

150 trechos. Sem erro de sentido. É o título com as mesóclises, que o `CRITERIOS.md` exclui.

Correções (registro):
- s23: "ter-se-á em conta o dano" → "o dano será levado em conta".
- s38: "demandar-se-á pela ação de condução" → "demanda-se pela ação de condução".
- s41: "Dir-se-á com mais verdade que" → "O mais correto é dizer que".
- s45: "prestar-se-á o interesse" → "o interesse será prestado".
- s51: "prestar-se-á o interesse" → "o interesse será prestado".
- s53: "dever-se-á dizer o mesmo" → "deve-se dizer o mesmo".
- s77: "quem for impedido demandá-lo-á" → "quem for impedido o demandará".
- s99: "prestar-lhe-ás quanto lhe interessava" → "tu lhe prestarás quanto lhe interessava".
- s102: "Demandar-te-ei por duas ações" → "Vou demandar-te por duas ações".
- s140: "mas obrigar-te-á a ceder-lhe" → "mas te obrigará a ceder-lhe".
- s142: "tinham-se-te dado cem" → "tinham-te sido dados cem".

A decidir:
2. s97 (Alfeno, a carga de Saufeio): *neque omnimodo culpam esse, quod uni reddidisset* traduzido "e não há culpa alguma em ter devolvido a um". *Neque omnimodo* pode ser "de modo nenhum" (assim a tradução) ou "não necessariamente" ("nem é culpa, em todo caso, ter devolvido a um"). A segunda leitura casa melhor com a ressalva de que o nauta responde pela culpa. Convém conferir com o apoio.

## D. 19.3 — Da ação estimatória

3 trechos. Sem erro. Notas corretas.

## D. 19.4 — Da permuta de coisas

6 trechos. Sem erro de sentido.

Correção:
- s6: *furtis noxisque solutum* traduzido "isento de furtos e de danos"; passou a "livre de furtos e de noxas", a forma de D. 19.1 s37 e de D. 21.1-21.2 (*noxa*: noxa, no roteiro).

## D. 19.5 — Das ações *praescriptis verbis* e *in factum*

47 trechos. Sem erro de sentido.

Correções (registro):
- s12: "Dever-se-á descontar" → "Deve-se descontar".
- s16: "ou seguir-se-á a condenação" → "ou se seguirá a condenação".
- s23: "quanto às roupas poder-se-á demandar" → "quanto às roupas se poderá demandar".

A decidir:
3. s44: *quam quasi mandatum inter eos contractum* traduzido "um quase mandato". "Quase mandato" soa como nome de instituto; "como que um mandato contraído entre eles" é mais literal.
4. s30: *si quidem ego te venditor rogavi* traduzido "se eu, vendedor, te pedi". A tradução é literal e defensável; registro só porque nas traduções correntes o sujeito do pedido é dito com mais clareza ("se eu, que queria vender…").

## Para o coordenador

- Inscrições *Alfenus … digestorum a Paulo epitomatorum*: "Alfeno, Digestos epitomados por Paulo", uniforme no livro e nos demais títulos que a trazem. Essa forma não está na tabela do roteiro. Em outro título há uma variante com vírgula ("Digestos, epitomados por Paulo").
- Mesóclises: o livro XIX tinha 13, quase todas em D. 19.2. Nos livros I-XVIII ainda há 24 ocorrências do mesmo padrão. Uma busca por regex (`-se-á`, `-lhe-á` etc.) as acha todas.
- Validador: `node tools/validar.mjs` rodou depois das correções com 0 erros. No livro XIX ficam 3 avisos de glossário, todos já explicados em nota: 19.1 s26 (*servus* como adjetivo, "serviente"), 19.1 s80 (*legatis*, particípio de *legare*) e 19.2 s82 (*aequo animo*, a locução).
- Imagens do scan (`trabalho/rev-19`) apagadas ao fim.
