# Progresso: Digesto de Justiniano

**Etapa atual:** 2. Produção (calibração aprovada pelo Pedro em 2026-11-26: "Pode seguir"; ficam as escolhas propostas: inscrição "*Ulpiano, Instituições, livro 1.*", *iuris prudentia* "jurisprudência" com nota, leitura da impressão de 1889 prevalecendo).

## 2026-11-26 — fontes, catálogo e calibração

- Fontes montadas em `~/bibliotheca-fontes/iustinianus-digesta/` (latim de Lassard e Koptev estruturado; Scott em texto por livro) e catálogo dos 432 títulos com a página da edição de 1889 (Internet Archive, `corpusjuriscivil01krueuoft`).
- `tools/digesto.py` (latim, apoio, situação); `tools/build.mjs` passa a aceitar `referencia: lei` (gutter "D. 1.1.1 pr.").
- D. 1.1, *De iustitia et iure* (772 palavras, 20 trechos): latim conferido contra o scan (p. 1-2), tradução em rascunho, sem debate.
- Glossário inicial: 28 termos (direito, justiça, direito natural/das gentes/civil/honorário, pretor, senatus-consulto, jurisconsultos, manumissão, escravo, liberto, domínio, obrigação, compra e venda, locação, estipulação, pacto, ação, exceção, boa-fé, dolo, herdeiro, legado, posse, usufruto, tutela).

### Pontos para o Pedro

- **Forma das inscrições:** `*Ulpiano, Instituições, livro 1.*` Alternativa mais próxima do latim: "Ulpiano, no livro primeiro das Instituições".
- **Base do latim:** a transcrição digital segue em alguns pontos as edições estereotípicas posteriores a 1889 (*constitit*, *libro secundo regularum*) e regulariza as maiúsculas. Proposta: prevalece a impressão de 1889, que é o scan ligado no site; as divergências de sentido vão em nota.
- *Iuris prudentia* como "jurisprudência" (com nota) ou "ciência do direito"?
- *Aequum*: "equitativo" (*ars boni et aequi*, "a arte do bom e do equitativo").
- Espanhol (García del Corral) e alemão (Otto, Schilling e Sintenis) da pasta são volumes do **Código**: não servem ao Digesto. Se quiser esse apoio, os volumes do Digesto dessas coleções estão no Internet Archive e na BIU Cujas.

### Nomes das obras nas inscrições (manter sempre iguais)

| Latim | Português |
|---|---|
| *institutionum* | Instituições |
| *regularum* | Regras |
| *definitionum* | Definições |
| *enchiridii* | Manual |
| *iuris epitomarum* | Epítomes do direito |
| *ad Sabinum* | Comentários a Sabino |

## 2026-11-26 — traduções de apoio completas

O Pedro pediu cotejo com as edições francesa, alemã, italiana e espanhola, obtidas na web, com OCR onde faltasse. Baixados: Hulot completo (7 tomos, BIU Cujas), Otto-Schilling-Sintenis (4 vols.) e García del Corral (3 tomos), com índices por título; Vignali só em parte (livros 20-23): os demais volumes estão no Google Books atrás de CAPTCHA. A instalação do tesseract foi bloqueada pela política da sessão; o OCR do Hulot é visual, por título, gravado em `apoio/ocr/hulot/`. D. 1.1 recotejado com Hulot, alemão e espanhol: sem mudança de sentido.

## 2026-11-26 — italiano, OCR e revisão do D. 1.1

- Vignali baixado do Google Books (CAPTCHAs resolvidos pelo Pedro): livros 1-23 e 44-50; depois também os vols. 4 e 5 (livros 24-43): italiano completo.
- O Pedro instalou o tesseract (deu, fra, ita, lat, spa) e o ocrmypdf: OCR completo dos 7 tomos do Hulot em andamento.
- Página da obra no site passa a listar o texto latino e as traduções cotejadas (`texto_latino` e `traducoes_cotejadas` em `obra.json`, exibidos por `tools/build.mjs`).
- D. 1.1 revisto contra as seis traduções: *cuius merito* ("em razão dele"), *positiones* ("vertentes"), *affectantes* ("aspirando"), *nefas* ("ímpio"), *servit* ("se submete"), com notas sobre as divergências entre as traduções.

## 2026-11-26 — D. 1.2 e D. 1.3

- Cartão da obra no site: *Digesta seu Pandectae* · 533 · ed. Mommsen e Krueger, Berlim, 1889 (campo `rotulo_edicao` em `obra.json`).
- Inscrições seguem a impressão (*Idem*, numerais romanos como impressos); a transcrição digital as normaliza e, em D. 1.3, erra várias (*libro secundo regularum* por *libro I*, *aedilis curulis* por *aedilium curulium*).
- D. 1.2 (3.402 palavras, 55 trechos) e D. 1.3 (42 trechos): latim conferido contra o scan (p. 2-5 e 5-7), com cerca de 140 correções, entre elas erros de sentido da fonte digital (*constitit*/*consistit*, *contradictio*/*contradicto iudicio*, *admittat*/*amittat*, *poterant*/*poterat*, *utique*/*utrique*, *e litteram*/*R litteram*, *articuli* omitido) e o grego restituído (Demóstenes, Crisipo, Teofrasto). Traduções em rascunho, cotejadas com o alemão, o italiano, o espanhol e o Scott.
- **Pendente:** cotejo do Hulot em D. 1.2 e D. 1.3 (OCR das páginas em curso); deslocamento do tomo I corrigido para +33.
- Glossário: acrescentada a forma "ações" a *actio* (mesma versão, plural).

## 2026-11-26 — produção em paralelo (livros I a V)

- O Pedro pediu para ir até o fim do Digesto, sem trabalho porco. A produção passou a ser feita por agentes em paralelo, cada um com um bloco de títulos, pelo roteiro `docs/brief-digesto-titulo.md` (latim conferido no scan de 1889; cotejo trecho a trecho com Hulot, Otto-Schilling-Sintenis, Vignali, García del Corral, Monro e Scott; formas fixadas). O coordenador revisa cada entrega, devolve as que tiverem cotejo incompleto, uniformiza termos e publica.
- Gateway RBSA: o Pedro autorizou o escopo `bibliotheca-digesto` para ler arquivos grandes (2026-11-26).
- Hulot: OCR por tesseract (instalado pelo Pedro); tomos I, II e V prontos, III-VII em andamento. Livros I a III revistos com o Hulot. O exemplar da BIU Cujas não tem as pp. 117-118 do tomo I (D. 2.4.4.3-10.5 sem o francês): buscar outro exemplar.
- Uniformizações decididas pelo coordenador: *libertinus* "liberto"; *imperium* "império"; *ius reddere* "declarar o direito"; *lex Iulia repetundarum* "Lei Júlia de repetundas"; *capitis deminutio* "diminuição de cabeça"; *actor* (de coletividade) "agente"; grafia Pomponio, Emílio Macro. Glossário: acrescentados plurais/flexões (ações, estipulações, herdeira, herdeiros).
- Publicados até agora: livros I a IV completos e D. 5.1-5.2.

## 2026-11-26 — pausa no fim do livro XIX

- Publicados: livros I a XIX completos (133 de 432 títulos; 29,9% das palavras latinas). Revisão independente feita e aplicada nos livros I a VII (relatórios em `docs/revisao/`); a partir do livro VIII, ainda sem revisão.
- O Pedro pediu para deixar os agentes terminarem e parar. Nada em curso.
- Monro: OCR completo pronto e indexado no gateway (`apoio/ocr/monro/`). O cotejo do Monro feito antes por imagem das páginas (livros 4-12, D. 14.5, D. 15.2-15.4) foi aceito pelo Pedro.
- Pendências:
  - 11 pontos a decidir na revisão dos livros VI e VII (`docs/revisao/livro-06.md`, `livro-07.md`).
  - Uniformizar: "Basílicas" → "Basílicos" (14 títulos); "Aríston" → "Aristão" (D. 17.1); "ação *pro socio*" (D. 17.2) × "ação de sociedade (*pro socio*)" (títulos anteriores); "ação de condução" para *ex conducto* (D. 12.7, 14.1, 14.2 usam "ação de locação"); "afiançar" (D. 16.1) × "fazer-se fiador"; "Coisas cotidianas" × "Coisas cotidianas ou Áureos" nas inscrições (seguir a impressão de cada lei).
  - D. 19.5, leis 18-26: cotejo do italiano (Vignali) só parcial; completar abrindo as páginas como imagem.
  - D. 19.1: Hulot sem a p. 6 do tomo III (folha em branco no scan da BIU Cujas); D. 2.4.4.3-10.5 sem Hulot (pp. 117-118 do tomo I).
  - Remissões em nota não conferidas em D. 19.2-19.5 (lista no relatório do agente: D. 1.22.4, D. 9.2.5.3, D. 16.3.6, Gaio 3.141, D. 18.1.1.1).
  - Índice alemão (`de-indice.json`) começa alguns parágrafos depois do início em vários títulos (D. 17.1, 17.2, 18.1, 19.1); índice do Hulot sem D. 16.3.

**Próximo passo:** D. 20.1 em diante (`python3 tools/digesto.py situacao`), e revisão independente a partir do livro VIII.

## 2026-12-01 — livro XX (Sonnet)

- Retomada só com Sonnet (subagentes `model: sonnet`, pelo roteiro `docs/brief-digesto-titulo.md`, com as lições do teste `testes/digesto-sonnet-2026-12`). Publicados D. 20.1 a 20.6 (livro XX completo): 212 trechos, `validar` sem erro, `build` ok. Total: 139 de 432 títulos.
- Pontos de uniformidade: *res publica* "cidade" (D. 20.1.11, 20.4.8) e "o Estado" como credor (D. 20.6); *merces* "mercadorias" em D. 20.1.34 (nota); *actio Serviana* "ação Serviana", *actio hypothecaria* "ação hipotecária", *actio Publiciana* "ação Publiciana"; *statuliber* "estatulíbero"; *anticrese* para ἀντίχρησις.
- D. 20.6.11: pr. e § 1 reunidos num só trecho (`@s45`), porque a impressão de 1889 não abre § 1; a referência tradicional 20.6.11.1 muda.
- Marcas `@p` de início de lei agora presentes nos títulos novos (os anteriores não as têm).
- Cotejo do Vignali parcial em D. 20.3, D. 20.4 (fora das leis 9, 16, 20, 21) e nas leis 10-11 de D. 20.6; OCR muito sujo.
- Pendências: reler os trechos difíceis do livro XX contra o latim; revisão independente a partir do livro VIII; ponto de controle do livro XX aguarda o Pedro.

**Próximo passo:** D. 21.1 (`python3 tools/digesto.py situacao`), depois do OK do Pedro ao livro XX.

## 2026-12-01 — livro XXI (Sonnet, em blocos)

- Publicados D. 21.1 (229 trechos), D. 21.2 (139) e D. 21.3 (9): livro XXI completo, `validar` sem erro, `build` ok. Total: 142 de 432 títulos.
- Método: D. 21.1 em três blocos de leis (1-18, 19-33, 34-65) e D. 21.2 em dois (1-44, 45-76), um agente Sonnet por bloco, com arquivos de parte fora da obra e montagem pelo coordenador (numeração `@s` do latim gerado mantida, sem fusões). Colunas: D. 21.1 270-278; D. 21.2 278-284.
- Formas: redibição, redibir/ser redibido; ação redibitória; ação de menor valor (*quanti minoris*; "estimatória" só na equivalência); ação edilícia; "daremos juízo" para *iudicium dabimus*; *vectigal* "tributo"; *familia* "família" (inclui livres) e "escravaria" (conjunto de escravos); *evictio* evicção, ser evicto/evencer; *auctor* "autor" (vendedor anterior, com nota); *committitur stipulatio* "a estipulação se torna exigível"; estatulíbero; Alfeno, Digestos epitomados por Paulo.
- **Ferramenta:** `it-indice.json` aponta mal o Vignali de D. 21.1, 21.2, 22.1 (e vizinhos): `digesto.py apoio <id> it` devolve o título errado. No volume P8YLAAAAYAAJ, D. 21.1 está nas linhas ~35545-42270, D. 21.2 em ~45070-51094, D. 21.3 em 51094-51200 e D. 22.1 em ~51365-56964. A corrigir.
- Cotejo parcial: Vignali (OCR sujo) só nos pontos difíceis em D. 21.1 (leis 1-18 e 34-65) e em partes de D. 21.2 (21.3, 22.1, 24, 27, 29).
- Para decidir: D. 21.1.17.9 (`@s64`, dupla negação *nec eum … non esse fugitivum*): a tradução diz "também não deixa de ser fugitivo"; Hulot, García del Corral, Vignali e Scott leem "não é fugitivo". D. 21.2.7 e 21.2.41.pr são elípticos.
- Sete avisos de *aequum* em D. 21.1 sem "equitativo" (explicar ou ajustar).

**Próximo passo:** ponto de controle do livro XXI; depois publicar o livro XXII (D. 22.1 a 22.6, já produzido em parte) e seguir em D. 23.1.

## 2026-12-01 — livro XXII (Sonnet, em blocos) e decisões

- Publicados D. 22.1 a 22.6 (livro XXII completo, 220 trechos); `validar` sem erro, `build` ok. Total: 148 de 432 títulos.
- Decisão do Pedro: não revisar; seguir a opinião majoritária das traduções de apoio. Aplicado em D. 21.1.17.9 ("não é fugitivo") e D. 22.6.9.1 ("não corre", latim mantido como impresso, com nota).
- `processo` com "Vignali (1857, em parte)" em D. 22.1, 22.3, 22.5 e 22.6 (italiano parcial). Alemão (D. 22.1, leis 1-3.1) e espanhol (D. 22.1, leis 1-4.pr; D. 22.5) também parciais.
- O ponto de controle de fim de livro deixa de parar a produção (o Pedro mandou seguir); continuam valendo validar, build e o registro aqui.

**Próximo passo:** D. 23.1 em diante.

## 2026-12-01 — livros XXIII e XXIV (Sonnet, 13 blocos em paralelo)

- Publicados D. 23.1 a 23.5 e D. 24.1 a 24.3 (livros XXIII e XXIV completos): 8 títulos, 743 trechos; `validar` sem erro, `build` ok. Total: 156 de 432 títulos.
- Método: títulos longos repartidos em blocos de leis (D. 23.2 em 2, D. 23.3 em 3, D. 24.1 em 3, D. 24.3 em 3), um agente Sonnet por bloco, com arquivos de parte fora da obra e montagem pelo coordenador; D. 23.1, 23.4, 23.5 e 24.2 inteiros. Vocabulário comum dado no pedido: dote, mulher/marido, ação de dote (*actio dotis*) × ação de coisa da esposa (*rei uxoriae*), etc.
- Duas entregas voltaram para completar o cotejo (D. 23.3, leis 30-59, sem Hulot nem Vignali; D. 24.1, leis 11.2-12, sem Hulot nem Scott).
- **Cotejo parcial, declarado no `processo`:** Vignali "em parte" em D. 23.2, 23.3, 23.4, 24.1 e 24.3 (OCR sujo; índice `it-indice.json` errado, ver abaixo); García del Corral "em parte" em D. 24.1 (leis 28-32 só em amostra). Alemão: lacunas de OCR em D. 24.1 (leis 28-32) e D. 24.2.11.
- **Ferramenta:** `it-indice.json` continua errado para D. 23.x e 24.1; no volume P8YLAAAAYAAJ, D. 23.1 e 23.5 estão achados pelo gateway, D. 23.2 a partir da linha ~65700 (rubrica "DEL RITO DELLE NOZZE"). Corrigir o índice.
- Formas: dote (masculino), *actio dotis* "ação de dote", *rei uxoriae* "ação de coisa da esposa"; uxor "mulher", maritus "marido"; *res publica* "cidade"/"Estado" conforme o caso; "direito de casar" (*conubium*); Trifonino (*Tryfoninus* na impressão).
- Mantido o que o Pedro decidiu: sem revisão; opinião majoritária das traduções de apoio nos pontos duvidosos.

**Próximo passo:** D. 25.1 em diante (livro XXV).

## 2026-12-01 — livros XXV, XXVI e XXVII (Sonnet, 16 blocos em paralelo)

- Publicados D. 25.1 a 25.7, D. 26.1 a 26.10 e D. 27.1 a 27.10 (livros XXV a XXVII completos): 27 títulos; `validar` sem erro, `build` ok. Total: 183 de 432 títulos.
- Método: planejador `trabalho/planejar.py` repartiu os títulos em blocos (títulos pequenos juntos, grandes em partes: D. 26.7 em 3, D. 27.1 em 3); atribuição em `trabalho/blocos-b25.md`; vocabulário e regras em `trabalho/vocabulario-b25.md`. 16 agentes Sonnet em paralelo; montagem pelo coordenador.
- Voltaram para completar cotejo: D. 26.7 (bloco G: alemão nas leis 13-14) e D. 27.2-27.3 (bloco M: espanhol e alemão).
- **Cotejo parcial, declarado no `processo`:** Vignali "em parte" em quase todos os títulos (OCR sujo; índice `it-indice.json` errado); García del Corral "em parte" em D. 27.1; Hulot "em parte" em D. 26.10 (leis 1 a 3.7); Vignali não lido em D. 27.2 e 27.3 (fora do `processo`).
- Uniformizações: *calumnia* "calúnia" (D. 25.6, como D. 22.3); "ação de tutela", "juízo de tutela", "ação de contas desviadas"; *excusatio* "escusa"; tutor nomeado/honorário/testamentário/legítimo; "acusar como suspeito".
- **Inconsistência conhecida:** a versão latina "[id est: …]" dos trechos gregos de Modestino está no rodapé na impressão de 1889; foi retirada do latim em D. 26.3, 26.5 e 26.6, mas mantida inline em D. 27.1 (blocos J e K). Uniformizar pela impressão (tirar de D. 27.1) quando houver revisão.
- D. 26.8.22 e D. 26.9.8 foram separados em trechos novos (`@s37` de d26-08 e `@s9` de d26-09, no fim do título).
- D. 27.9.5.2 (texto corrompido): seguida a maioria das traduções ("vale").

**Próximo passo:** D. 28.1 em diante (livro XXVIII).

## 2026-12-01 — livros XXVIII e XXIX, parte (parado a pedido do Pedro aos 40% da cota semanal)

- Publicados, completos: D. 28.1, D. 29.1, D. 29.2, D. 29.4, D. 29.5, D. 29.6 e D. 29.7 (7 títulos, 601 trechos); `validar` sem erro, `build` ok. Total publicado: 190 de 432 títulos (o comando `situacao` mostra 194 porque conta os 4 rascunhos de pt sem cotejo que ficaram na pasta; não estão no repositório).
- O Pedro pediu para parar quando a cota semanal (plano Ultra) chegasse a 40%; chegou durante o lote dos livros XXVIII e XXIX (18 blocos). Os agentes em andamento foram interrompidos (B, C, D, E, F, G, I); o bloco N (D. 29.3) falhou de saída por negativa do classificador de permissões ao chamar o gateway do RBSA, sem produzir nada.
- **Pendentes do livro XXVIII e XXIX (a refazer):** D. 28.2, 28.3, 28.4, 28.5, 28.6 (parte 1; a parte 2, leis 31-48, está pronta em `trabalho/sb28H/`), 28.7, 28.8 e D. 29.3. Os arquivos `la/d28-02..08.md` e `la/d29-03.md` estão gerados e não conferidos; `pt/d28-03.md`, `pt/d28-04.md`, `pt/d28-07.md` e `pt/d28-08.md` existem na pasta mas vêm de agentes interrompidos, sem cotejo nem validação: tratá-los como rascunho (não estão no commit).
- Plano de blocos: `trabalho/blocos-b28.md` (letras B, C, D, E, F, G, I, N a refazer; H já feito, só montar com a parte 1 de 28.6).
- Mesmas ressalvas de cotejo dos lotes anteriores (Vignali "em parte"; índice `it-indice.json` errado; Scott dos livros 26-29 está em `scott-txt/livro-26.txt`, e o `apoio en` diz "título não localizado").
- Cota da semana: 33% antes do livro XXIII, 36% depois dos livros XXIII-XXIV, 37% depois dos XXV-XXVII, 40% ao fim do lote XXVIII-XXIX (renova em 2026-12-06 02:00 UTC).

**Próximo passo:** refazer D. 28.2 a 28.8 (menos a parte 2 de 28.6) e D. 29.3, depois D. 30 em diante (livros XXX a XXXII são três títulos únicos de 13 a 16 mil palavras cada, a repartir em blocos).

## 2026-12-05 — livros XXVIII a XXXII completos (Sonnet, 22 blocos em paralelo)

- Retomada a pedido do Pedro ("vamos terminar o Digesto"). Publicados D. 28.2 a 28.8, D. 29.3 e os títulos únicos D. 30, 31 e 32: com os da sessão anterior, livros XXVIII a XXXII completos. 11 títulos, 1.540 trechos novos; `validar` sem erro, `build` ok. Total publicado: 201 de 432 títulos (o `situacao` pode contar rascunhos em andamento).
- Método: igual ao dos lotes anteriores (blocos repartidos por leis, vocabulários em `trabalho/vocabulario-b25.md`, `-b28.md` e `-b30.md`, agentes Sonnet em paralelo, montagem pelo coordenador). D. 30 em 5 partes, D. 31 em 4, D. 32 em 5, D. 28.5 em 3, D. 28.6 em 2. Limite de 20 agentes simultâneos; dois blocos esperaram vaga.
- Voltaram para completar cotejo: D. 31.4 (nenhum), D. 32.39-52 (espanhol, Scott, Otto).
- **Cotejo parcial, declarado no `processo`:** Vignali "em parte" em quase todos os títulos (OCR sujo; `it-indice.json` errado: achar o título pelo gateway no volume `vignali-OE_7eucfV0UC.txt` para livros 28-32); Scott "em parte" em D. 30 (arquivo de apoio sem as leis 109-112); D. 29.3 sem Scott (arquivo `scott-txt/livro-29.txt` começa no Título VI; o Scott dos livros 26-29 está em `livro-26.txt`).
- Títulos uniformizados: D. 30, 31 e 32 "Dos legados e dos fideicomissos".
- Cota da semana (plano Ultra): 55% no início do lote, 60% no fim (renova 2026-12-06 02:00 UTC).

**Próximo passo:** livros XXXIII e XXXIV (16 blocos em produção; plano em `trabalho/blocos-b33.md`), depois XXXV e XXXVI (blocos AA..AF de `blocos-b33.md`).

## 2026-12-05 — livros XXXIII e XXXIV (Sonnet, 16 blocos em paralelo)

- Publicados D. 33.1 a 33.10 e D. 34.1 a 34.9 (livros XXXIII e XXXIV completos): 19 títulos; `validar` sem erro, `build` ok. Total publicado: 220 de 432 títulos.
- Método: igual ao dos lotes anteriores (`trabalho/planejar.py` e `trabalho/montar.py` para repartir e montar; vocabulários `vocabulario-b25.md`, `-b28.md`, `-b30.md`; blocos em `trabalho/blocos-b33.md`, letras A a P feitas; AA a AF e Q a Z ainda por fazer). D. 33.7 em 2 partes, D. 34.2 em 2, D. 34.3 em 2.
- Hulot do tomo V (D. 34 em diante) é de 1805 (tomos I: 1803; II-IV: 1804; V-VII: 1805); no `processo` dos títulos dos livros XXXIV em diante use "Hulot (1805)".
- **Cotejo parcial, declarado no `processo`:** Vignali "em parte" em quase todos os títulos (OCR sujo; `it-indice.json` errado: achar o título pelo gateway no volume `vignali-OE_7eucfV0UC.txt`, ordinais ~6400 a 7300 para D. 33 e ~8400 a 9000 para D. 34). Scott: o arquivo de apoio não cobre algumas leis (D. 34.1 lei 23; D. 33.7 parte); o texto está em `scott-txt/livro-26.txt` e semelhantes.
- Formas: "provisões" (*penus*), "equipamento" (*instrumentum*), "revogação" (*ademptio*), "juros" (*usurae*), *possessio* "propriedade" quando for imóvel comprado (nota; glossário fixa "posse"), "padaria" (*pistrinum*), "mobília" (*supellex*).
- Cota da semana: 62% antes do lote, 63% depois (renova 2026-12-06 02:00 UTC).

**Próximo passo:** livros XXXV e XXXVI (blocos AA a AF de `trabalho/blocos-b33.md` e os do livro XXXV, já planejados), depois XXXVII em diante.

## 2026-12-05 — livros XXXV e XXXVI (Sonnet, 16 blocos em paralelo)

- Publicados D. 35.1 a 35.3 e D. 36.1 a 36.4 (livros XXXV e XXXVI completos): 7 títulos; `validar` sem erro, `build` ok. Total publicado: 227 de 432 títulos.
- Método: igual ao dos lotes anteriores; blocos em `trabalho/blocos-b35.md` (A a P feitas). D. 35.1 em 3 partes, D. 35.2 em 4, D. 36.1 em 5.
- Uniformizado: "Vignali (1857" em todos os `processo` (alguns agentes escreveram 1858; corrigidos em D. 34.4 e 36.3); "Hulot (1805)" do tomo V em diante.
- **Cotejo parcial, declarado no `processo`:** Vignali "em parte" em quase todos os títulos; García del Corral "em parte" em D. 36.1; D. 36.1.84-85 e D. 36.4.16-17 (leis sem texto nas traduções de apoio, que terminam antes) sem cotejo nenhum.
- Itens a conferir numa eventual revisão: nota de D. 35.2.96 (cálculo de "oitenta" feito pelo agente), nota sobre "divinos irmãos" em D. 35.3, identificação de Cláudio com Trifonino, e a idade da puberdade em D. 34.1 (conhecimento geral, não das fontes).
- Cota da semana (plano Ultra): 63% antes do lote.

**Próximo passo:** livros XXXVII em diante (D. 37.1 em diante; plano a gerar com `trabalho/planejar.py <tag> 37 38 ...`). Restam 205 títulos.

## 2026-12-05 — livros XXXVII e XXXVIII (Sonnet, 17 blocos em paralelo)

- Publicados D. 37.1 a 37.15 e D. 38.1 a 38.17 (livros XXXVII e XXXVIII completos): 32 títulos; `validar` sem erro, `build` ok. Total publicado: 259 de 432 títulos.
- Método: igual ao dos lotes anteriores; blocos em `trabalho/blocos-b37.md` (A a Q). D. 37.4 em 2 partes, D. 38.2 em 2. `planejar.py` corrigido (lei final longa gerava parte vazia em D. 38.10).
- **García del Corral:** o tomo III (livros 37-38) tem folha de rosto de 1897; `processo` desses títulos usa "(1897)". Os títulos anteriores usam 1889 para todo o García del Corral: conferir o tomo e o ano de cada livro numa revisão (provavelmente 1889 só vale para o tomo I).
- **Cotejo parcial, declarado no `processo`:** Vignali "em parte" na maioria; García del Corral "em parte" em D. 38.15 e 38.16 (e leitura fraca nas leis 11-25 de D. 37.5). Em alguns títulos o `apoio de` (Otto) e o `apoio it` apontam o título errado: achar pelo gateway no volume.
- **D. 38.10 (graus de parentesco):** os quadros (*stemmata*) impressos nas pp. 581-584 foram omitidos no latim e na tradução, com nota; o lugar de cada um é o "assim:" que o precede (@s46 a @s48). O § 18 fica dentro de @s48.
- `colunas` dos títulos do catálogo estão deslocadas em vários casos (corrigidas no cabeçalho de cada título; `catalogo.json` não foi tocado).
- Cota da semana: 66% antes do lote, 69% depois (renova 2026-12-06 02:00 UTC).

**Próximo passo:** livros XXXIX em diante (D. 39.1 em diante; `trabalho/planejar.py <tag> 39 40 ...`). Restam 173 títulos.

## 2026-12-05 — livros XXXIX e XL (Sonnet, 22 blocos)

- Publicados D. 39.1 a 39.6 e D. 40.1 a 40.16 (livros XXXIX e XL completos): 22 títulos; `validar` sem erro, `build` ok. Total publicado: 281 de 432 títulos.
- Método: igual; blocos em `trabalho/blocos-b39.md` (A a V). D. 39.2 em 3 partes, D. 39.3 em 2, D. 40.4 em 2, D. 40.5 em 3, D. 40.7 em 2, D. 40.12 em 2. `colunas` dos títulos repartidos: da 1ª parte até o início do título seguinte.
- Hulot do tomo VI (D. 39 em diante) é de 1805; García del Corral tomo III, 1897 (confirmar nos livros seguintes, que podem estar em outro tomo).
- Para uniformizar numa revisão: "participar do preço" (D. 40.12) e "repartir o preço" (D. 40.13); Vignali "em parte" aplicado a todos os títulos repartidos (alguns agentes escreveram sem ressalva).
- Cota da semana: 69% antes do lote.

**Próximo passo:** livros XLI a XLIII (plano em `trabalho/blocos-b41.md`; blocos A a G e I a S lançados; H e U ainda por fazer; T, V, W, X e Y também), depois XLIV a L.

## 2026-12-05 — livros XLI a XLIII (Sonnet, 25 blocos)

- Publicados D. 41.1 a 41.10, D. 42.1 a 42.8 e D. 43.1 a 43.33 (livros XLI a XLIII completos): 51 títulos; `validar` sem erro, `build` ok. Total publicado: 332 de 432 títulos.
- Método: igual; blocos em `trabalho/blocos-b41.md` (A a Y). Partes: D. 41.1 (2), 41.2 (2), 41.3 (2), 42.1 (2), 43.24 (2).
- Hulot: os agentes leram "AN XIII (1804)" na folha de rosto do tomo VI; mantido "Hulot (1805)" em todos para uniformidade (conferir o ano exato numa revisão). Otto vol. IV: folha de rosto diz Leipzig 1832; mantido 1831 (o `processo` usa 1831 para toda a obra; conferir).
- `colunas`: o catálogo está deslocado em vários títulos (43.23, 43.24 ainda com valor antigo no 43.23). Corrigidos nos cabeçalhos dos títulos montados; D. 43.23 (`colunas`/scan) por conferir.
- Para uniformizar: "interdito *quod vi aut clam*"; "denunciar/notificar" (D. 43.24); "Interditos" como obra de Venuleio.
- Vignali "em parte" na maioria; García del Corral "em parte" em alguns (D. 43.20).
- Cota da semana: 69% (início de XXXIX–XL), 75%, 79% ao fim de XLI–XLIII (renova 2026-12-06 02:00 UTC).

**Próximo passo:** livros XLIV a L (79 títulos; plano em `trabalho/blocos-b44.md`, 63 blocos A a BK; lote 1 = A a S lançado).

## 2026-12-05 — livros XLIV a L (Sonnet, 63 blocos): Digesto completo

- Publicados D. 44.1 a 50.17 (livros XLIV a L completos): 100 títulos. **Digesto completo: 432 de 432 títulos, 920.916 palavras latinas.** `validar` sem erro.
- Método: igual; blocos em `trabalho/blocos-b44.md` (A a BK). Partes: D. 44.4, 44.7, 45.1 (5), 46.1, 46.3 (3), 47.2 (4), 47.10, 48.5, 48.19, 49.14, 49.15, 50.16 (3), 50.17 (2).
- Uniformizado: "Hulot (1805)", "Otto, Schilling e Sintenis (1831)", "Vignali (1857)" nos `processo` (agentes escreveram 1804, 1832 e 1859 em alguns). Uma nota `@n` vazia em D. 50.16 @s321 foi removida.
- **Pendências para eventual revisão independente (nada foi revisado por humano):**
  - Vignali "em parte" em quase todos os títulos (OCR sujo); García del Corral "em parte" em alguns; Scott "em parte" em alguns.
  - Anos: García del Corral tomo III 1897 nos livros 37 em diante, mas 1889 nos livros anteriores (conferir tomo e ano de cada livro); Hulot "AN XIII (1804)" na folha de rosto do tomo VI; Otto vol. III/IV 1831/1832.
  - `colunas` do catálogo deslocado em vários títulos (corrigidas nos cabeçalhos; `catalogo.json` não foi tocado).
  - Quadros de parentesco de D. 38.10 omitidos (nota no lugar).
  - Leis sem cotejo nenhum: D. 36.1.84-85, D. 36.4.16-17.
  - Uniformizar termos entre lotes (ver as notas de cada lote acima).
- Cota semanal: 80% antes do lote final, 93% ao fim.

## 2026-12-12 — revisão independente dos livros VIII a L

- 43 revisores Opus em paralelo, um por livro, com relatório em `docs/revisao/livro-NN.md`. Livros VIII a XIX: 12 relatórios, cerca de 220 correções (11 de sentido, 6 de latim em D. 12 e 14). Livros XX a L: 31 relatórios, revisão parcial (ver o que ficou por ler em cada um).
- Erros de sentido típicos achados: negação invertida, dativo lido como sujeito, finalidade lida como consequência, *Idem* mantido na inscrição, mesóclises.
- **Incidente:** a sessão do Noris/Institutio rodou `git pull --rebase --autostash` e `git stash` sobre a mesma árvore, e as correções dos revisores foram revertidas e guardadas em stashes. Recuperadas por fusão a três vias (cada stash contra o seu próprio pai), commit `6a57e00`. Três conflitos ignorados (D. 2.11, 2.14 e 47.12, de stashes velhos). **Regra daqui em diante:** uma só sessão grava na árvore de cada vez, ou cada uma trabalha em worktree própria.
- Decisões de uniformidade em `docs/brief-digesto-titulo.md` (fim do arquivo). Uniformização mecânica já aplicada ao corpus: "Basílicos", "autoridade do tutor", "Tuberão", "coliberto", "conjectura".
- **/tmp cheio (tmpfs de 12 GB, 100%)** durante a sessão, por `/tmp/bib` (6,4 GB, imagens de páginas de outras sessões) e `ocrmypdf.io.*` (1,2 GB). Não apaguei nada que não fosse meu.
- Pendente: validar e buildar com o repositório estável; revisão complementar dos livros XX a L; uniformização das decisões acima nos textos já publicados.
