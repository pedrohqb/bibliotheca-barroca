# Revisão do livro 35

Revisor: Claude, sem participação na tradução, segundo o roteiro comum dos livros XX a L. Data: 2026-12-12. Tempo: 18 minutos.

## Resumo

- **Títulos revistos:** D. 35.1, 35.2, 35.3.
- **Trechos lidos contra o latim:** 194 de 441. D. 35.3 inteiro (s1-s37, 37 trechos); D. 35.2 s1-s105 (105 de 209); D. 35.1 s1-s50 e s126 e s157 (52 de 195). Os outros 247 trechos (D. 35.1 s51-s195, salvo s126 e s157; D. 35.2 s106-s209) **não foram lidos contra o latim**: neles só rodaram as varreduras mecânicas.
- **Varreduras mecânicas (nos três títulos inteiros):** mesóclises e ênclises duplas (nenhuma); contrações *mo/to/lho* (1); "Basílicas", "Pergaminos", "autorização do tutor" (nenhum); inscrição `*Idem` (nenhuma); nomes de juristas (2 inscrições com "Escévola"); *socius* (D. 35.2 s147, lei de Ulpiano *ad legem Iuliam et Papiam*: "sócios", com *societas* no texto, correto); "há de" (5 casos, 1 reescrito).
- **Marcadores `@sN`:** os mesmos em `la/` e `pt/` nos três títulos (195, 209, 37). Cabeçalhos intactos.
- **Correções: 10.**

| Tipo | Nº | Onde |
|---|---|---|
| Sentido | 6 | 35.1 s12; 35.2 s38, s46, s82; 35.3 s8, s36 |
| Latim | 0 | — |
| Forma fixada | 3 | 35.2 s57, s59 (inscrições de Cévola) e nota de s59 |
| Registro | 2 | 35.1 s126 ("há de"), s157 ("to") |
| Nota | 0 | — |

(As três de forma fixada são o mesmo erro: "Escévola" por "Cévola".)

- **Sem conferir por falta de tempo:** a maior parte de D. 35.1 e de D. 35.2 (ver acima); latim contra o scan de 1889 (nenhuma amostra); cotejo de controle com as traduções de apoio (nenhum).

## Incidente

Às 22:38:15 os três arquivos `pt/d35-0*.md` voltaram, todos no mesmo segundo, ao estado anterior às minhas correções (tamanhos originais), junto com dezenas de outros arquivos de `pt/` regravados nos mesmos segundos; nesse momento havia mais de dez `node tools/validar.mjs` rodando. Não fui eu (não usei git nem o validador). Reapliquei as correções uma vez, por script idempotente (`scratchpad/r35/fix2.py`); o coordenador deve conferir que elas permaneceram.

## D. 35.1

### Corrigido
- s12 (35.1.6.1): "essas condições, postas no testamento como se fossem impossíveis, se têm por não escritas" → "essas condições postas no testamento se têm por não escritas, como se fossem impossíveis". *Quasi impossibiles* qualifica o tratamento das condições (Sabino e Cássio as tratam como impossíveis), não o modo como o testador as pôs.
- s126 (35.1.71.3): "quase se há de entender que o próprio Tício é o legatário" → "pode-se quase entender que…" (*prope est, ut*; registro).
- s157 (Cévola, *Respostas* 3): "‘quando eles to pedirem’" → "‘quando eles te pedirem’" (contração arcaica; *cum illi a te petierint*).

### A decidir
Nada.

## D. 35.2

### Corrigido
- s57 e s59, inscrições de Cévola, *Questões* 3 e 6: "Escévola" → "Cévola" (forma fixada do brief); idem na nota de s59 ("o mesmo Escévola" → "o mesmo Cévola"). A nota mantém "Scaevola" entre aspas porque cita a fonte digital.
- s46 (35.2.14.2): *Falcidia non uti convenit* — "Convém que o substituto … não use da Falcídia" → "Está assente que o substituto … não usa da Falcídia". *Convenit* aqui é "está assente" (opinião firmada), não "é conveniente".
- s82 (35.2.30.pr): *debitorum facta peiora nomina* — "os créditos que se tornaram piores por culpa dos devedores" → "… pela situação dos devedores". "Por culpa" não está no latim, e a culpa do devedor não importa ao argumento (o que importa é a do legatário).
- s38 (35.2.11.5): "o que foi deixado pelo pupilo" → "o que foi deixado a cargo do pupilo". *A pupillo relicta* são legados impostos ao pupilo, não deixados por ele.

### A decidir
- s9 (35.2.1.8): *quod dixi ‘in continenti’ ita accipiendum cum aliquo spatio* — vertido "deve ser entendido como 'com algum intervalo'". Leitura alternativa, mais clara: "deve ser entendido com alguma margem de tempo" (isto é, "imediatamente" admite um breve intervalo). Não alterei.

## D. 35.3

### Corrigido
- s8 (35.3.1.7): *si pure et sub condicione legata fuerint ne exsistente condicione lex Falcidia locum habeat* — "para que, verificada a condição, a Lei Falcídia não tenha lugar" → "se houver o risco de que, verificada a condição, a Lei Falcídia tenha lugar". O *ne* exprime o receio (o caso em que se exige a caução), e a tradução invertia o sentido, apresentando-o como finalidade negativa.
- s36 (35.3.8): *constaret autem de fideicommisso* — "mas constasse do fideicomisso" → "mas o fideicomisso fosse incontestável". "Constar do fideicomisso" dizia que algo estava escrito no fideicomisso; o latim diz que o fideicomisso em si era certo.

### A decidir
- s33 (35.3.5): *sufficiet autem dici nihil eius fidei commissum esse* — "Bastará, porém, dizer que nada foi confiado à sua fidelidade". A frase é obscura no latim (há quem a entenda como objeção do próprio Marcelo: a estipulação bastaria se se considerar que nada foi confiado ao legatário). Valeria conferir com Otto e Scott.
