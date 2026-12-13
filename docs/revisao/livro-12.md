# Revisão independente: Digesto, livro XII (D. 12.1 a 12.7)

Revisor: Claude, sem participação na tradução, segundo `docs/revisao-digesto.md`. Data: 2026-12-12. Trabalho dividido em cinco blocos revistos em paralelo pelo mesmo roteiro e consolidados aqui: D. 12.1; D. 12.2; D. 12.6 s1-s61; D. 12.6 s62-s122 e D. 12.3; D. 12.4, 12.5 e 12.7.

Método: tradução lida contra o latim em todos os trechos. Latim conferido contra a impressão de 1889 (Krueger), com o aparato, bem acima da amostra de 1 em 5 (cerca de 210 dos 368 trechos). Cotejo com Hulot, Otto-Schilling-Sintenis, Vignali, García del Corral e Scott nos pontos suspeitos e nas notas que os citam; Monro não foi aberto. Não foram alterados `estado`, `processo`, glossário, catálogo, `tools/` nem `docs/` (salvo este relatório).

## Resumo

- **Trechos lidos:** 368 (D. 12.1: 68; 12.2: 100; 12.3: 19; 12.4: 32; 12.5: 18; 12.6: 122; 12.7: 9).
- **Erros corrigidos:** 32.

| Tipo | Nº | Onde |
|---|---|---|
| Sentido | 1 | 12.6 s18 |
| Latim (contra a impressão) | 4 | 12.4 s1; 12.5 s5; 12.6 s24, s25 |
| Forma fixada | 10 | 12.1 s22, s45; 12.2 s51, s82, s88; 12.3 s4; 12.4 s5, s9, s23; 12.6 s73 |
| Registro | 10 | 12.1 s26; 12.2 s53, s82, s85; 12.4 s9/s29 (itálico de obra citada); 12.5 s18; 12.6 s8, s27, s66, s93 |
| Nota | 7 | 12.2 s97; 12.4 s8; 12.6 s25, s55, s64, s80, s96 |

- **Pontos a decidir:** 12 (detalhes nas seções):
  1. D. 12.1 s37 — *socius* sem *societas*: "sócio" ou "condômino" (regra do brief).
  2. D. 12.1 s6 — "também" (de Haloandro e das traduções) no corpo ou só na nota.
  3. D. 12.1 s45 — "Mommsen as supre" para o *supplevi* do aparato (só registro).
  4. D. 12.2 s9 — *omne enim omnino licitum iusiurandum*: "todo juramento de todo lícito" ou "em geral, todo juramento lícito".
  5. D. 12.2 s65 — "a estipulação não tenha incorrido" ou "não se tenha incorrido na estipulação".
  6. D. 12.2 s94 — *si* traduzido "ainda que" no corpo, ou "se" com explicação na nota.
  7. D. 12.3 s4 — nota "a Vulgata lê *eum*" sem apoio no aparato nem em Vignali: suprimir?
  8. D. 12.6 s56 — *nec volens quis reddere potest*: "restituir" (tradução) ou "prestar" (as seis traduções de apoio).
  9. D. 12.6 s38 — *compensari*: "imputado" ou "compensado".
  10. D. 12.6 s99 — *servo manumisso*: "a um escravo que manumitira" ou "ao escravo que manumitiu (no testamento)".
  11. D. 12.6 s115 — "pelo preço", acréscimo no corpo, ou só em nota.
  12. D. 12.6 s30 — nota que atribui a Scott a leitura "cada moeda em parte minha"; Scott diz o mesmo que Hulot e Monro (rever a frase).
- **Notas sem apoio verificável** (não alteradas): 12.2 s51 (Vulgata em *deferentes*), s99 (Haloandro em *iuratum*); 12.6 s10 (Brenkman), s18 (Pothier), s25 (Cujácio, Everardo Otto), s66 (Cujácio *mater*), s114 (Vulgata *locare potui*). O aparato de 1889 não as registra; podem vir de Vignali ou García del Corral, mas não foram achadas.
- **Validador:** `node tools/validar.mjs` deu "0 erro(s)" em todo o repositório e nenhum aviso nos títulos D. 12. O processo saiu por timeout (código 124) depois de imprimir o resumo; o host estava carregado com muitos validadores de outras sessões.
- Imagens do scan apagadas (`trabalho/rev-12`).

## D. 12.1 — Das coisas creditadas, se se pedir coisa certa, e da *condictio*

- Trechos lidos: 68 (s1–s68), todos contra o latim.
- Conferidos contra o scan (p. 274–277 do PDF; colunas e aparato): s1–s3, s10–s12, s19–s28, s32–s34, s42–s45, s53–s55, s63–s66 (cerca de 27 trechos, mais de 1 em 5), com o aparato das p. 274, 275, 276 e 277. O latim confere com a impressão; inscrição de s27 (*Idem libro secundo ad edictum*) confirmada.
- Cotejo: de, es, en, fr, it gravados; consultados em s25 (*ut nostro nomine creditor numeret*: a tradução segue o alemão), s63 (a proposta de suprimir *eam* é de fato da nota 17 de Otto-Schilling-Sintenis) e s65 (*in dies triginta*: Vignali anota "nella Vulgata XXV", como diz a nota). As notas sobre o aparato conferidas: s13 (n. 5, 6), s14 (n. 7), s16 (n. 8: *admositum F^ae*, *amissum Blume*), s22 (n. 10), s23 (n. 11), s25 (n. 1, 2), s26 (n. 3), s28 (n. 4), s29 (n. 5), s30 (n. 6), s34 (n. 8), s36 (n. 9), s41 (n. 11), s42 (n. 12), s45 (n. 1), s51 (n. 2), s55 (n. 4), s56 (n. 5), s61 (n. 6, 7, 7*), s62 (n. 8), s63 (n. 9, 10), s64 (n. 11), s65 (n. 2–7), s66 (n. 9), s68 (n. 11): todas exatas. Monro não foi aberto; as afirmações das notas sobre Monro não foram conferidas.

### Corrigido
- s22, nota — antes: "foi acrescentada pelo editor segundo as Basílicas"; depois: "segundo os Basílicos"; motivo: forma fixada do roteiro; tipo: forma fixada.
- s45, nota — antes: "Mommsen as supre pelas Basílicas"; depois: "pelos Basílicos"; motivo: forma fixada; tipo: forma fixada.
- s26 — antes: "e poder-se-á reclamar dele pela *condictio*"; depois: "e se poderá reclamar dele pela *condictio*"; motivo: mesóclise (CRITERIOS); tipo: registro.

### A decidir
- s37, *socius*: "sócio". O texto não fala em *societas*; pela regra do roteiro (*socius* "sócio" só quando há *societas*, senão "condômino") seria "condômino". A nota já registra a divisão (Hulot, alemão, Vignali e García del Corral: sócio; Monro e Scott: co-owner). Leitura A: manter "sócio" (o *ceteri dissenserint/consentiant* sugere sociedade). Leitura B: "condômino", pela regra do roteiro.
- s6, "o crédito consiste também fora das coisas…": "também" não está no latim (*extra*); a nota explica que vem de Haloandro e das traduções de apoio. Leitura A: manter, com a nota. Leitura B: "fora das coisas" no corpo e o "também" só na nota.
- s45, nota: "Mommsen as supre" — o aparato diz *supplevi sec. B*; a primeira pessoa é do editor da edição (Mommsen, revisto por Krueger). Atribuição defensável; só registro.

### Observações
- s26: a tradução passa *coepit* (3.ª pessoa) para a 2.ª ("começaste a possuí-los"), com nota; aceitável.
- s65, nota: "Mommsen julga interpolado o trecho" — o aparato (n. 4) diz só *sed totum comma … insiticium*, sem nome; é juízo do editor, atribuição defensável.
- s66: "Depois que os coerdeiros adiram a herança" está no mais-que-perfeito simples (*adiram*), correto mas pouco usual; não alterado.

## D. 12.2 — Do juramento, seja voluntário, seja necessário, seja judicial

- Trechos lidos: 100 (s1–s100), todos contra o latim.
- Conferidos contra o scan (p. 162–166 da impressão; imagens n277–n281): s1–s15, s22–s28, s33, s39–s49, s63–s65, s71–s78, s87–s98 (cerca de 50 trechos), com o aparato das p. 162, 163, 164, 165 e 166 (notas 1–16). O latim confere; nenhuma correção.
- Cotejo: Scott (en), Otto-Schilling-Sintenis (de) e García del Corral (es) gravados e consultados em s9, s21, s33, s51; notas que citam o aparato conferidas na imagem (s3, s6, s9, s12, s15, s19, s22, s26–s29, s31, s33, s37, s45, s51, s67, s68, s82, s94, s97, s98). A afirmação de s21 sobre Scott ("should never be granted") confere.

### Corrigido
- s51, s82, s88 (notas) — antes: "*Basílicas*"; depois: "*Basílicos*"; motivo: forma fixada no brief; tipo: forma fixada (3 ocorrências).
- s82 — antes: "depois, jurar-se-lhe-á assim."; depois: "depois, assim se lhe jurará."; motivo: mesóclise, vedada pelo CRITERIOS; tipo: registro.
- s85, nota — antes: "\"Não lhe dará juízo\": negar-lhe-á a ação."; depois: "\"Não lhe dará juízo\": nega-lhe a ação."; motivo: mesóclise; tipo: registro.
- s53 — antes: "ainda que o pupilo não seja tido por perjurar"; depois: "ainda que não se considere que o pupilo perjura"; motivo: construção agramatical, calque de *non videatur peierare*; tipo: registro.
- s97, nota — antes: "os manuscritos mais recentes leem, nas duas passagens, *contentione*"; depois: "os manuscritos mais recentes leem *contentione* … na primeira passagem, e o aparato propõe a mesma leitura na segunda"; motivo: o aparato da p. 166 dá "(2) contentione dett." para a primeira ocorrência e "(4) contentione scr." (conjectura) para a segunda; tipo: nota.

### A decidir
- s9, *omne enim omnino licitum iusiurandum*: "todo juramento de todo lícito" (com *omnino* ligado a *licitum*). Leitura A: manter. Leitura B: "pois, em geral, todo juramento lícito…", com *omnino* sobre a frase inteira, como Otto-Schilling-Sintenis ("überhaupt ein jeder erlaubter Eid"); a forma atual soa também pouco natural.
- s65, *non sit commissa stipulatio*: "a estipulação não tenha incorrido". Leitura A: manter (a nota explica). Leitura B: "não se tenha incorrido na estipulação" ou "a estipulação não se tenha tornado exigível", mais natural em português.
- s94, *est enim iusta conventio, si quaelibet causa…*: o corpo traduz *si* por "ainda que", e a nota dá o literal. Leitura A: manter. Leitura B: "pois a convenção é justa, se qualquer causa foi trazida…" no corpo, com a explicação só na nota (CRITERIOS: nada se acrescenta ao texto).

### Observações
- s51, nota: "conjectura *deferentes* … apoiada nos Basílicos e também lição da Vulgata". O aparato (p. 164, n. 7) diz só "deferentes scr. cum B"; a menção à Vulgata não se apoia nele (talvez venha do latim de García del Corral; não conferi).
- s92: o aparato (p. 165, n. 5) registra que os Basílicos atribuem a lei a *Idem* (Paulo) em vez de *Ulpianus*; a tradução não anota. Sem consequência para o sentido.
- s99, nota: "a Vulgata, Haloandro e Monro leem *iuratum*": o aparato (p. 166, n. 6) diz só "iuratum S"; Haloandro não aparece ali.
- s16: "sucedido só na coisa" — o "só" é interpretativo (*etiamsi in rem successerint*), mas a nota o explica; não mexi.
- s99–s100: "dê-se a exceção", "o fiador esteja seguro" reproduzem o subjuntivo latino (*detur*, *sit*); aceitável, mas um pouco duro.

## D. 12.3 — Do juramento na lide

- Trechos lidos: 19 (s1–s19), todos contra o latim.
- Conferidos contra o scan (p. 166 da impressão; recortes p281): s3–s19 (c2a, c2b e rodapé), com o aparato da p. 166 (n. 8–16). O latim confere com a impressão.
- Cotejo: Vignali (it) em s4 (nota sobre *domini*). Notas que citam o aparato conferidas: s3 (*abnegata S*), s4 (*per scr.*, *postuletur F¹*, reordenação da n. 9), s13 (*iuris Krueger*, *delatione dett.*), s16 (*sic S, iuranti F*), s17 (*quae Hal.*): conferem.

### Corrigido
- s4, nota — antes: "Caracala e Sétimo Severo"; depois: "Caracala e Septímio Severo"; motivo: forma decidida pelo coordenador na revisão do livro I; tipo: forma fixada.

### A decidir
- s4, nota: "'Do dono' (*domini*): … a Vulgata lê *eum*". O aparato de 1889 não registra variante para *domini* (n. 11 é só *postuletur F¹*), e o texto da Vulgata impresso em Vignali (com Gotofredo) também traz *sed ad domini*. Leitura A: manter, se houver outra fonte. Leitura B: suprimir a frase "a Vulgata lê *eum*".

### Observações
- s2, s10, s19: acréscimos entre colchetes ("[se pune]", "[estima-se]", "[o juramento]", "[Respondeu que]") para completar elipses do latim; legíveis e marcados, mas o CRITERIOS pede que explicação vá para nota (mesma questão do livro I, D. 1.2 s26, decidida a favor dos colchetes).
- s15, *denique*: "por isso" é livre; "enfim" ou "assim" seriam mais literais. Não alterado.

## D. 12.4 — Da condictio por causa dada e causa não seguida

- Trechos lidos: 32 (s1–s32), todos contra o latim.
- Conferidos contra o scan (p. 167–168): s1–s7, s12–s13, s19, s26–s32, com o aparato das duas páginas (notas 1–12 da p. 167; 1–3 da p. 168).
- Cotejo: Vignali (it) e García del Corral (es) para as notas que citam Vignali, Favre, Haloandro e a margem da Florentina (s8, s13, s21, s28, s30); conferem, salvo s8.

### Corrigido
- s1 (latim) — antes: "causa secuta repeTitio cessat"; depois: "causa secuta repetitio cessat"; motivo: maiúscula espúria no meio da palavra, a impressão tem *repetitio*; tipo: latim.
- s5, nota — antes: "e as Basílicas"; depois: "e os Basílicos"; tipo: forma fixada.
- s8, nota — antes: "as Basílicas não têm as palavras 'que nasce deste contrato, isto é, a *condictio*', e Antoine Favre as atribui a Triboniano"; depois: "os Basílicos não têm as palavras 'isto é, a *condictio*', que Huber julga acréscimo de um glosador"; motivo: segundo Vignali (variantes do § 4), só *idest condictionem* falta nos Basílicos, e quem fala em glosador é Huber (*Eunomia Romana*); a atribuição de Favre a Triboniano é a do § 9 (s13), lida por engano no OCR em duas colunas; tipo: nota (e forma fixada, "Basílicos").
- s9 — antes: "no livro dos Pergaminos"; depois: "no livro dos *Pergaminhos*"; motivo: forma fixada e itálico de obra citada no corpo; tipo: forma fixada.
- s9 e s29 — antes: "no livro 11 dos Digestos", "no livro 5 dos Digestos"; depois: "dos *Digestos*"; motivo: itálico de obra citada no corpo (brief); tipo: registro.
- s23 (inscrição) — antes: "*Nerácio, Pergaminos, livro 2.*"; depois: "*Nerácio, Pergaminhos, livro 2.*"; motivo: forma fixada; tipo: forma fixada.

### A decidir
- nenhum.

### Observações
- s23: "no livro sobre os dotes" (*in libro de dotibus*, de Sérvio) poderia ir em itálico como título (*Dos dotes*); deixei como está, porque a obra não está na tabela do brief.
- Notas de s28 (Haloandro acrescenta *fecerit*, também à margem da Florentina) e s30 (*cum eo* em Haloandro): a primeira não está no aparato de 1889, vem de Vignali, e confere com ele; a segunda está no aparato (n. 3 da p. 168).

## D. 12.5 — Da condictio por causa torpe ou injusta

- Trechos lidos: 18 (s1–s18), todos contra o latim.
- Conferidos contra o scan (p. 168–169): s1–s15, com o aparato (n. 4–6 da p. 168; 1–3 da p. 169).
- Cotejo: aparato e Vignali para as notas de s1, s6, s12 e s17; conferem.

### Corrigido
- s5 (latim) — antes: "item si tibi dedero"; depois: "Item si tibi dedero"; motivo: início de parágrafo (§ 1), maiúscula na impressão; tipo: latim (sem efeito no sentido).
- s18, nota — antes: "esperar-se-ia a ação de compra"; depois: "seria de esperar a ação de compra"; motivo: mesóclise; tipo: registro.

### A decidir
- nenhum.

### Observações
- s2: *ita repeti potest, si* vertido "só pode ser repetido se"; o "só" interpreta *ita … si* e é a leitura corrente.

## D. 12.6 — Da *condictio* do indébito (s1-s61)

- Trechos lidos: 61 (s1–s61), todos contra o latim; inscrições conferidas uma a uma (todas certas).
- Conferidos contra o scan (p. 169–171 da impressão; recortes p284–p286): s3–s10, s18–s21, s21–s30, s35–s41, s47–s58, com o aparato das p. 169, 170 e 171 (cerca de 40 dos 61 trechos).
- Cotejo: de (Otto-Schilling-Sintenis), en (Scott), fr (Hulot), es (García del Corral) em s18, s21, s37, s54, s56; as afirmações das notas sobre Hulot e o alemão em s21 e s54 conferem.

### Corrigido
- s18 — antes: "o fiador aceito pelo escravo fica obrigado, e o penhor dado por ele ficará obrigado"; depois: "o fiador aceito em favor do escravo fica obrigado, e o penhor dado em favor dele ficará obrigado"; motivo: *pro servo acceptus*, *pro eo datum* = em favor do escravo, por um terceiro; "dado por ele" fazia do escravo o autor do penhor (Otto-Schilling-Sintenis "für den Sclaven", Scott "accepted for the slave"); tipo: sentido.
- s24 e s25 (latim) — antes: "condicione autem existente", "die existente"; depois: "exsistente" nas duas; motivo: grafia da impressão (p. 170, col. 1); tipo: latim.
- s8 — antes: "e não se há de esperar depois" (e na nota "Não se há de esperar"); depois: "e não se deve esperar depois" / "Não se deve esperar"; motivo: CRITERIOS (o "há de" é a construção que ele dá como arcaísmo); tipo: registro.
- s27 — antes: "uma condição que certamente se há de verificar"; depois: "que certamente se verificará"; motivo: idem; tipo: registro.
- s25, nota — antes: "equivale a uma condição (trecho 18)"; depois: "(D. 12.6.18)"; motivo: o trecho 18 é D. 12.6.13; a lei que trata da condição incerta é D. 12.6.18 (trecho 27); tipo: nota.
- s55, nota — antes: "*heredi* … na Florentina corrigida e nos manuscritos mais recentes"; depois: "na Florentina corrigida e na Vulgata"; motivo: o aparato (n. 2 da p. 171) diz "heredi F²S", e S é a Vulgata, não os *dett.*; tipo: nota.

### A decidir
- s56, *et ideo nec volens quis reddere potest*: a tradução põe "ninguém os pode restituir, nem querendo" (quem recebeu os serviços não os devolve), e a nota admite que as seis traduções de apoio vertem "prestar" (o liberto não pode prestar de novo os mesmos serviços). Leitura A: manter "restituir", com a nota. Leitura B: "ninguém os pode prestar [de novo], nem querendo", como todas as traduções de apoio, deixando a outra leitura na nota.
- s38, *retineri tamen atque compensari in causam iudicati*: "retido e imputado no que é devido pelo julgado". Leitura A: manter. Leitura B: "retido e compensado", mais literal (*compensare*).

### Observações
- s10, nota: "Brenkman considera intruso o *in-*" não se apoia no aparato (n. 7 da p. 169 só diz "indebitum F²"); não pude conferir a fonte. Do mesmo modo, em s18 a menção a Pothier e, em s25, a conjectura de Cujácio e Everardo Otto (*die non existente*/*die pendente*) não estão no aparato de 1889.
- s56: o aparato (n. 3 da p. 171) registra *vel* de Cujácio por *veluti* ("como de pintura"); a nota não o menciona; irrelevante para o sentido.
- s22, nota: "*Basílicos*" em itálico (o aparato diz "sec. B"); forma certa.
- s30, nota: atribui a Scott a leitura "cada moeda era em parte minha"; Scott diz "in coin, part of which belongs to another and part of it to me", que é a leitura de Hulot e Monro; só o fecho ("not for half of each share") sugere a outra. Convém rever a frase da nota (não corrigi: a leitura de Scott é ambígua).
- s57, nota: Scott ("Where anyone stipulates with me for ten *aurei* or Stichus, and I pay him five") faz de *stipulatus* o credor, mas o pagador continua sendo o devedor; o sentido do caso é o mesmo da tradução.

## D. 12.6 — Da condictio do indébito (s62-s122)

- Trechos lidos: 61 (s62–s122; o arquivo termina em s122), todos contra o latim.
- Conferidos contra o scan (p. 171–174 da impressão; recortes p286–p289): s64–s69, s70–s73, s78–s87, s93, s98–s104, s110–s122 (cerca de 40 trechos), com o aparato das p. 171 (n. 9–13), 172 (n. 1–6), 173 (n. 1–9) e 174 (n. 1–6). O latim confere com a impressão; nenhuma correção de latim.
- Cotejo: Hulot (fr), Scott (en) e Vignali (it) em s66 (nota sobre *pietas*); as afirmações da nota sobre Hulot ("amitié maternelle") e Scott ("duty") conferem. Notas que citam o aparato conferidas: s64, s69, s81, s86, s93, s96, s98, s101, s105, s109, s110, s113, s114, s116, s121, s122.

### Corrigido
- s66 — antes: "Se uma mulher estiver na opinião de que se crê obrigada por um dote"; depois: "Se uma mulher estiver convencida de que está obrigada por um dote"; motivo: calque redundante de *in ea opinione sit, ut credat*; tipo: registro.
- s93 — antes: "deram-se-me os dez"; depois: "foram-me dados os dez"; motivo: ênclise dupla arcaizante; tipo: registro.
- s73, nota — antes: "apoiada nas Basílicas"; depois: "apoiada nos Basílicos"; motivo: forma fixada do brief; tipo: forma fixada.
- s64, nota — antes: "*solutum* na Florentina corrigida e nos manuscritos mais recentes"; depois: "… e na Vulgata"; motivo: o aparato traz *solutum F²S*; S é a tradição da Vulgata, não os *dett.*; tipo: nota.
- s80, nota — antes: "(L. 40 pr.)"; depois: "(D. 12.6.40 pr.)"; e s96, nota — antes: "(L. 48)"; depois: "(D. 12.6.48)"; motivo: uniformidade com as demais remissões do título (D. 12.6.10, D. 12.6.33 etc.); tipo: nota.

### A decidir
- s99 (*Servo manumisso fideicommissum ita reliquit*): "Deixou a um escravo que manumitira". O mais-que-perfeito sugere alforria anterior ao testamento; o contexto (*si ad libertatem ex testamento pervenerit*) indica escravo manumitido no próprio testamento. Leitura A: manter. Leitura B: "Deixou ao escravo que manumitiu (no testamento) um fideicomisso…".
- s115 (*si nesciens, non teneberis*): a tradução acrescenta "pelo preço" ("não ficarás obrigado pelo preço, mas sim pelos serviços…"). O acréscimo esclarece e é sentido seguro, mas não está no latim. Leitura A: manter. Leitura B: "não ficarás obrigado, mas sim [obrigado] por causa dos serviços…", com a explicação em nota.

### Observações
- s66, nota: "Cujácio lê *mater*" não está no aparato de 1889 (p. 171); não pude conferir a fonte. Hulot ("amitié maternelle") entende a mãe que dota a filha, como a nota diz.
- s114, nota: o aparato só registra *locare F* (n. 8); a lição *locare potui* atribuída à Vulgata não está no aparato (pode vir das traduções de apoio; não conferido).
- s98, nota: a atribuição de *perempta* à edição de Turim é de García del Corral; o aparato só dá *empta FS* (n. 3). Correta quanto ao aparato.
- s105: inscrição *de casibus* confere com a impressão ("Gaio, Casos, livro único", forma do brief).

## D. 12.7 — Da condictio sem causa

- Trechos lidos: 9 (s1–s9), todos contra o latim.
- Conferidos contra o scan (p. 174): s5–s9, com o aparato (n. 7–10).
- Cotejo: García del Corral (es) e Vignali (it) para as notas de s5, s6 e s8 (*pretium vestimenti* da Vulgata, *in quinque* da Florentina segundo Vignali, *reor* da Vulgata); conferem com essas edições, embora não estejam no aparato de 1889.

### Corrigido
- nenhum.

### A decidir
- nenhum.

### Observações
- s4, nota: "Monro traduz 'circunstâncias equivalentes'" não foi conferida (Monro não aberto).
