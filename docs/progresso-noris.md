# Progresso: Noris, *Historia Pelagiana* (obra inteira)

Estado da produção, atualizado ao fim de cada sessão. O plano está em `docs/plano-noris.md`.

## Etapa atual

**Rascunho completo (etapa 3), 2026-12-12.** Os 116 capítulos do catálogo têm `la/` e `pt/` no `main`. O `va-01` está debatido (Codex e Gemini, duas rodadas) e as cinco correções da rodada final foram aplicadas (289e3a2). Os outros 115 são rascunho sem debate (`estado: rascunho`), feitos por agentes em paralelo pelo `docs/brief-noris-rascunho.md`, um commit por capítulo. Próximo passo: o Pedro decide as convenções e o glossário abaixo, aplicam-se as correções do catálogo, e começa o debate capítulo a capítulo.

Conferência da transcrição: cada agente conferiu contra a imagem durante a transcrição; alguns declararam que não fizeram segunda passada completa (hp2-05 s2-s8, hp2-08 pp. 110-115, ds-11, ds-13). Vários corrigiram avisos depois da única rodada do validador; a validação completa do fim da leva está registrada abaixo.

## Incidentes da leva de 12/12 (repositório compartilhado)

- **Autostash.** Nas primeiras levas, agentes usaram `git pull --rebase --autostash` no checkout compartilhado com as sessões do Digesto, do Covarrubias e da *Institutio*. Ficaram estas entradas em `git stash list`, nenhuma apagada; o Pedro (ou a sessão dona dos arquivos) deve conferir cada uma contra a árvore antes de descartar:
  - `6e3e2c2` (23:00): autostash órfão de um rebase interrompido; contém mudanças da *Institutio* (`docs/plano-institutio.md`, `catalogo.json`, `la`/`pt` `l2-c02.md`) e `glossario.json`. Guardado pelo coordenador e o rebase encerrado com `git rebase --quit`.
  - `ede8ca7`, `cf91d06`, `fec5fe7` (22:47-22:48), `701ea95` (hp1-01; arquivos do Digesto dados como restaurados), `8e7563c` (hp1-04; 99 arquivos do Covarrubias/Digesto, restauração parcial), `651f5df`, `fa9a6cb` (hp1-11; **não restaurados**: Digesto d28-05, d29-01, d29-02, d29-04, d29-07), `872d7dc` (hp1-08).
  - `9d399d8` e `6366e87` (26/11) são anteriores e não desta leva.
- **Glossário.** Agentes que commitaram o `glossario.json` inteiro levaram entradas de outros (registrado nas mensagens de commit). O va-04 apagou e restaurou `intentio` (7d7e57d). O JSON está válido.
- **va-36** entrou no commit f7e5490 de outra sessão (mensagem do Covarrubias); o commit vazio aab0d8e registra a mensagem certa.
- **/tmp cheio** (tmpfs de 12G): imagens de capítulos em `/tmp/bib/<id>`. O coordenador apagou as dos capítulos já commitados; hp2-05 falhou por ENOSPC e foi relançado. hp2-03 e hp2-08 usaram `~/.cache/bib-tmp` (já limpo). As pastas `rev*` em `/tmp/bib` são de outras sessões e ficaram.

## Correções para o catálogo (`catalogo.json`)

- **Campo `capitulo`:** o catálogo traz "Cap. N"; os arquivos usam "Caput N" em romanos. Uniformizar.
- **Títulos (gralhas de OCR):** va-03 *conta*; va-08 *differens/disserens*; va-15 *apporbant*; va-17 falta *Sanctus*; va-23 *expena*; va-34 *poducunt*; hp1-02 *Caelestus*; hp1-03 *Acbates*; hp1-05 *martyris*→*martyrii*, "statuitur.Insigne"; hp1-06/08 *Hiernonymum/Hiernoymum*; hp1-07 *Hierosolymnis*; hp1-09 *Hieronimy*, *Dialogus*, *originalis*; hp1-10 *Caribaginensis*, *Milevitanae*; hp1-15 *infidias*; hp2-03 *occastione* (e *Iurenses*→*Jurenses*); hp2-04 *Theodori*→*Theodoti*, *conra*; hp2-08 título truncado e *Tagastenjis*; hp2-09 *Pelagiam*, *Epbesina*; hp2-10 *reprebensores*, "Semipelagiani ab eodem"; hp2-11 *Lerinense*→*Lerinensi*; hp2-12 *Brtiannia*; hp2-15 vírgula a mais em "Arelatensis, ac Lugdunensis"; hp2-20 *Eutiichianae*; hp2-23 *Syyodi*, falta *certus*; ds-02 *reprebensus*; ds-03 *Constantinopoli*→*Constantinopolim*; ds-04 *conta*; ds-08 *Tunnonenses*→*Tunonensis*; ds-09b *corrguntur*; ds-09c *Syndoum*, *obstinatores*; ds-09e "Synodum V."→"Synodum Quintam"; ds-12 *falso*→*perperam*. Muitos títulos terminam em "?".
- **Colunas/páginas:** va-00, hp1-00, ds-00 "f"→"s. n."; va-03 8-11; va-12 48-49; va-21 68-71; va-28 79 (PDF 403); va-40; hp1-02 4-10 / 31-37; hp1-22 70-71; hp1-24 76-80 (a p. 81 abre o livro II); hp2-24 171-172; hp2-03 termina na col. 1 da p. 94. va-07: anomalia de ordem de páginas no PDF.

## Convenções a decidir

- `@m` não bíblico (datas "Anno 4xx.", remissões): a maioria registrou em `@m`; hp1-05, hp1-06 e hp1-19 usaram `@n`. hp2-10 tem `@m` no latim e não no pt.
- *Synodus* × *Concilium*: ds-00 e ds-09b usam "V Sínodo"; ds-09f, ds-12 e o `livro_curto`, "V Concílio"; ds-01, ds-09e e ds-11 seguem o latim (concílio ecumênico "Concílio", sínodo local "sínodo"). Fixar numa entrada.
- Título de § no ds-09 ("cap — §" no ds-09a, só § no ds-09f).
- *libellus*: "libelo" × "opúsculo"/"livrinho" (vários capítulos usam "livrinho" com nota).
- *Antistes*: "bispo" (livro I) × "prelado" (hp1-23, hp1-24).
- Alcance de *intentio*; *vitio vertere*; *Collator* "Colador" × "Conferencista"; *sententia*; Maniqueu/Mani; *Commonitorium* em latim × "Comonitório"; fórmula de fecho do hp2-24 s10.
- Falsos positivos do validador que se repetem: *gratia* preposição/favor, *habitus*/*affectum* particípios, *sacramentum* = juramento, *salutem* em saudação. Convém o validador aceitar uma marca em `@n`, ou notar esses sentidos nas entradas.
- Lista de subscrições do Sínodo de Grado (ds-09d s5): linhas com " / " e variantes do códice Barberini após travessão.

## Glossário: propostas

- Fundir `Apocrisarius` (ds-09e) com `Apocrysarius` (ds-01).
- Formas: *praevaricatio*, *libellos*, `collatio` com as *Collationes* de Cassiano ("Conferências"), `Scythae Monachi` ("Monachi Scythae", "Monachos Scythas", "cita"), *conventiculum* em `Conciliabulum`.
- Ampliar `Exarchus` para o sentido eclesiástico (*Primas Exarchus*, *exarchia*); `sacramentum` e `habitus` com os sentidos não técnicos.
- Novas a considerar: *auxilium*, *persona*, *subsistentia*, *natura*, *Eutychiani*, *Nestoriani*, *Synodus Calchedonensis*, *Limbus*, *vasa contumeliae*, *satispassio*, *ignorantia facti*, *Res Sacramenti*, *Ex-Episcopi* "ex-bispos", *Antistes*/*Praesul*.
- "edito" sem acento nos capítulos anteriores à entrada `edictum` ("édito"): padronizar.

## Pendências de identificação (recorrentes)

Moraines/Morainius (*Anti-Jansenius*, 1652; talvez Martinon); obra de Annat; Macedo; Joannes Latius; *Eucharisticon* de Salmásio; Petrus/Joannes Morinus; numeração antiga das cartas de Agostinho, Leão, Gregório e Jerônimo (equivalências maurinas marcadas "a conferir" nas notas); datas de Noris que divergem das correntes (marcadas em nota).

## Capítulos

| Parte | Capítulos | Estado |
|---|---|---|
| *Vindiciae* | va-00 a va-40 (41) | va-01 debatida; demais rascunho |
| *Historia*, livro I | hp1-00 a hp1-24 (25) | rascunho |
| *Historia*, livro II | hp2-01 a hp2-24 (24) | rascunho |
| *Dissertatio de Synodo V* | ds-00 a ds-13, com ds-09a-f (19) | rascunho |
| *Appendix* | dsa-01 a dsa-04 (4) | rascunho |
| Paratextos | pre-01 a pre-03 (3) | rascunho |

va-01, debate: 2 rodadas; R1 FINAL_COM_DIVERGENCIA (teto), R2 final; as 5 correções acolhidas foram aplicadas em 289e3a2; em aberto *nemo non ignorat* (§ 2) e *cap. 10* (§ 15).

Para o debate do lote: duas rodadas deixam a R1 como teto; convém três (R1 e R2 de mérito, R3 final).

## Problemas de ferramenta e observações

- O modelo padrão do Gemini no debate (`gemini-4-argon-high`) não existe mais no agy. O debate usou `gemini-4-neon-high`, com autorização do Pedro; a skill `rbsa-debate` ainda traz o padrão antigo.
- O hook de leitura do plugin RBSA bloqueia as respostas dos revisores (mais de 16 KB). Com autorização do Pedro nesta sessão, foram lidas pelo terminal.
- `tools/build.mjs` leva mais de 2 minutos; rode em segundo plano.

## Consumo

- Sessão de 05/12 (fontes, catálogo, calibração e debate): 114 chamadas do Claude (Opus 5.5), US$ 15,93 a preço de API; a parte do debate, US$ 8,75.
- Revisores: Codex com 3,6 + 2,4 milhões de tokens de entrada (quase tudo em cache) e 140 buscas; Gemini com 1,6 + 0,4 milhão e 78 buscas.
