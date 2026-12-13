# Revisão do livro 48

Revisor: Claude, sem participação na tradução, segundo o roteiro comum dos livros XX a L. Data: 2026-12-12. Limite: 18 minutos.

## Resumo

- **Títulos com tradução lida contra o latim, trecho a trecho:** D. 48.1, 48.6, 48.7, 48.9, 48.11, 48.12, 48.14, 48.15, 48.17, 48.21, 48.23, 48.24 (12 de 24 títulos; cerca de 150 trechos).
- **Varreduras mecânicas (todos os 24 títulos):** mesóclises e ênclises duplas (nenhuma); contrações arcaicas (nenhuma); "Basílicas" (1); "autorização do tutor", "Pergaminos" (nenhum); inscrições com "O mesmo"/*Idem* (6); nomes de juristas e obras nas inscrições contra a tabela do brief (4 "Macer"); *socius* (2 ocorrências, ver a decidir); "há de" (1); calques do tipo "se diz ter" (3, ver a decidir).
- **Correções: 15.**

| Tipo | Nº | Onde |
|---|---|---|
| Sentido | 1 | 48.17 s5 |
| Latim | 0 | — |
| Forma fixada | 13 | 48.5 (2), 48.19 (3), 48.20 (2), 48.22 (3), 48.23 (3: inscrição e *servitus poenae* no corpo e na nota) |
| Registro | 1 | 48.19 |
| Nota | 0 | (a correção de "Basílicas" em nota está contada em forma fixada) |

- **Sem conferir por falta de tempo (dito com franqueza):** a tradução de D. 48.2, 48.3, 48.4, 48.5 (o maior título, 77 KB), 48.8, 48.10, 48.13, 48.16, 48.18, 48.19, 48.20 e 48.22 não foi lida contra o latim, salvo as inscrições e os pontos tocados pelas varreduras. Latim contra o scan de 1889: não feito. Cotejo de controle: não feito.
- **Atenção (correções fora do arquivo):** as correções foram aplicadas duas vezes e duas vezes desfeitas por outro processo (às 22:39:25 e 22:41:52, relógio da máquina), aparentemente uma sessão paralela que faz `git stash` no repositório. Para não criar conflito com um eventual `git stash pop`, não as reapliquei uma terceira vez. Elas estão nos scripts `/tmp/claude-1000/s/399931500449/scratchpad/r48/fix1.py` e `fix2.py` (cada substituição com `count == 1`), que podem ser reexecutados com `python3 -I` sobre a árvore atual; talvez também estejam no stash criado por essa sessão.
- Conferido por script: `la/` e `pt/` de todos os títulos lidos têm os mesmos marcadores `@sN`; cabeçalhos não tocados.

## Inscrições e formas fixadas (varredura em todo o livro)

**Corrigido**
- 48.5 s80 (*Macer libro primo de publicis iudiciis*, "ou antes de se ter começado a agir"): "Macer" → "Emílio Macro" (brief; o resto do livro já usa "Emílio Macro" para *Macer*).
- 48.19 s48, s55, s57 (três leis de *Macer*: *de publicis iudiciis* 2, *de officio praesidis* 2, *de re militari* 2): "Macer" → "Emílio Macro".
- 48.20 s5 (*Idem libro sexto de cognitionibus*): "O mesmo" → "Calístrato".
- 48.20 s10 (*Idem libro decimo de officio proconsulis*, rescrito a Aquílio Brádua): "O mesmo" → "Ulpiano" (lei anterior de Ulpiano; a nota já o dizia).
- 48.22 s5 (*Idem libro primo regularum*, "O exílio é de três espécies"): "O mesmo" → "Marciano".
- 48.22 s9 (*Idem libro decimo de officio proconsulis*, "Há duas espécies de relegados"): "O mesmo" → "Ulpiano".
- 48.22 s44 (*Idem libro .....*, Ulpiano Damasceno): "O mesmo" → "Marciano".
- 48.23 s3 (*Idem libro quinto opinionum*): "O mesmo" → "Ulpiano".
- 48.5 s8, nota sobre *Gorgus*: "nas Basílicas" → "nos Basílicos".

**A decidir**
- "Assuntos militares" (*de re militari*, 48.19) e "Comentários ao edito do pretor" (*ad edictum praetoris*, 48.1 s2) não estão na tabela do brief; as formas parecem boas, mas convém fixá-las.
- Inscrições truncadas ("*Marciano, livro ….*", 48.20 e 48.22) reproduzem o *libro ......* da impressão; ficam.

## D. 48.1 — Dos juízos públicos

**Corrigido** Nada.

**A decidir**
- s2 *per has enim poenas eximitur caput de civitate*: "retira-se da cidade a cabeça" (literal) ou "a pessoa perde o estado de cidadão" (com nota sobre *caput*).

## D. 48.5 — Sobre a Lei Júlia para a repressão dos adultérios

Só as inscrições e a nota acima. Tradução não lida.

**A decidir**
- s117 (*in servitute eius fuisse*, escravo de que o réu tinha o usufruto): "esteve em servidão a ele" ou "esteve em escravidão a ele"/"serviu a ele" (o brief fixa "escravidão" para a *servitus* da pessoa, mas aqui o sentido é o de serviço prestado).

## D. 48.6 — Sobre a Lei Júlia da violência pública

**Corrigido** Nada.

**A decidir**
- s15 e s18 *imperium potestasve*: "poder de mando ou autoridade". O brief fixa *potestas* = "poder"; "poder de mando ou poder" fica pesado. Manter "autoridade" com nota, ou uniformizar.

## D. 48.7 — Sobre a Lei Júlia da violência privada

**Corrigido** Nada.

## D. 48.9 — Sobre a Lei Pompeia dos parricídios

**Corrigido** Nada.

## D. 48.11 — Da Lei Júlia de repetundas

**Corrigido** Nada.

**A decidir**
- s7 *ob denuntiandum vel non denuntiandum testimonium*: "para denunciar ou não denunciar um testemunho" (literal) ou "para dar ou não dar testemunho" / "para intimar ou não intimar a depor" (Scott: *giving or withholding testimony*).

## D. 48.12 — Da Lei Júlia sobre o abastecimento

**Corrigido** Nada.

## D. 48.14 — Sobre a Lei Júlia da corrupção eleitoral

**Corrigido** Nada.

## D. 48.15 — Sobre a Lei Fábia dos plagiários

**Corrigido** Nada.

**A decidir**
- s12 *quive in earum qua re socius erit*: "sócio em alguma dessas coisas" ou "cúmplice". Não é condomínio nem *societas*; o sentido é o de cumplicidade.

## D. 48.17 — Sobre os que devem ser procurados e sobre a condenação dos ausentes

**Corrigido**
- s5 *non esse locum mandatis, ut bona fisco vindicentur*: "não há lugar para as instruções, de modo que os bens sejam reivindicados pelo fisco" → "não há lugar para as instruções segundo as quais os bens são reivindicados pelo fisco" (o *ut* explicita o conteúdo das instruções; "de modo que" dava a ideia de consequência).

## D. 48.19 — Das penas

Só as inscrições e a varredura. Tradução não lida.

**Corrigido**
- s11: "deve-se dizer que às vezes há de ser imposta pena mais grave" → "deve-se dizer que às vezes se deve impor pena mais grave" (registro).

## D. 48.21 — Dos bens dos que, antes da sentença, deram-se a morte ou corromperam o acusador

**Corrigido** Nada.

## D. 48.23 — Dos que sofreram a sentença e dos restituídos

**Corrigido**
- s2 *servitus poenae*: "servidão da pena" → "escravidão da pena" (duas ocorrências no corpo e uma na nota; brief: *servitus* da pessoa = escravidão).
- s3 inscrição: ver acima.

## D. 48.24 — Dos cadáveres dos punidos

**Corrigido** Nada.

## Calques "se diz ter" (varredura; a decidir)

- 48.2 s31 (*Ulpiano, Comentários ao edito, livro 56*): "de cujo dolo mau, reunidos homens, se diz ter sido causado algum dano".
- 48.4 s5 (*Cévola, Regras, livro 4*): "aquele de quem se diz ter feito, com dolo mau, que os inimigos não viessem".
- 48.5 s41 (resposta sobre a mulher que permaneceu no casamento): "em que se diz ter sido cometido o adultério".
O primeiro e o segundo poderiam passar a "que, segundo se alega, causou…" / "que, segundo se diz, fez…"; não corrigi por falta de tempo para ler o latim desses trechos.
