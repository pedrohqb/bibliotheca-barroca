# Revisão independente: Digesto, livro X (D. 10.1 a 10.4)

Revisor: Claude, sem participação na tradução, segundo `docs/revisao-digesto.md`. Data: 2026-12-12. Relatório gravado título a título.

Método: tradução lida contra o latim em todos os trechos (texto latino e português intercalados por trecho); latim conferido contra a impressão de 1889 (Krueger) por amostragem; cotejo de controle com as traduções de apoio nos pontos suspeitos. Não foram alterados `estado`, `processo`, glossário, catálogo, `tools/` nem `docs/` (salvo este relatório).

## Resumo

- **Trechos lidos:** 308 (D. 10.1: 26; D. 10.2: 140; D. 10.3: 78; D. 10.4: 64), todos contra o latim.
- **Latim contra o scan:** amostra de cerca de 40 trechos em 7 colunas (p. 252, 253, 254, 257, 259, 260, 264), com o grego de D. 10.1.13; nenhuma divergência encontrada.
- **Cotejo de controle:** Scott (D. 10.3) para s55 e s71; demais pontos conferidos pelas notas que já citam as traduções de apoio.
- **Erros corrigidos:** 21.

| Tipo | Nº | Onde |
|---|---|---|
| Sentido | 1 | 10.3 s55 |
| Forma fixada | 3 | 10.1 s12, s22 (*socius* → condômino); 10.2 s17 (Basílicos) |
| Registro | 17 | 10.1 s19, s26; 10.2 s93, s103, s111, s130, s131; 10.3 s9, s14 (corpo e nota), s25, s48, s52 (corpo e nota), s59, s60, s65, s67; 10.4 s11 |
| Latim | 0 | — |

- **Pontos a decidir:** 7 (10.2 s16; 10.3 s29, s31/10.4 s47, s54–s55; 10.4 s57, s63 inscrições).
- **Validador:** `node tools/validar.mjs` com 0 erros em toda a obra; nos títulos do livro X restam só avisos de glossário (ex.: *legatum*, *servus*, *exceptio*, *ius* em D. 10.2), do tipo de falso positivo por flexão/contexto, não examinados um a um.
- Imagens do scan apagadas (`trabalho/rev-10`).

## D. 10.1 — Da demarcação de limites

- Trechos lidos: 26 (s1–s26), todos contra o latim.
- Conferidos contra o scan (p. 252–253 da impressão, n252–n253 do arquivo): s5–s12 (col. 1 da p. 252) e s26 (grego de Sólon, p. 253). Sem divergência.

### Corrigido
- s12 — antes: "eu e o meu sócio"; depois: "eu e o meu condômino"; motivo: *socius* de terreno comum, sem sociedade; o brief fixa "condômino" (é a forma de D. 10.3); tipo: forma fixada.
- s22 — antes: "ainda que os sócios tenham agido pela divisão da coisa comum"; depois: "os condôminos"; motivo: idem; tipo: forma fixada.
- s19 — antes: "e quem se diz ter um lugar maior no território"; depois: "e aquele de quem se diz que tem um lugar maior no território"; motivo: construção decalcada do latim (*qui … habere dicitur*), agramatical em português; tipo: registro.

### Observações
- s10 — "cada um terá a mesma porção que tem no terreno": "a mesma" não está no latim, mas não altera o sentido; mantido.

## D. 10.2 — Da partilha da herança

- Trechos lidos: 140 (s1–s140), todos contra o latim.
- Conferidos contra o scan (p. 253–259): s1–s3 (p. 253), s39–s44 (p. 254, col. 2), s100–s102 (p. 257, col. 1). Sem divergência.

### Corrigido
- s17, nota — antes: "apoiada nas *Basílicas*"; depois: "nos *Basílicos*"; motivo: forma fixada no brief ("Basílicos, não Basílicas"); as demais notas do título já usam "Basílicos"; tipo: forma fixada.
- s93 — antes: "Mas ter-se-á em conta isto,"; depois: "Mas isto será levado em conta,"; motivo: mesóclise (`CRITERIOS.md`); tipo: registro.
- s103 e s130 — antes: "deve-se levar em conta as despesas"; depois: "devem-se levar em conta as despesas"; motivo: concordância com o sujeito paciente plural (a forma usada no resto do livro, "devem-se observar"); tipo: registro.
- s111 — antes: "que os coerdeiros não lho cobrem"; depois: "que os coerdeiros não lhe cobrem a dívida"; motivo: "lho" é arcaizante no português atual; "a dívida" explicita o objeto (*quod mihi debet*), sem acréscimo de sentido; tipo: registro.
- s131 — antes: "Se eu quisesse pedir-te a herança e tu agir contra mim"; depois: "e tu quisesses agir contra mim"; motivo: "tu agir" é agramatical; o latim subentende *velles*; tipo: registro.

### A decidir
- s16 — *dixerit se heredem esse*: "disse que ele era o herdeiro" é ambíguo (ele = o próprio herdeiro? o coerdeiro?). Leitura A: manter. Leitura B: "disse que era o único herdeiro" (Hulot e Scott entendem que se afirmou herdeiro único; o "único" é inferência, por isso não corrigi).

### Observações
- s54: o grego vem na nota entre asteriscos (*ἀγωνοθεσίαν*); o brief manda grego sem asteriscos no latim, e nas notas o uso do livro I varia. Uniformidade a ver pelo coordenador.

## D. 10.3 — Da divisão da coisa comum

- Trechos lidos: 78 (s1–s78), todos contra o latim.
- Conferidos contra o scan (p. 259–262): s15–s22 (p. 259, col. 2) e s40–s45 (p. 260, col. 2). Sem divergência.

### Corrigido
- s9, nota — antes: *consequetur* ("obtê-las-á"); depois: ("as obterá"); motivo: mesóclise; tipo: registro.
- s14 (e a nota) — antes: "deve antes ser que o dano recaia sobre ele"; depois: "o mais acertado é que o dano recaia sobre ele"; motivo: decalque de *magis esse oportet, ut*, sem sentido claro em português; tipo: registro.
- s25 — antes: "confundir-se-á a prestação do vectigal"; depois: "a prestação do vectigal se confundirá"; motivo: mesóclise; tipo: registro.
- s48 — antes: "tem-se conta de todas essas coisas neste juízo"; depois: "leva-se em conta tudo isso neste juízo"; motivo: "ter conta de" é arcaizante; tipo: registro.
- s52 (e a nota) — antes: "dever-se-á dar-me … a ação de gestão de negócios"; "dever-se-á dar o juízo útil"; depois: "deve ser-me dada …"; "deverá ser dado o juízo útil"; motivo: mesóclise; tipo: registro.
- s55 — antes: "a sociedade fica, com efeito, suprimida"; depois: "fica, na prática, suprimida"; motivo: *effectu* é "de fato, na prática"; "com efeito" em português significa "realmente, de fato (confirmativo)" e dá outro valor à frase; tipo: sentido.
- s59 — antes: "não pode exceder além daquilo"; depois: "não pode ir além daquilo"; motivo: pleonasmo; tipo: registro.
- s60, s67 — antes: "tornar-se-á comum"; depois: "passará a ser comum"; motivo: mesóclise; tipo: registro.
- s65 — antes: "o prejuízo ser-te-á prestado"; depois: "o prejuízo te será prestado"; motivo: mesóclise; tipo: registro.

### A decidir
- s29 — *quia iniusta est possessio ista*: "porque esta última posse é injusta". "Esta última" restringe à posse clandestina; *ista* pode abranger também a dos usurpadores (*praedones*), mencionados antes. Leitura A: manter. Leitura B: "porque essa posse é injusta".
- s31 — *aequissimum*: "é equitativíssimo". Correto, mas pesado; alternativa: "é muito equitativo" (perde o superlativo) ou "é da maior equidade".
- s54–s55 — *socii*/*societas* traduzidos por "sócios"/"sociedade", com nota dizendo que se trata de comunhão regulada por convenção. O brief manda "sócio" quando o texto fala em *societas*, e o texto fala; está conforme. Registro só porque o leitor pode estranhar a passagem de "condômino" a "sócio" no meio do título.

### Observações
- s38 — "acresceu ao vendedor em virtude de outra coisa" (*beneficio alterius*) é obscuro no corpo; a nota explica ("por causa da parte vendida"). Talvez "em virtude da outra parte" fosse mais claro; não corrigi.

## D. 10.4 — Da ação de exibição

- Trechos lidos: 64 (s1–s64), todos contra o latim.
- Conferidos contra o scan (p. 262–264): s61–s64 (p. 264, col. 2, com o aparato). Sem divergência; a nota de s64 (*indicandos dett.*) confere.

### Corrigido
- s11 — antes: "não se há de demandar por esta ação"; depois: "não se deve demandar"; motivo: construção arcaizante, do tipo que `CRITERIOS.md` exclui; tipo: registro.
- (D. 10.1 s26, pela mesma razão) — antes: "se há de observar o que foi escrito"; depois: "se deve observar"; tipo: registro.

### A decidir
- s63, inscrição — a impressão traz *libro quarto epitomarum Alfeni* (sem *digestorum*); a tradução diz "Epítomes dos Digestos de Alfeno". O brief manda seguir a impressão nessa obra; leitura A: manter a forma uniforme (como em D. 10.3 s73, onde a impressão traz *digestorum*); leitura B: "Epítomes de Alfeno".
- s57, inscrição — *libro ad edictum praetoris urbani titulo de liberali causa* → "Comentários ao edito do pretor urbano, título Da causa liberal". A forma não está na tabela do brief (que tem *de liberali causa edicti urbici*, "Da causa liberal, do edito urbano"); convém fixar uma.
- s47 (*aequissimum*: "muito equitativo") e D. 10.3 s31 (*aequissimum*: "equitativíssimo"): o mesmo superlativo com duas versões no livro.

### Observações
- s38: a nota sobre a troca de pessoas no latim é boa; a tradução segue o latim, como deve.
