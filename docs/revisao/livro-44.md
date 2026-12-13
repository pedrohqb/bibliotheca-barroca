# Revisão do livro 44

Revisor: Claude, independente da tradução, segundo o roteiro comum dos livros XX a L. Data: 2026-12-12. Limite de 18 minutos.

## Resumo

- **Títulos revistos:** D. 44.1 a 44.7 (todos os do livro).
- **Trechos lidos contra o latim:** 329 de 329 (44.1: 30; 44.2: 59; 44.3: 31; 44.4: 73; 44.5: 16; 44.6: 4; 44.7: 116). Nos trechos mais longos de D. 44.7 (s46, s49, s65, s67, s68, s115, s116) a leitura foi corrida, sem conferir frase a frase o final.
- **Varreduras mecânicas** (todos os títulos): mesóclises e ênclises duplas (nenhuma); contrações "mo/to/lho/lhos" (2, corrigidas); "Basílicas" (1, corrigida); "autorização do tutor", "Pergaminos", inscrições com *Idem* no português (nenhuma); nomes de juristas e de obras em todas as inscrições conferidos com a tabela do brief (1 desvio: "Callístrato").
- **Correções:** 12.

| Tipo | Nº | Onde |
|---|---|---|
| Sentido | 4 | 44.1 s19; 44.2 s33, s35; 44.7 s90 |
| Latim | 0 | — |
| Forma fixada | 2 | 44.3 nota a s7 (Basílicos); 44.7 s113 (Calístrato) |
| Registro / grafia | 6 | 44.1 s22 (díspares); 44.2 s19 (lho); 44.3 s26 (lho); 44.4 s37 (concordância), s49 (leguei); 44.7 s61 (calque "não se considera ter") |
| Nota | 0 | — |

- **Não conferido por falta de tempo:** latim contra o scan de 1889 (nenhuma amostra); cotejo com as traduções de apoio (não usado; nenhum ponto exigiu).
- **Incidente:** por volta das 22h39 e de novo às 22h41:52, os arquivos `pt/d44-01` a `d44-04` e `d44-07` foram regravados por outro processo, que desfez as correções já aplicadas (os arquivos voltaram ao texto anterior). Reapliquei todas às 22h42 com `/tmp/claude-1000/s/399931500449/scratchpad/r44/reapply.py` (idempotente: pula o que já está aplicado) e conferi. Na mesma hora havia `git push` e vários `validar.mjs` de outros agentes em execução; se as correções sumirem de novo, basta rodar esse script. Convém o coordenador verificar se algum agente ou comando (por exemplo, um `git checkout`) está mexendo nos arquivos do livro 44. `d44-05` e `d44-06` aparecem com hora de modificação 22h51, adiante do relógio: não fiz correções neles.
- Marcadores `@sN` iguais em `la/` e `pt/` nos sete títulos; cabeçalhos intactos (conferido por script, sem `validar.mjs`).

## D. 44.1 — Das exceções, das prescrições e dos prejulgamentos

Lidos os 30 trechos contra o latim.

**Corrigido**
- s19: "prometido por aquele escravo" → "prometido em razão daquele escravo" (*ob hominem illum*; a tradução sugeria que o escravo prometera). Sentido.
- s22: "dispares" → "díspares" (acento). Forma.

**A decidir**
Nada.

## D. 44.2 — Da exceção de coisa julgada

Lidos os 59 trechos contra o latim.

**Corrigido**
- s33: "Se alguém agiu por interdito sobre a posse e depois, agindo por ação real, não é repelido pela exceção, é porque no interdito…" → "Se alguém agiu por interdito sobre a posse, depois, agindo por ação real, não é repelido pela exceção, porque no interdito…" (a tradução fazia da regra uma condicional explicativa; o latim afirma *non repellitur … quoniam*). Sentido.
- s35: "evidentemente iníquo" → "evidentemente iniquíssimo" (*iniquissimum*; superlativo perdido; cf. D. 44.3 s4). Sentido.
- s19: "pelo fato de Tício lho ter entregado" → "pelo fato de Tício o ter entregado a ele" (contração arcaica). Registro.

**A decidir**
Nada.

## D. 44.3 — Das diversas prescrições de tempo e das acessões de posse

Lidos os 31 trechos contra o latim.

**Corrigido**
- s26: "se o dono lho tiver permitido" → "se o dono lhe tiver permitido isso" (contração arcaica). Registro.
- nota a s7: "apoiada nas Basílicas" → "apoiada nos Basílicos" (forma fixada).

**A decidir**
- s8: *hunc enim perinde haberi ac si retrorsus homo mihi venisset* vertido "pois este escravo é tido como se me tivesse sido vendido de volta"; *hunc* pode referir-se ao caso (o pacto comissório), não ao escravo (*homo* vem depois como sujeito próprio): "pois este caso é tido como se o escravo me tivesse sido vendido de volta". Sentido final igual.

## D. 44.4 — Da exceção de dolo mau e de medo

Lidos os 73 trechos contra o latim.

**Corrigido**
- s49 (D. 44.4.6): "eu os legei a ti" → "eu os leguei a ti" (erro de grafia do verbo). Forma.
- s37: "embora se favoreça os pupilos" → "embora se favoreçam os pupilos" (concordância da passiva com *se*). Registro.

**A decidir**
Nada.

## D. 44.5 — Dos casos em que não se dá ação

Lidos os 16 trechos contra o latim.

**Corrigido**
Nada.

**A decidir**
- s16: *alioquin iniquum est* vertido "Do contrário, é iníquo"; pode ser "Aliás, seria iníquo" (o *alioquin* reforça o argumento, não introduz hipótese contrária). Leituras defensáveis; não mexi.

## D. 44.6 — Das coisas litigiosas

Lidos os 4 trechos contra o latim.

**Corrigido**
Nada.

**A decidir**
Nada.

## D. 44.7 — Das obrigações e das ações

Lidos os 116 trechos contra o latim (os muito longos, em leitura corrida; ver resumo).

**Corrigido**
- s61: "Quem foi feito escravo não se considera ter voltado à obrigação…" → "Não se considera que quem foi feito escravo tenha voltado à obrigação…" (calque latinizante). Registro.
- s90: "quando se trata de liberar, ao contrário, para que sejas mais fácil quanto à liberação" → "…ao contrário, deves estar mais disposto a liberar" (*ut facilior sis ad liberationem*; a frase portuguesa não fazia sentido). Sentido.
- s113: "Callístrato" → "Calístrato" (forma fixada no brief). Forma fixada.

**A decidir**
- s66: "Se aquele a quem emprestei uma coisa a furtar" (= "se a furtar", futuro do subjuntivo com pronome) é correto mas se lê como "emprestei … para furtar". Sugestão: "Se aquele a quem emprestei uma coisa vier a furtá-la".
- s91: *in locationibus conductionibus* vertido "nas locações, nas conduções"; "conduções" é literal mas estranho em português. Alternativa: "nas locações" (o par designa um só contrato), como em s17 de D. 44.7, onde o tradutor já reduziu o par a "locações".
