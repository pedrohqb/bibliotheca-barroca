# Revisão independente: Digesto, livro XIV (D. 14.1 a 14.6)

Revisor: Claude, sem participação na tradução, segundo `docs/revisao-digesto.md`. Data: 2026-12-12.

Método: tradução lida contra o latim em todos os trechos (231); latim conferido contra a impressão de 1889 (Krueger) por amostragem, com o aparato, nas p. 302-303 (D. 14.2 inteiro, início de D. 14.3) e 308 (D. 14.6: s8-s22, s26-s30 e o aparato); inscrições conferidas todas (autor, obra, livro) contra o latim e a tabela do roteiro; cotejo de controle com Scott em D. 14.1 s21 e D. 14.5 s5. O cotejo não foi além desses pontos, por limite de tempo. Não foram alterados `estado`, `processo`, glossário, catálogo, `tools/` nem `docs/` (salvo este relatório).

## Resumo

- **Trechos lidos:** 231 (14.1: 41; 14.2: 23; 14.3: 58; 14.4: 45; 14.5: 16; 14.6: 48).
- **Erros corrigidos:** 25.

| Tipo | Nº | Onde |
|---|---|---|
| Sentido | 1 | 14.3 s1 |
| Latim (contra a impressão) | 2 | 14.2 s21; 14.3 s11 |
| Forma fixada | 4 | 14.1 s17; 14.3 s6 (itálico de obra), s29, s49 |
| Registro | 15 | mesóclises: 14.4 s8 (4), s29, s30, s36; 14.5 s4, s6; 14.6 s18, s21, s35; calque: 14.6 s33 |
| Nota | 3 | 14.6 s9, s13, s48 |

- **Pontos a decidir:** 2.
  1. D. 14.5 s5 — "o juiz deveria avaliar se porventura não deve ser demandado naquilo que pode pagar". O "não" é expletivo e traduz o *ne forte* latino, mas o leitor pode entender o contrário. Scott: "whether he should be sued only for the amount which he is able to pay". Proposta: "se porventura deve ser demandado só naquilo que pode pagar".
  2. Uniformidade no corpus: *tutoris auctoritas* aparece como "autorização do tutor" 20 vezes, em D. 2.14, 3.5, 4.3, 4.4, 4.8, 6.2, 12.6 e 13.7, contra 162 de "autoridade do tutor", que é a forma fixada (*tutore auctore*, "com a autoridade do tutor"). No livro XIV já foi corrigido; nos outros livros, não mexi.
- **Mesóclises no corpus:** o `CRITERIOS.md` proíbe a mesóclise, e os livros 10-13 ainda têm 19 ("dar-se-á", "dever-se-á"…). No livro XIV foram todas tiradas.
- **Validador:** `node tools/validar.mjs` terminou depois das correções, numa execução que tinha ficado em segundo plano (o host estava muito carregado). Não houve nenhuma linha com "erro" nem nenhuma menção a d14; só restam avisos de glossário noutra obra (jansenius-augustinus).
- Imagens do scan apagadas (`trabalho/rev-14`).

## D. 14.1 — Da ação exercitória

- Trechos lidos: 41.
- Conferidos contra o scan: nenhum (amostra feita em 14.2, 14.3 e 14.6).
- Corrigido:
  - s17: "exigiremos a autorização do tutor" → "exigiremos a autoridade do tutor". Motivo: *tutoris auctoritatem*; a forma fixada é "com a autoridade do tutor". Tipo: forma fixada.
- A decidir: nada.
- Observações: tradução fiel e cuidadosa. As notas sobre o aparato (s4, s6, s19, s41) estão bem fundadas. A nota de s21 sobre *at institorum non idem usus est* registra bem a divergência, e Scott ("The employment of agents is not so advantageous") confirma a segunda leitura.

## D. 14.2 — Da Lei Ródia sobre o alijamento

- Trechos lidos: 23.
- Conferidos contra o scan: s2-s4, s14-s23 (p. 302-303), com o aparato 1-15 da p. 303. O grego de s20 confere com a impressão, com acentos e espíritos.
- Corrigido:
  - s21, latim: *quod si hoc apparere non poterit* → *non potuerit*. Motivo: a impressão traz *potuerit*, e o aparato 9 da p. 303 dá "poterit F²". A nota da tradução já dizia isso. Tipo: latim.
- A decidir: nada.
- Observações: o aparato 10 da p. 303 (*scire F²* por *sciret*, em s22) está sem nota, mas não pesa no sentido. Em s15, "pois se aceitou admitir essa equidade" (*placuit*) poderia ser "decidiu-se admitir"; fica como está.

## D. 14.3 — Da ação institória

- Trechos lidos: 58.
- Conferidos contra o scan: s1 (início) e s9-s12 (p. 303).
- Corrigido:
  - s1: "não faz o mesmo em relação a quem prepôs o preposto, para que este possa demandar" → "… para que o preponente possa demandar". Motivo: o sujeito de *ut experiri possit* é quem prepôs. Em português, "este" remete ao preposto, o termo mais próximo, e inverte quem demanda. Tipo: sentido.
  - s6: "dos Comentários a Bruto" → "dos *Comentários a Bruto*". Motivo: título de obra citado no corpo vai em itálico. Tipo: forma fixada.
  - s29: "com a autorização do tutor" → "com a autoridade do tutor". Tipo: forma fixada.
  - s49: "com cuja autorização ele foi preposto" → "com cuja autoridade…". Motivo: *cuius auctoritate*, dito do tutor. Tipo: forma fixada.
  - s11, latim: *item fullonum* → *Item fullonum*. Motivo: na impressão, o § 6 começa com maiúscula, que é a regra do roteiro no início de parágrafo. Tipo: latim (grafia).
- A decidir: nada.
- Observações: as notas difíceis estão exatas e bem documentadas: a glosa νεκροθάπτας (s13), *imperaret* (s15), *nesciens* (s50) e *cui* de Cujácio (s57).

## D. 14.4 — Da ação tributória

- Trechos lidos: 45.
- Conferidos contra o scan: nenhum (amostra feita noutros títulos).
- Corrigido:
  - s8: "dar-se-á a ação", "deduzir-se-á" (2) e "deduzir-se-ia" → "a ação se dará", "se deduzirá", "se deduziria". Motivo: o `CRITERIOS.md` proíbe a mesóclise. Tipo: registro.
  - s29, s30 e s36: "dever-se-á dizer" → "se deverá dizer". Tipo: registro.
- A decidir: nada.
- Observações: a conta da nota de s45 está certa (30 contra 45 dá dois terços, isto é, 10 a cada um). A nota de s9 atribui uma posição a Pothier por meio de Vignali; não a conferi.

## D. 14.5 — Do que se fez com quem está sob poder alheio

- Trechos lidos: 16.
- Conferidos contra o scan: nenhum.
- Corrigido:
  - s4: "dir-se-á com razão" → "se dirá com razão". Tipo: registro.
  - s6: "dar-se-á contra ele ação pelo todo" → "se dará contra ele ação pelo todo". Tipo: registro.
- A decidir:
  - s5: ver o ponto 1 do resumo (o "não" expletivo).
- Observações: a nota de s16 sobre *non pro aliis suscipit debitum* está completa e equilibrada.

## D. 14.6 — Do senatus-consulto Macedoniano

- Trechos lidos: 48.
- Conferidos contra o scan: s8-s22 e s26-s30 (p. 308), com o aparato 1-13. A inscrição de s14 traz *vicesimo*, e não *vicensimo*, tal como está no latim.
- Corrigido:
  - s18: "dar-se-á, portanto, a exceção" → "portanto, se dará a exceção". Tipo: registro.
  - s21: "dar-se-á a exceção contra este" → "a exceção se dará contra este". Tipo: registro.
  - s35: "considerar-se-á" → "se considerará". Tipo: registro.
  - s33: "o filho não teve a alienação delas" → "o filho não podia aliená-las". Motivo: calque de *alienationem … non habuisse*. Tipo: registro.
  - s13, nota: a glosa de *dicetur*, "dir-se-á" → "se dirá". Tipo: nota (registro).
  - s9, nota: "Jensen propõe *cui*" → "Jensius propõe *cui*". Motivo: o aparato 5 da p. 308 diz *Iensius*, e é a forma usada nos outros títulos (4 ocorrências). Tipo: nota.
  - s48, nota: tirada a frase "A obra, *libri senatus consultorum*, não estava ainda na tabela: 'Dos senatus-consultos'." Motivo: era uma observação de produção que vazou para o leitor, e a obra já está na tabela do roteiro. Tipo: nota.
- A decidir: nada.
- Observações: as remissões da nota de s1 (Tácito, *Anais* 11.13; Suetônio, *Vespasiano* 11; Teófilo sobre Macedão) são as conhecidas, mas não as conferi numa edição.
