# Revisão independente: Digesto, livro XI (D. 11.1 a 11.8)

Revisor: Claude, sem participação na tradução, segundo `docs/revisao-digesto.md`. Data: 2026-12-12.

Método: tradução lida contra o latim em todos os trechos (texto latino e português postos lado a lado, trecho a trecho); latim conferido contra a impressão de 1889 (Krueger, p. 265-273) por amostragem, acima de 1 em 5, com leitura do aparato nas páginas conferidas; cotejo de controle com Scott e Otto-Schilling-Sintenis nos pontos suspeitos. Não foram alterados `estado`, `processo`, latim, glossário, catálogo, `tools/` nem `docs/` (salvo este relatório).

## Resumo

- **Trechos lidos:** 256 (11.1: 52; 11.2: 2; 11.3: 42; 11.4: 13; 11.5: 11; 11.6: 22; 11.7: 97; 11.8: 17).
- **Latim contra o scan:** 85 trechos conferidos (11.1 s10-s18, s25-s27, s35-s39; 11.2 inteiro; 11.3 s8-s9, s23-s39; 11.4 s3-s10; 11.5 s4-s11; 11.6 s1-s7; 11.7 s28-s36, s47-s51, s84-s89; 11.8 s5-s15). Nenhuma divergência; o latim confere com a impressão em tudo o que foi visto (inclusive *vilior* em 11.3 s38, *non venire* em 11.3 s24 e *transferre potest* em 11.1 s39, que as notas discutem).
- **Erros corrigidos:** 18.

| Tipo | Nº | Onde |
|---|---|---|
| Sentido | 1 | 11.7 s51 |
| Forma fixada | 9 | 11.1 s21, s39; 11.3 s4, s8, s11, s31, s32, s41; 11.7 s8 |
| Registro | 8 | 11.1 s23; 11.3 s5; 11.5 s10; 11.6 s6, s19; 11.7 s1, s92; 11.8 s12 |
| Latim | 0 | — |
| Nota | 0 | — |

- **Pontos a decidir:** 6 (detalhes nas seções):
  1. 11.7 s85: "Emílio Macro" ou "Macro" para a inscrição que traz só *Macer*. O corpus está dividido, e a decisão do livro I foi "Macro".
  2. 11.1 s30: *ex causa*, "com causa" ou "se houver causa", a forma que o próprio D. 11.7 fixa em nota.
  3. 11.1 s49: particípio solto ("Interrogado em juízo se possui um terreno, pergunto...").
  4. 11.3 s22 e 11.7 s19: *quaestionis est*, "é questão se" (calque) ou "discute-se se".
  5. 11.8 s14: *intra legitimum modum*, "dentro da distância legal" (ambíguo) ou "aquém da distância legal".
  6. 11.3 s8: uma afirmação da nota (Basílicos e Haloandro sem *non notatur*) não se apoia no aparato de 1889.
- **Validador:** `node tools/validar.mjs` deu 0 erros nos títulos do livro XI. O único erro geral está em outra obra (`calvinus-institutio`, l2-c02). Nos títulos do livro XI restam só avisos de glossário para *ius* em *in iure* ("em juízo"), sentido explicado na nota de 11.1 s1 e na de s6.
- Imagens do scan apagadas (`trabalho/rev-11`).

## D. 11.1 — Das interrogações em juízo e das ações interrogatórias

- Trechos lidos: 52, todos contra o latim.
- Conferidos contra o scan (p. 265-266): s10-s18, s25-s27, s35-s39; aparato da p. 265 (notas 1-14) lido; as notas de s2, s5, s10, s16, s17, s18, s21 e s25 conferem com ele.

### Corrigido
- s23: antes "pois dar-se-lhe-á crédito contra si mesmo"; depois "pois se lhe dará crédito contra si mesmo". Motivo: mesóclise (`CRITERIOS.md`). Tipo: registro.
- s21, s39 (notas): "as Basílicas" passou a "os Basílicos". Motivo: forma fixada no brief ("Basílicos (não 'Basílicas')"). Tipo: forma fixada.

### A decidir
- s30 (*ex causa succurri*): "se deva socorrer, com causa, quem respondeu". "Com causa" é calque. Em D. 11.7 a nota de abertura fixa *ex causa* como "se houver causa", e s47 e s49 de 11.7 usam essa forma. Leitura A: manter. Leitura B: "se deva socorrer, se houver causa, quem respondeu".
- s49: "Interrogado em juízo se possui um terreno, pergunto se deve ser obrigado..." O particípio não tem sujeito em português (o latim tem a mesma elipse). Leitura A: manter, como no latim. Leitura B: "Pergunto se quem é interrogado em juízo se possui um terreno deve ser obrigado a responder também...".

### Observações
- s39: a nota sobre *transferre potest* (lição de Mommsen) contra *non potest* (F e Vulgata) está correta, e o argumento a favor da afirmativa é bom.

## D. 11.2 — Em que casos se vai ao mesmo juiz

- Trechos lidos: 2. Conferidos contra o scan (p. 267): os 2. O aparato (2: *possint F²*) confere com a nota de s1.
- Nada a corrigir.

## D. 11.3 — Do escravo corrompido

- Trechos lidos: 42, todos contra o latim.
- Conferidos contra o scan (p. 267-268): s8-s9, s23-s39; aparato da p. 267 (notas 1-15) lido. As notas de s2, s4, s6, s11, s19, s22 e s23 conferem com ele.
- Cotejo: Scott para s24 (*non venire*). A tradução está certa.

### Corrigido
- s5: antes "considerar-se-á que o corrompeu"; depois "se considerará que o corrompeu". Motivo: mesóclise. Tipo: registro.
- s32: antes "um companheiro de escravidão"; depois "um coescravo". Motivo: forma fixada (*conservus*: coescravo). Tipo: forma fixada.
- s4, s8, s11, s31, s41 (notas): "as Basílicas" passou a "os Basílicos" (e "das Basílicas" a "dos Basílicos"). Motivo: forma fixada. Tipo: forma fixada.

### A decidir
- s8 (nota): a nota diz que "os Basílicos e Haloandro não têm *non notatur*". O aparato de 1889 (n. 8) traz só a proposta *scr.* (*ut si lusus gratia fecit*), e a nota do alemão nesse lugar não fala disso. A afirmação pode vir de outra fonte, mas não a pude conferir. Leitura A: manter. Leitura B: tirar a frase ou dizer de onde ela vem.
- s22 (*sed quaestionis est*): "Mas é questão se..." é calque; o mesmo ocorre em 11.7 s19. Leitura A: manter. Leitura B: "Mas discute-se se...".

## D. 11.4 — Dos escravos fugitivos

- Trechos lidos: 13, todos contra o latim.
- Conferidos contra o scan (p. 268): s3-s10.
- Nada a corrigir. As notas (*saltus*, *stationarii*, *limenarchae*, *in aedes*) estão boas.

## D. 11.5 — Dos jogadores de azar

- Trechos lidos: 11, todos contra o latim.
- Conferidos contra o scan (p. 269): s4-s11.

### Corrigido
- s10: antes "dar-se-á contra o dono a ação de pecúlio"; depois "se dará contra o dono a ação de pecúlio". Motivo: mesóclise. Tipo: registro.

## D. 11.6 — Se o agrimensor declarou medida falsa

- Trechos lidos: 22, todos contra o latim.
- Conferidos contra o scan (p. 269): s1-s7.
- Cotejo: Scott para s2. A nota diz que Scott traduz o contrário ("responsible for every kind of negligence"), e isso confere.

### Corrigido
- s6: antes "poder-se-á demandar contra cada um"; depois "se poderá demandar contra cada um". Motivo: mesóclise. Tipo: registro.
- s19: antes "dar-se-á esta ação"; depois "se dará esta ação". Motivo: mesóclise. Tipo: registro.

## D. 11.7 — Das coisas religiosas, das despesas funerárias e do direito de inumar

- Trechos lidos: 97, todos contra o latim.
- Conferidos contra o scan (p. 271-273): s28-s36, s47-s51, s84-s89.
- Cotejo: Scott para s51.

### Corrigido
- s51: antes "deve-se dar a ação funerária útil contra o herdeiro a quem despendeu"; depois "deve-se dar a quem despendeu a ação funerária útil contra o herdeiro". Motivo: *utilem funerariam dandam adversus heredem ei qui impendit*. O dativo *ei qui impendit* é o beneficiário da ação, e não "o herdeiro a quem [se] despendeu". Scott: "against the heir in behalf of the party who incurred them". Tipo: sentido.
- s1: antes "Quem despende algo por causa de um funeral entende-se que contrata com o defunto"; depois "Entende-se que quem despende algo por causa de um funeral contrata com o defunto". Motivo: anacoluto (o sujeito "quem" fica sem verbo). Tipo: registro.
- s92: antes "pois, se o inumou, não fará um sepulcro legítimo"; depois "pois, se o inumar, não fará...". Motivo: tempo verbal incoerente com o futuro da principal (*si intulerit, non faciet*). Tipo: registro.
- s8 (nota): "versão grega das Basílicas" passou a "versão grega dos Basílicos". Tipo: forma fixada.

### A decidir
- s85: a inscrição latina traz só *Macer*, e a tradução diz "Emílio Macro". O brief lista "Emílio Macro (*Aemilius Macer*)". Na revisão do livro I decidiu-se manter "Macro" quando a impressão traz só *Macer*. No corpus há hoje cerca de 31 inscrições "Emílio Macro" e 18 "Macro". Leitura A: "Emílio Macro" (nome completo, como no brief). Leitura B: "Macro" (como impresso). Convém uma regra única para a obra.
- s19: "É questão se é lícito..." (*quaestionis est*); ver 11.3 s22.

### Observações
- As remissões internas das notas (D. 11.7.2.9, 11.7.42, 11.7.43, 11.7.45; D. 11.8.1) conferem com a numeração dos trechos.
- *dominus* do escravo é "dono" em todo o livro. A forma "senhor" do brief vale a partir dos livros XIV-XV, e o livro XI está coerente consigo mesmo.

## D. 11.8 — Do morto a inumar e do sepulcro a edificar

- Trechos lidos: 17, todos contra o latim.
- Conferidos contra o scan (p. 273): s5-s15.

### Corrigido
- s12: antes "quem tiver feito o contrário entende-se que destruiu"; depois "entende-se que quem tiver feito o contrário destruiu". Motivo: anacoluto. Tipo: registro.

### A decidir
- s14 (*intra legitimum modum*): "dentro da distância legal". A nota explica que é "mais perto do que a lei permite", mas o corpo da tradução pode ser lido ao contrário. Leitura A: manter, com a nota. Leitura B: "aquém da distância legal", que diz no corpo o que a nota explica.

### Observações
- s6: o aparato da p. 273 tem a nota 17 sobre *ius* no texto do interdito. A tradução não a registra; é variante sem efeito no sentido.

