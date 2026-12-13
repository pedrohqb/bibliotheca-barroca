# Roteiro: produzir um título do Digesto

Para cada sessão ou agente que produz títulos de `obras/iustinianus-digesta/`. Leia antes `CRITERIOS.md` e `docs/plano-digesto.md`, e veja como modelo `la/d01-03.md`, `pt/d01-03.md` e `pt/d01-05.md`. **Sem debate com IA** (decisão do Pedro).

**Modelos** (decisão do Pedro, 2026-12-01, pelo teste `testes/digesto-sonnet-2026-12/`): os passos 1 a 3 (latim e conferência no scan) são de agente Opus; os passos 4 e 5 (apoio e tradução) são de agente Sonnet (`model: "sonnet"`), que recebe o latim já conferido. O coordenador confere cada entrega do Sonnet: as formas fixadas deste roteiro (inscrições, nomes das obras, termos) e, contra o latim, os passos difíceis, porque os erros do Sonnet no teste foram de sentido e de registro (passo obscuro, frase agramatical, calque latinizante). Fidelidade e cuidado acima da velocidade: "não é trabalho porco".

## Regras de convivência (vários agentes ao mesmo tempo)

- Mexa **só** em `obras/iustinianus-digesta/la/<id>.md` e `pt/<id>.md` dos títulos que lhe foram dados. Não edite `glossario.json`, `catalogo.json`, `tools/`, `docs/`, nem outros títulos.
- **Não faça commit, pull nem push.** Quem coordena revisa e publica.
- Arquivos de trabalho (imagens) numa pasta própria em `~/bibliotheca-fontes/iustinianus-digesta/trabalho/<sua-sigla>/` (o `/tmp` é pequeno e enche); apague as imagens ao terminar.

## Arquivos grandes e o gateway RBSA

O plugin RBSA bloqueia o Read de arquivos grandes sem escopo de matéria. O Pedro autorizou (2026-11-26) o escopo **`bibliotheca-digesto`** para este projeto. Para ler um arquivo grande (o latim do título, um trecho de apoio gravado em arquivo, o texto do Monro), use o próprio gateway, que é o caminho que o hook indica:

```bash
G=/home/pedro/.config/Claude/local-agent-mode-sessions/23ada305-0089-46dc-a243-480414eaf0ab/41c28055-8a47-48f2-af87-b710a99f52c8/rpm/plugin_012XZmQG5sC1KBYb8AYbbbsF/context_gateway_cli.py
python3 $G --matter bibliotheca-digesto index <arquivo>
python3 $G --matter bibliotheca-digesto read <arquivo> --start 0 --limit 10
```

Reindexe depois de alterar o arquivo. Para PDF com folhas sem texto (o Monro), o próprio gateway tem a opção `index --permitir-folhas-sem-texto` (conferência por folha): use-a; nunca extraia nem recorte o PDF por fora (pdftotext, pdfseparate, pdfunite). Para corrigir o latim de um arquivo grande, aplique as substituições por um script Python (pares "antes"/"depois", com `assert antes in texto`). Nunca contorne o hook por outro caminho (cat, cópia, pdftotext para ler o que ele barrou).

## Passos

1. **Latim:** `python3 tools/digesto.py latim <id>`.
2. **Scan:** `python3 tools/digesto.py paginas <id> <pasta>`; leia os recortes com Read, na ordem (página por página: `c1a`, `c1b`, `c2a`, `c2b`, e `pe` para o fim das colunas e o aparato). As páginas pares e ímpares têm margens diferentes; se um recorte cortar letras, refaça o recorte com Pillow.
3. **Conferência do latim, linha a linha, contra a impressão de 1889, que prevalece.** A transcrição digital erra com frequência:
   - maiúscula depois de ponto: a impressão só usa maiúscula no início de cada parágrafo (pr., §) e nos nomes próprios (`est autem`, `Celsus`, `Titius`, `Arescusa`);
   - inscrições: siga a impressão (*Idem* quando é o mesmo autor da lei anterior; numerais como impressos: `libro XVII`, `libro vicensimo quinto`, `libro tertio decimo`), e corrija *opinionem*/*opinionum* e afins;
   - palavras erradas ou omitidas, variantes de edições posteriores, `[sic]` e glosas entre aspas da fonte digital (ex.: `necessariam "necessarium"` → `necessariam`), duplicações;
   - `*potius*` e outros itálicos espúrios: tire os asteriscos (o itálico só marca a inscrição, no início da lei);
   - **grego**: a fonte digital o translitera; redigite-o da impressão, com acentos e espíritos, sem asteriscos;
   - aspas da impressão: ‘…’; `v`/`u` como na impressão (`firmauit`, `ueluti`, quando impressos assim);
   - ajuste `colunas:` no cabeçalho para as páginas impressas que o título ocupa (ex.: `7-8`).
   Mantenha `transcricao: provisoria`. Divergência que mude o sentido: nota na tradução (`@n`), dizendo o que a fonte digital lia.
4. **Apoio (obrigatório, trecho a trecho, não só nos passos difíceis):** `python3 tools/digesto.py apoio <id> de`, `... es`, `... it`, `... en` (alemão Otto-Schilling-Sintenis, espanhol García del Corral, italiano Vignali, Scott). Grave a saída de cada língua em arquivo (`... apoio <id> es > <pasta>/es.txt`; não há mais corte) e leia os trechos correspondentes a cada lei, sobretudo nos passos difíceis. Monro (livros 1-15): leia pelo gateway o PDF com OCR, já indexado: `/home/pedro/bibliotheca-fontes/iustinianus-digesta/apoio/ocr/monro/monro-vol01-ocr.pdf` (livros 1-6) e `monro-vol02-ocr.pdf` (7-15). Nas edições bilíngues (espanhol, italiano) o vernáculo de um título pode vir depois do latim do título seguinte; o `apoio` mostra uma margem de 600 linhas além do título seguinte: procure ali o fim do seu título. No italiano, o OCR mistura latim, italiano e notas de Gotofredo: leia com atenção, e mais devagar. **Onde o OCR (italiano ou francês) estiver ilegível, abra a página como imagem** (pdftoppm no PDF de `apoio/pdf/`, página localizada contando as quebras \f do txt) — não deixe lacuna de cotejo. Siglas do aparato de Mommsen: F = Florentina; S = manuscritos da tradição secundária (Vulgata); *scr.* = *scribendum*, proposta de editor; *ins.* = inserir; *del.* = suprimir. **Hulot (francês):** `python3 tools/digesto.py apoio <id> fr` mostra as páginas do OCR (os 7 tomos estão prontos); entra no cotejo como as demais. O índice do Hulot é aproximado: confira se a página mostrada começa de fato no seu título (rubrica "TITRE ..."); se não, procure-o em `apoio/ocr/hulot-pdf/hulot-tomoN.txt` (páginas separadas por \f) e informe a página certa no relatório. Página do PDF ≈ página do OCR + 5 no tomo I, + 4 no tomo II; nos demais, confira. Datas no `processo`: Hulot (1803) tomo I, (1804) tomos II-IV, (1805) tomos V-VII. O OCR é de qualidade média; diante de dúvida, abra a página no PDF (`apoio/pdf/hulot-tomoN.pdf`). No `processo`, liste **só** as traduções efetivamente cotejadas; Otto-Schilling-Sintenis: 1839 para os livros 1-11 (vol. 1, 2. ed.), 1830-1832 para os demais.
5. **Tradução** em `pt/<id>.md`, trecho a trecho, com os mesmos `@sN` (sem a referência):
   - cabeçalho: `id`, `livro: Livro <ordinal por extenso>` (Livro primeiro, Livro segundo… Livro quinquagésimo), `livro_curto: Livro <romano>`, `capitulo: Título <romano>` (livros 30-32: `Título único`), `titulo` em português, `tradutor: Pedro H. Q. Barreto`, `processo: Primeira versão com Claude, feita do latim e cotejada com as traduções de <as efetivamente usadas, com ano>`, `estado: cotejada`;
   - inscrição no início do primeiro trecho de cada lei, em itálico: `*Ulpiano, Comentários ao edito, livro 11.*` — autor em português, obra em português, livro em algarismo arábico; `livro único` para *libro singulari*; *Idem* vira o nome do autor;
   - registro do `CRITERIOS.md`: português culto, legível, atual; sem arcaísmos nem inversões; fidelidade antes da elegância; nada se acrescenta ao texto (explicação vai em `@n`); grego traduzido no corpo e citado em nota;
   - termos do `glossario.json` sempre na forma fixada; termo técnico recorrente fora do glossário: escolha uma forma, use-a sempre e **informe-a no relatório** (não edite o glossário);
   - notas (`@n`) curtas e úteis: instituto pouco conhecido, etimologia, leitura divergente, divergência entre as traduções de apoio que dependa da interpretação, ponto em que o texto está corrompido (use o aparato do rodapé). Não encha de notas óbvias;
   - nomes de ações: em latim na primeira ocorrência do título, com tradução.
6. `node tools/validar.mjs`: nenhum erro no seu título; aviso de glossário resolvido (forma fixada) ou explicado em `@n`.

## Nomes das obras nas inscrições (use sempre estes)

| Latim | Português |
|---|---|
| institutionum | Instituições |
| regularum | Regras |
| definitionum | Definições |
| enchiridii | Manual |
| iuris epitomarum / epitomarum | Epítomes do direito |
| ad Sabinum | Comentários a Sabino |
| ad edictum | Comentários ao edito |
| ad edictum provinciale | Comentários ao edito provincial |
| ad edictum aedilium curulium | Comentários ao edito dos edis curuis |
| ad legem duodecim tabularum | Comentários à Lei das Doze Tábuas |
| ad legem Iuliam et Papiam | Comentários à Lei Júlia e Pápia |
| ad legem Cinciam | Comentários à Lei Cíncia |
| ad Plautium | Comentários a Plaucio |
| ad Quintum Mucium | Comentários a Quinto Múcio |
| digestorum | Digestos |
| quaestionum | Questões |
| responsorum | Respostas |
| disputationum | Disputas |
| sententiarum | Sentenças |
| membranarum | Pergaminhos |
| pandectarum | Pandectas |
| opinionum | Pareceres |
| fideicommissorum | Fideicomissos |
| excusationum | Escusas |
| epistularum | Cartas |
| de officio proconsulis | Do ofício do procônsul |
| de iure singulari | Do direito singular |
| de portionibus, quae liberis damnatorum conceduntur | Das porções concedidas aos filhos dos condenados |
| ex Cassio | Extratos de Cássio |
| ex Plautio | Extratos de Plaucio |
| differentiarum | Diferenças |
| de officio consulis | Do ofício do cônsul |
| rerum cottidianarum sive aureorum | Coisas cotidianas ou Áureos |
| ex variis lectionibus | Leituras várias |
| de censibus | Dos censos |
| de officio praefecti praetorio / urbi / vigilum | Do ofício do prefeito do pretório / da cidade / dos vigias |
| de officio quaestoris | Do ofício do questor |
| de omnibus tribunalibus | De todos os tribunais |
| de officio praesidis | Do ofício do governador |
| de cognitionibus / cognitionum | Das cognições / Cognições |
| de iudiciis publicis | Dos juízos públicos |
| de officio adsessorum | Do ofício dos assessores |
| ad edictum monitorium | Comentários ao edito monitório |
| de poenis | Das penas |
| de appellationibus | Das apelações |
| ad Vitellium | Comentários a Vitélio |
| ad formulam hypothecariam | Comentários à fórmula hipotecária |
| epitomarum Alfeni (Vari) digestorum | Epítomes dos Digestos de Alfeno (Varo), conforme a impressão |
| adsessoria (citada) | Assessórios |
| lectiones (citadas) | Leituras |
| semestria | Semestres |
| de heurematicis | Das descobertas |
| de verborum obligationibus | Das obrigações verbais |
| de officio consularium | Do ofício dos consulares |
| de casibus | Casos |
| posteriorum a Iavoleno epitomatorum | Posteriores epitomados por Javoleno |
| pithanon a Paulo epitomatorum | Prováveis epitomados por Paulo |
| ex posterioribus Labeonis | Extratos dos Posteriores de Labeão |
| stipulationum | Estipulações |
| de liberali causa edicti urbici | Da causa liberal, do edito urbano |
| epitomarum/epitomatorum Alfeni digestorum | Epítomes dos Digestos de Alfeno |
| ex Minicio | Extratos de Minício |
| Papiniani quaestionum notae | Notas às Questões de Papiniano |
| de interdictis | Dos interditos |
| ad legem Glitiam | Comentários à Lei Glícia |
| de inofficioso testamento | Do testamento inoficioso |
| de praescriptionibus | Das prescrições |
| decretorum | Decretos |
| brevium | Breves |
| de enucleatis casibus | Casos esclarecidos |
| epistularum et variarum lectionum | Cartas e leituras várias |
| Posteriora (Labeão) | Posteriores |
| ad Neratium | Comentários a Nerácio |
| manualium | Manuais |
| de adulteriis | Dos adultérios |
| ad Urseium Ferocem | Comentários a Urseio Feroz |
| ad Minicium | Comentários a Minício |
| de constitutionibus / constitutionum | Das constituições |
| Iuliani digestorum notae | Notas aos Digestos de Juliano |
| publicorum (iudiciorum) | Dos juízos públicos |
| ad legem vicensimam hereditatium | Comentários à Lei do vigésimo das heranças |
| ex lege Rhodia | Da Lei Ródia |
| senatus consultorum | Dos senatus-consultos |

Obra que não esteja na tabela: escolha a forma (título em português, sem "Livro de"), use-a e informe-a no relatório.

## Formas já fixadas fora do glossário (use-as)

Nomes de juristas: Pomponio (sem acento, como em todas as inscrições já publicadas), Emílio Macro (*Aemilius Macer*), Cévola, Mauriciano, Venuleio Saturnino, Licínio Rufino, Calístrato, Hermogeniano, Próculo, Trifonino, Paulo, Ulpiano, Papiniano, Juliano, Celso, Marciano, Modestino, Gaio, Florentino, Javoleno, Africano, Nerácio, Marcelo, Labeão.


*libertinus* e *libertus*: liberto · *ingenuus*: ingênuo · *adrogatio*, *adrogare*, *adrogator*: ad-rogação, ad-rogar, ad-rogante · *adoptio*: adoção · *emancipatio*: emancipação · *adgnatio*, *adgnatus*: agnação, agnado · *cognatio*, *cognatus*: cognação, cognado · *adfinitas*: afinidade · *suus heres*: herdeiro seu · *satisdatio*: satisdação · *cautio*: caução · *servus publicus*: escravo público · *actio utilis*: ação útil · *legis actio*: ação da lei · *postliminium*: pós-limínio · *pupillus*: pupilo · *impubes*: impúbere · *fideicommissum*: fideicomisso · *divi fratres*: os divinos irmãos · *res sacrae/religiosae/sanctae*: coisas sagradas/religiosas/santas · *universitas*: coletividade · *in bonis*: no patrimônio · *res corporales/incorporales*: coisas corpóreas/incorpóreas · *praedium*: prédio · *fundus*: terreno · *servitus* (predial): servidão; (da pessoa): escravidão · *praeses*: governador · *potestas*: poder · *patria potestas*: poder paterno · *pater/filius familias*: pai/filho de família · *iustae nuptiae*: justas núpcias · *vulgo concepti*: concebidos fora do casamento · *furiosus*: louco · *imperium*: poder de mando · *iurisdictio*: jurisdição · *edictum*: edito · *ius dicere/reddere*: declarar o direito · *in ius vocare*: chamar a juízo · *prudentes*: jurisconsultos · *res iudicata*: coisa julgada · *senatus consultum*: senatus-consulto · *princeps*: príncipe · *divus*: divino · *imperator*: imperador · *consularis*: consular · *praefectus praetorio*: prefeito do pretório · *praefectus urbi*: prefeito da cidade · *praefectus vigilum*: prefeito dos vigias · *magister equitum*: mestre da cavalaria · *a libellis*/*magister libellorum*: (mestre) das petições · *clarissimus*: claríssimo · *officium*: ofício · *relegatio*, *deportatio*: relegação, deportação · *in metallum*: (condenação) às minas · *quaestio* (tortura): tortura · *in integrum restitutio*: restituição integral · *interdictum*: interdito · *argentarius*: banqueiro · *nummularius*: cambista · *insula*: prédio de aluguel · *lex Iulia repetundarum*: Lei Júlia de repetundas · *imperium*: império · *merum/mixtum imperium*: mero/misto império · *ius reddere*: declarar o direito (como *ius dicere*) · *iudicium*: juízo · *iudex*: juiz · *bonorum possessio*: posse dos bens · *missio in possessionem*: imissão na posse · *causa cognita*: com conhecimento de causa · *mandata* (do príncipe): instruções · *cognitio*: cognição · *adsessor*: assessor · *procurator Caesaris*: procurador de César · *iuridicus*: jurídico · *legatus* (cargo): legado · *proconsul*: procônsul · *praefectus Augustalis*: prefeito augustal · *feriae*: férias · *dilatio*: dilação · *edere/editio*: exibir/exibição · *argentarius*: banqueiro · *rationes*: contas · *instrumentum*: documento · *transactio*: transação · *oratio* (do príncipe): discurso · *acceptilatio*: aceitilação · *constitutum*: constituto · *cautio de rato*: caução de ratificação · *condictio*: em latim, com nota · *in solidum*: pelo todo · *satisdatio/satisdare*: satisdação/prestar satisdação · *fideiussor*: fiador · *iudicio sisti*: comparecer em juízo · *iudicatum solvi*: de que se pagará o julgado · *actio noxalis*: ação noxal · *actio in factum*: ação *in factum* · *actio iniuriarum*: ação de injúrias · *duo rei*: correus · *dominus litis*: dono da lide · *metus*: medo · *vis*: violência · *actio quod metus causa*: ação por causa do medo · *quadruplum/simplum*: quádruplo/simples · *actio arbitraria*: ação arbitrária · *hereditatis petitio*: petição de herança · *actio ad exhibendum*: ação de exibição · *replicatio*: réplica · *noxae deditio*: abandono noxal · *actio in rem/in personam*: ação real/pessoal · *ratum habere*: ter por válido · *pollicitatio*: promessa unilateral · *postulare*: postular · *advocatus*: advogado · *infamia*: infâmia · *ignominia*: ignomínia · *existimatio*: reputação · *sponsalia*: esponsais · *iudex pedaneus*: juiz pedâneo · *stellionatus*: estelionato · *negotiorum gestio*: gestão de negócios · *negotiorum gestor*: gestor de negócios · *universitas*: coletividade · *corpus*: corporação · *collegium*: colégio · *municipes*: munícipes · *actor* (de coletividade, cidade): agente · *syndicus*: síndico · *ordo* (decurional): conselho · *peculium*: pecúlio · *procurator*: procurador · *defensor*: defensor · *mandatum*: mandato · *litis contestatio*: contestação da lide · *ratihabitio*: ratificação · *actio iudicati*: ação do julgado · *procurator in rem suam*: procurador em causa própria · *capitis deminutio*: diminuição de cabeça (máxima, média, mínima) · *dolus malus*: dolo mau · *actio de dolo*: ação de dolo · *expromissor*: expromitente · *decuriones*: decuriões · *aqua et igni interdictio*: interdição da água e do fogo · *minor (viginti quinque annis)*: menor (de vinte e cinco anos) · *curator*: curador · *cura*: curatela · *circumscribere*: ludibriar · *circumvenire*: enganar · *decipere*: iludir · *captio*: prejuízo · *lex commissoria*: cláusula comissória · *usucapio*: usucapião · *captivitas*: cativeiro · *alienatio*: alienação · *rei publicae causa abesse*: estar ausente a serviço do Estado · *damnum infectum*: dano iminente · *redhibitio*: redibição · *arbiter*: árbitro · *compromissum*: compromisso · *receptum*: em latim · *nauta*: nauta · *exercitor*: armador · *caupo*: estalajadeiro · *stabularius*: dono de estábulo · *institor*: preposto · *forum*: foro · *domicilium*: domicílio · *actor/reus* (no processo): autor/réu · *petitor*: demandante · *agere/conveniri*: demandar/ser demandado · *iudex datus*: juiz dado · *lis*: lide · *litigator*: litigante · *sententia* (do juiz): sentença · *intentio*: pretensão · *praedo*: usurpador (≠ *malae fidei possessor*, possuidor de má-fé) · *viator*: oficial de diligências · *querella inofficiosi testamenti*: querela de testamento inoficioso · *exheredatio*: deserdação · *praeterire*: preterir · *quarta/debita portio*: quarta/porção devida · *statuliber*: estatulíbero · *centumviri*: centúnviros · *testamenti factio*: capacidade de fazer testamento · *pro herede/pro possessore*: como herdeiro/como possuidor · *bonae/malae fidei possessor*: possuidor de boa-fé/de má-fé · *locupletior factus*: enriquecido · *universitas* (patrimonial): universalidade · *actio Publiciana*: ação publiciana · *ager vectigalis*: campo vectigal · *emphyteusis*: enfiteuse · *fructuarius*: usufrutuário · *nuda proprietas*: nua-propriedade · *uti frui*: usar e fruir · *usuarius*: usuário · *salva rerum substantia*: salva a substância das coisas · *cautio fructuaria*: caução usufrutuária · *in iure cessio*: cessão em juízo · *traditio*: tradição · *dies (legati) cedit*: corre o dia do legado · *dies venit*: o dia chega · *boni viri arbitratu*: a arbítrio de um homem de bem · *coniunctim/separatim*: conjuntamente/separadamente · *collegatarius*: colegatário · *ius adcrescendi*: direito de acrescer · *consolidatio*: consolidação · *non usus*: não uso · *actio confessoria/negatoria*: ação confessória/negatória · *evictio*: evicção · *custodia*: guarda · *nomina*: créditos · *superficies*: superfície · *villa*: casa de campo · *operae*: serviços · *familia* (escravos): escravaria · *penus*: provisões · *colonus*: colono · *merces*: aluguel · *legatarius*: legatário · *heres ex asse*: herdeiro do todo · *adire hereditatem*: adir a herança · *praeiudicium*: prejulgamento · *in litem iurare*: jurar na lide · *rei vindicatio*: reivindicação · *accessio*: acessão · *ius tollendi*: direito de retirar · *officium iudicis*: ofício do juiz · *stipulatio de evictione*: estipulação de evicção · *praedium dominans/serviens*: prédio dominante/serviente · *iter*: passagem · *actus*: caminho de gado · *via*: estrada · *aquae ductus*: aqueduto · *aquae haustus*: tirada de água · *altius (non) tollendi*: de (não) elevar mais alto · *oneris ferendi*: de suportar carga · *tigni immittendi*: de meter trave · *stillicidium*: goteira · *flumen* (do telhado): jorro · *luminum*: de luzes · *prospectus*: vista · *rivus*: rego · *socius* (condomínio): condômino · *praetorium*: solar · *cenaculum*: sobrado · *horreum*: armazém · *pauperies*: dano causado por animal · *lex Aquilia*: Lei Aquília · *damnum iniuria datum*: dano causado injustamente · *actio damni iniuriae*: ação de dano causado injustamente · *culpa*: culpa · *imperitia*: imperícia · *noxa*: noxa · *noxa caput sequitur*: a noxa segue a pessoa · *noxae dedere*: entregar por noxa · *noxae deditio*: abandono noxal · *familiae erciscundae*: partilha da herança · *adiudicatio*: adjudicação · *condemnatio*: condenação · *coheres*: coerdeiro · *praestationes personales*: prestações pessoais · *collatio*: colação · *mensor*: agrimensor · *praecipere*: tomar por precípuo · *praelegare*: prelegar · *litis aestimatio*: estimação da lide · *stipulatio duplae*: estipulação do dobro · *ipso iure*: de pleno direito · *munera publica*: encargos públicos · *res creditae*: coisas creditadas · *creditum*: crédito · *mutuum*: mútuo · *iusiurandum*: juramento · *deferre/referre iusiurandum*: deferir/referir o juramento · *sors*: capital · *indebitum*: indébito · *solutio*: pagamento · *repetere*: repetir · *naturalis obligatio*: obrigação natural · *condicere*: reclamar pela *condictio* · *ob turpem causam*: por causa torpe · *causa data causa non secuta*: por causa dada e causa não seguida · *expromittere*: prometer como expromitente · *conservus*: coescravo · *servus hereditarius*: escravo da herança · *socius* do escravo comum: "sócio" quando o texto fala em *societas*, senão "condômino" · *commodatum*: comodato · *pignus*: penhor · *actio pigneraticia*: ação pignoratícia · *hypotheca*: hipoteca · *usurae*: juros · *vis maior*: força maior · *periculum*: risco · Basílicos (não "Basílicas") · *pro rei qualitate*: conforme a natureza da causa · *iter aquae*: passagem da água · *ire agere*: ir e conduzir · *luminibus officere*: prejudicar as luzes · *precario*: a título precário · *quasi possessio*: quase posse · *usurpare* (servidão): manter pelo uso · *lex* (da tradição, da venda): cláusula · *receptio*: reserva.

Livro XIV-XV (mantenha nos títulos seguintes): *exercitor* armador · *magister navis* mestre do navio · *exercere navem* explorar o navio · *praeponere*, *praepositus*, *praepositio* prepor, preposto, preposição · *actio exercitoria*, *institoria*, *tributoria* ação exercitória, institória, tributória · *tributum*, *tribuere*, *in tributum vocare* repartição, repartir, chamar à repartição · *vector* passageiro · *iactus* alijamento · *lex Rhodia* Lei Ródia · *collatio* (D. 14.2) rateio · *vilicus* feitor · *dispensator* tesoureiro · *tabernarius* lojista · *mensa* banca · *instrumentum* (de loja ou navio) equipamento · *scientia*/*patientia* ciência/tolerância · *vicarius* vicário · *senatus consultum Macedonianum* senatus-consulto Macedoniano · *naturalis obligatio* obrigação natural · *castrense peculium* pecúlio castrense · *mutuum* mútuo · *intercedere*, *intercessio* interceder, intercessão · *in id quod facere potest* naquilo que pode pagar · *actio de peculio* ação de pecúlio · *de in rem verso* do que reverteu em proveito · *quod iussu* por ordem · *iubere* ordenar · *fideiubere* fazer-se fiador · *chirographum* quirógrafo · *annus utilis* ano útil · *sui iuris* de direito próprio · *tutore auctore* com a autoridade do tutor · *experiri* demandar · *aes alienum* dívida · *nomen* (crédito) crédito · *usurae* juros · *dominus* do escravo senhor, do negócio ou do navio dono · *extraneus* estranho · Volúsio Meciano · Macedão.

Remissões a autores antigos (Tácito, Suetônio etc.) em nota só depois de conferidas numa edição; nunca de memória.

Erro tipográfico evidente da impressão: mantenha-o no latim e explique em `@n` (ex.: D. 8.5.12 *signa* por *tigna*). Títulos de obras citados no corpo do texto vão em itálico (*Questões*, *Das estipulações*). Livros 11 a 19: "Livro undécimo", "Livro duodécimo" … "Livro décimo nono". Subparágrafos com letra (1a, 3a…): trecho próprio quando a impressão os abre em linha nova; senão, ficam dentro do trecho.

**Cotejo trecho a trecho com TODAS as traduções (alemão, italiano, espanhol, Scott, Monro) é obrigatório em todos os títulos, inclusive os longos.** Relatórios que digam "consultei só nos passos difíceis" voltam para refazer.

## Relatório final (curto)

Para cada título: número de trechos; correções de latim que mudam o sentido (uma linha cada); leituras duvidosas (`[?]`); formas novas de termos técnicos e de nomes de obras; problemas que você não resolveu.

## Decisões de uniformidade (2026-12-12, tomadas pelo coordenador a pedido do Pedro: "Resolva você")

Valem para a obra inteira; onde o texto já publicado diverge, a uniformização é mecânica e se faz numa passada própria.

- **Número do livro citado no corpo do texto:** em algarismo arábico, com o título da obra em itálico (*Digestos*, livro 12). Nas inscrições vale a regra de sempre.
- ***noxae dedere***: "entregar por noxa"; *noxae deditio*: "abandono noxal". D. 9.1 e 9.2 ainda dizem "dar em abandono noxal" para o verbo: uniformizar.
- ***Macer***: segue a impressão. *Aemilius Macer* → "Emílio Macro"; só *Macer* → "Macro". Nenhuma mudança em massa.
- ***fideiubere***: **"afiançar"** (98 ocorrências, D. 17.1 inteiro, com nota de s1). "Fazer-se fiador" (5 ocorrências) só onde o contexto pede a locução. A regra anterior do roteiro ("fazer-se fiador") fica revogada.
- ***testamenti factio***: "capacidade de testar" (54 ocorrências, contra 7 da forma anterior "capacidade de fazer testamento").
- **Venuleio**: "Venuleio Saturnino" em toda inscrição; ocorrências só "Venuleio" por uniformizar.
- **Já uniformizados em todo o corpus** (commit "Digesto: uniformiza Basílicos…"): "Basílicos" (nunca "Basílicas"); "autoridade do tutor" (*tutore auctore*; nunca "autorização"); "Tuberão"; "coliberto"; "conjectura/conjecturar".
- **"há de" + infinitivo:** não é erro; corrige-se só o que soa pesado ou arcaizante, caso a caso. Mesóclises, ênclises duplas e as contrações "mo/to/lho/lhos" continuam proibidas.
- **Inscrições com *Idem*:** sempre o nome do autor, nunca "o mesmo" nem "no mesmo livro".
- **Obras fora da tabela, formas adotadas:** "Comentários ao edito do pretor"; "Interditos" (Venuleio, *interdictorum*); "Da fórmula hipotecária" (Gaio); "Dos delatores"; "Assuntos militares"; "Digestos epitomados por Paulo" (Alfeno, sem vírgula); "Edito breve" (*brevis edicti*) e "Breves" (*brevium*), como estão; "Das penas dos paisanos" (*de poenis paganorum*; as 3 ocorrências de "civis" uniformizar); "Questões tratadas em público" (Cévola); "Sentenças imperiais proferidas em cognições, extraídas de seis livros".
- **Aspas:** ‘…’ para citação e fala dentro do texto traduzido, como no resto da obra; as aspas duplas em D. 9.2, 31, 32 e 42.4–42.5 uniformizar.

**Pendências de revisão (2026-12-12).** Livros I a VII: revisão completa. Livros VIII a XIX: revisão quase integral (relatórios em `docs/revisao/livro-08.md` a `livro-19.md`). Livros XX a L: revisão **parcial**, com varreduras mecânicas e leitura de parte dos trechos; cada relatório diz o que ficou por ler (os maiores: D. 36.1, 37.4–37.10, 40.5, 47.2, 48.5, 50.16 e 50.17). O latim contra o scan de 1889 foi conferido só por amostragem nos livros VIII a XIX e quase não foi conferido em XX a L. Os pontos "a decidir" estão em cada relatório.
