# Revisão do livro 43

Revisor: Claude, sem participação na tradução. Data: 2026-12-12. Tempo disponível: 18 minutos.

Método: varreduras mecânicas em todos os 33 títulos (D. 43.1 a 43.33): mesóclises e ênclises duplas, contrações arcaicas (*mo*, *to*, *lho*), "Basílicas", "autorização do tutor", "Pergaminos", inscrições com *Idem*, *socius*, nomes das obras nas inscrições, "há de" + infinitivo, calques conhecidos; e conferência, por script, de que `la/` e `pt/` têm os mesmos marcadores `@sN` e cabeçalhos intactos (todos os 33 conformes). Tradução lida contra o latim, trecho a trecho, nos títulos 43.1, 43.2, 43.3, 43.5, 43.6, 43.7, 43.9, 43.11, 43.12, 43.13, 43.16 (s1-s40), 43.17, 43.18, 43.24 (s1-s30), 43.26, 43.28, 43.29 (s1-s20), 43.30 e 43.31 (cerca de 370 trechos). Latim contra o scan de 1889: não conferido. Cotejo com apoio: só em D. 43.24 s22 (espanhol, inglês). Sem git; sem `validar.mjs`.

## Resumo

- **Títulos revistos contra o latim:** 19 de 33 (três deles só em parte).
- **Correções:** 8.

| Tipo | Nº | Onde |
|---|---|---|
| Sentido | 2 | 43.31 s2; 43.29 s11 |
| Latim | 0 | |
| Forma fixada | 1 | 43.30 s16 (inscrição de Venuleio) |
| Registro / gramática / grafia | 5 | 43.1 s10; 43.16 (lei 1 §40, linha 158); 43.18 s4; 43.26 s24; 43.29 s1 |
| Nota | 0 | |

- **Qualidade geral:** alta. Tradução fiel, com notas de aparato e de cotejo cuidadosas nos passos difíceis (43.13 s2, s10; 43.16 s30, s37 etc.). As varreduras mecânicas quase nada acharam: nenhuma mesóclise, nenhuma contração arcaica, nenhum *Idem* no português, nenhuma das formas proibidas.
- **Sem conferir por falta de tempo:** a tradução de 43.4, 43.8, 43.10, 43.14, 43.15, 43.16 (de s41 ao fim), 43.19, 43.20, 43.21, 43.22, 43.23, 43.24 (de s31 ao fim), 43.25, 43.27, 43.29 (de s21 ao fim), 43.32, 43.33; nesses títulos só valem as varreduras mecânicas. Latim contra o scan: nada.

**Incidente:** às 22:39 desta data, 113 arquivos de `obras/iustinianus-digesta/` (de vários livros, inclusive todos os de D. 43) foram regravados ao mesmo tempo por outro processo, o que desfez as correções já aplicadas neste livro. Reapliquei-as às 22:41 (mesmos scripts, em `scratchpad/r43/fix1.py` a `fix3.py`) e conferi que estão no arquivo. Às 22:41:52 os arquivos foram regravados de novo (114 arquivos), desfazendo outra vez as correções; reapliquei tudo às 22:43 (`fix1.py` a `fix4.py`). **O coordenador precisa verificar o que está regravando esses arquivos e, no fim, conferir se as 8 correções abaixo sobreviveram; se não, basta rodar de novo os quatro scripts de `scratchpad/r43/` (cada um tem `assert` e não duplica).**

## Formas e pontos gerais

- Obra de Venuleio *interdictorum libri*: o livro usa "Interditos" (13 vezes, e 16 no Digesto todo), em paralelo com "Ações" (*actionum*) e "Estipulações" (*stipulationum*); 43.30 trazia "Dos interditos", forma da tabela para *de interdictis*, que não é o título latino desta obra. Uniformizei para "Interditos". **A decidir pelo Pedro:** se a tabela do roteiro deve registrar "interdictorum (Venuleio) | Interditos"; o mesmo desvio existe fora do livro (D. 44.3, "Dos interditos", não alterado por estar fora do meu livro).
- Obra não tabelada: *Papiniani ἀστυνομικὸς μονόβιβλος* (43.10) → "Dos astínomos, livro único". Forma aceitável; registrar.
- *Socius* em 43.9 (sócio do locatário de lugar público): mantido "sócio" (sociedade de arrendatários, não condomínio).

## D. 43.1 — Dos interditos

**Corrigido**
- s10: "Nos interditos leva-se em conta os frutos" → "levam-se em conta os frutos" (concordância com o sujeito paciente).

**A decidir:** Nada.

## D. 43.2, 43.3, 43.5, 43.6, 43.7, 43.9, 43.11, 43.12, 43.13, 43.17, 43.28

**Corrigido:** Nada.

**A decidir**
- 43.17 s1 (fórmula do *uti possidetis*): "Proíbo que se faça violência para que não possuais, como possuís, as casas…" é fiel mas pesado; alternativa: "Assim como possuís, um em relação ao outro, nem pela força, nem às ocultas, nem a título precário, as casas de que se trata, proíbo que se faça violência para impedir que assim possuais". Questão de estilo, não de sentido.

## D. 43.16 — Da violência e da violência armada

Lido s1-s40.

**Corrigido**
- Linha 158 (lei 1 §40): "leva-se em conta os frutos" → "levam-se em conta os frutos" (concordância).

**A decidir:** Nada (as escolhas de s30, *ego* da Florentina, e s37 estão justificadas em nota).

## D. 43.18 — Da superfície

**Corrigido**
- s4: "nega-se-lhe a ação real" → "a ação real lhe é negada" (ênclise dupla).

**A decidir**
- s4: *ad tempus* vertido "por algum tempo"; o contraste com *non ad modicum tempus* sugere "por pouco tempo" / "por tempo determinado e breve". Mudança mínima, deixada ao Pedro.

## D. 43.24 — Do que se fez por violência ou às escondidas

Lido s1-s30.

**Corrigido:** Nada.

**A decidir**
- s22: *qui celandi animo habet eum, quem prohibiturum se intellexerit*: o português diz "retém consigo aquele que compreendeu que o iria proibir", como se houvesse detenção da pessoa. Outra leitura: "quem age com a intenção de ocultar a obra daquele que entendeu que o iria proibir" (*habere* = tratar, haver-se com). García del Corral é literal ("tiene al que"), sem decidir. Pedir conferência no Otto e no Hulot.
- s21: "não lhe notificou" → "não o notificou" (regência de *notificar*); registro, deixado ao Pedro.

## D. 43.26 — Do precário

**Corrigido**
- s24: "aliênei" → "alienei" (erro de grafia).

**A decidir:** Nada.

## D. 43.29 — Da exibição do homem livre

Lido s1-s20.

**Corrigido**
- s1: "que retens" → "que reténs" (grafia).
- s11: *non oportet praeiudicium fieri alienae cognitioni*: "prejulgamento a respeito do conhecimento alheio" → "prejulgamento à cognição alheia" (*cognitio* é a cognição de outro juízo, a causa de liberdade; forma fixada "cognição").

**A decidir:** Nada.

## D. 43.30 — Da exibição e condução dos filhos

**Corrigido**
- s16, inscrição de Venuleio: "*Venuleio, Dos interditos, livro 4.*" → "*Venuleio, Interditos, livro 4.*" (forma usada no resto do livro para *interdictorum*).

## D. 43.31 — Do interdito *utrubi*

**Corrigido**
- s2: *qui nec vi nec clam nec precario … possessionem habet* estava "tem a posse sem violência, às escondidas ou a título precário", que se lê como se a posse clandestina ou precária vencesse; → "tem a posse nem pela força, nem às ocultas, nem a título precário" (fórmula usada em 43.17, 43.18, 43.19).

**A decidir:** Nada.

## Demais títulos (43.4, 43.8, 43.10, 43.14, 43.15, 43.19-43.23, 43.25, 43.27, 43.32, 43.33)

Só varreduras mecânicas e conferência de marcadores; nada achado. Tradução não lida contra o latim.
