# Plano: Henrique Noris, *Historia Pelagiana* (obra inteira)

Decisão do Pedro (2026-12-04): a obra inteira. É a obra mais próxima do *Augustinus* que Roma nunca condenou: acusada de baianismo e jansenismo desde 1673, aprovada por comissão romana, defendida por Bento XIV em 1748 contra o Índice da Inquisição espanhola (que só cedeu em 1758). Lida ao lado do *Augustinus*, mostra onde passou a linha dentro da escola agostiniana.

Não há tradução em nenhuma língua (busca de 2026-12-04), logo a obra segue o caminho do debate (`CRITERIOS.md`): primeira versão de todos os capítulos em `rascunho`, como no Covarrubias, e debate com Codex e Gemini depois, em lote. Primeira versão com o Opus (o teste `testes/modelos-2026-12/` mostrou o Sonnet com mais erros de sentido quando não há tradução para comparar).

Obra no repositório: `obras/noris-historia-pelagiana/`. Cada sessão retoma pelo repositório e por `docs/progresso-noris.md`.

## Edição de base

*Historia Pelagiana et dissertatio de Synodo V. oecumenica*, Pádua, 1708, exemplar da Erzbischöfliche Akademische Bibliothek Paderborn, digitalizado pela Universitätsbibliothek Paderborn (o mesmo visualizador do *Augustinus*, com PDF de cada capítulo).

| Volume | Link | Caminho na VM |
|---|---|---|
| Volume único (1708) | https://nbn-resolving.org/urn:nbn:de:hbz:466:1-72486 | `~/bibliotheca-fontes/noris-historia-pelagiana/volume.pdf` |

**Conferência.** A primeira edição (Pádua, Frambotti, 1673; Historia 338 p., Dissertatio 189 p., Vindiciae 256 p.), na Bayerische Staatsbibliothek: `urn:nbn:de:bvb:12-bsb11684832-9`. Leitura duvidosa ou passagem que pareça acrescentada em 1708 confere-se nela; divergência que mude o sentido vai em nota, e o texto de base continua o de 1708. Se a de 1708 trouxer prefácios, cartas ou a vida de Noris por Zazzerio que não são dele, entram no catálogo como paratexto (capítulo `00` da parte), e a tradução segue a ordem do volume.

## Partes e ordem de produção

| Ordem | Parte | Sigla |
|---|---|---|
| 1 | *Vindiciae Augustinianae* (defesa de Agostinho contra os teólogos modernos; o contato direto com o *Augustinus*) | `va` |
| 2 | *Historia Pelagiana*, livro I | `hp1` |
| 3 | *Historia Pelagiana*, livro II | `hp2` |
| 4 | *Dissertatio de Synodo V oecumenica* (Orígenes, Teodoro de Mopsuéstia, cisma de Aquileia) | `ds` |
| 5 | Paratextos do volume (dedicatórias, aprovações, vida do autor), se houver | conforme o catálogo |

A divisão interna (livros, capítulos, parágrafos) se confirma no catálogo; se a *Historia* não estiver em dois livros, ajuste as siglas no catálogo e anote aqui.

**Catálogo (2026-12-05):** 116 capítulos, conferidos va-01, hp1-13 e ds-09d nas páginas. A *Historia* está em dois livros de 24 capítulos, com a *Praefatio ad Historiam* como `hp1-00`. As *Vindiciae* têm os caps. 3 a 5 divididos em §§ na estrutura de Paderborn: cada § é um capítulo, com ids em sequência (`va-01` = cap. 1, `va-03` = cap. 3, § 1 … `va-34` = cap. 5, § 12; `va-35` a `va-37` = caps. 6 a 8; `va-38` a `va-40` = cap. ultimum e as duas tabelas que o seguem); o texto do capítulo antes do § 1 entra no § 1. Na *Dissertatio*, o cap. 9 vai em `ds-09a` a `ds-09f` (§§ 1 a 6) e o Apêndice em `dsa-01` a `dsa-04`. Paratextos: `pre-01` (dedicatória ao cardeal Francisco Maria de Médici), `pre-02` (*Vita auctoris*, não é de Noris), `pre-03` (epigrama de Próspero). Índices, folhas de rosto e errata não entram. As três partes têm paginação própria.

## Unidade, ids e trechos

- **Capítulo:** cada capítulo impresso (`Cap. n.`), como na estrutura de Paderborn; o PDF de cada um é o `scan` do capítulo. Prefácio ou proêmio de uma parte: `00`.
- **Id:** `<sigla>-<capítulo, 2 dígitos>` (ex.: `va-01`, `hp1-09`), sem tomo (volume único). A parte é o "livro" do site.
- **Trechos:** os parágrafos (`§`) do capítulo; parágrafo longo divide-se em fim de frase (60 a 250 palavras por trecho, como na skill). Título de § vai no trecho que ele abre, em itálico.
- **Referência:** a página impressa (`"referencia": "pagina"`, ex.: `@s3 72`). Se as partes tiverem paginação própria, o catálogo registra a parte de cada capítulo; a página vale dentro dela.
- **Glossário:** parte das formas já fixadas no glossário do *Augustinus* para os termos da graça que coincidem (*gratia sufficiens*, *efficax*, *delectatio victrix*, *liberum arbitrium*…), para o mesmo termo ter a mesma forma nas duas obras; a proposta inicial vai ao Pedro na calibração.

## Etapas

| Etapa | O que se faz | Termina quando |
|---|---|---|
| 0. Fontes | PDF do volume de 1708 baixado pelo Chrome (seção Fontes da skill) e conferido | PDF no caminho da tabela |
| 1. Catálogo | Catálogo do volume inteiro, pelos marcadores do PDF e pela estrutura de Paderborn, na ordem de produção acima | `catalogo.json` gravado, três entradas conferidas nas páginas |
| 2. Calibração | Só o `va-01`, de ponta a ponta, com debate: proposta inicial de glossário (a partir do *Augustinus*), convenções de transcrição (títulos de §, citações de Padres e concílios, grego) anotadas no fim de `docs/brief-noris-rascunho.md` | o Pedro leu o resumo e aprovou ("pode seguir") |
| 3. Rascunho | Todos os capítulos, parte a parte, por agentes em paralelo, pelo `docs/brief-noris-rascunho.md` (transcrição conferida e tradução, `estado: rascunho`, sem debate) | volume inteiro em rascunho |
| 4. Debate | Debate com Codex e Gemini, capítulo a capítulo, em lote | capítulos `debatida`; `node tools/duvidas.mjs` |

## Prompt de cada sessão

Na VM, sessão XFCE: `cd ~/bibliotheca-barroca && claude --chrome`, e cole:

```text
Produção da Bibliotheca Barroca: Henrique Noris, Historia Pelagiana, obra inteira, em etapas.

Leia, antes de qualquer outra coisa: CLAUDE.md, CRITERIOS.md, docs/plano-noris.md, docs/progresso-noris.md (se existir), obras/noris-historia-pelagiana/caso-extra.md e a skill traduzir-capitulo. Eles mandam; este prompt só diz o que fazer nesta sessão. A obra é noris-historia-pelagiana; não mexa nos capítulos das outras obras.

1. Situação: git pull --ff-only, node tools/validar.mjs. Diga em três linhas a etapa atual, o último capítulo feito e se há ponto de controle esperando resposta minha; se houver e eu não tiver respondido nesta mensagem, pare aqui e mostre o que está pendente.

2. Etapa atual do plano:
   - Fontes: baixe o PDF do volume pelo Chrome (seção Fontes da skill), confira com pdfinfo e pela folha de rosto e grave no caminho do plano. Passe ao catálogo na mesma sessão.
   - Catálogo: catalogue o volume inteiro (seção Catálogo da skill), com o link de cada capítulo lido na estrutura de Paderborn, na ordem de produção do plano; confira três entradas abrindo as páginas indicadas; grave obras/noris-historia-pelagiana/catalogo.json; ajuste no plano as siglas, se a divisão do volume for outra.
   - Calibração: produza só o va-01 pelo fluxo completo da skill, com debate, e pare, com o resumo do debate, a proposta inicial de glossário (partindo das formas do glossário do Augustinus) e as convenções de transcrição anotadas no fim de docs/brief-noris-rascunho.md, para eu ler.
   - Rascunho: com a calibração aprovada, produza os capítulos da parte seguinte em paralelo, com agentes (ferramenta Agent, modelo Opus), um capítulo por agente, cada um com o pedido "Leia e siga docs/brief-noris-rascunho.md para o capítulo <id>". Revise cada relatório; capítulo com problema volta ao agente ou fica registrado.
   - Debate: só quando eu pedir.

3. Regras de toda a sessão:
   - Português culto, mas legível e atual; cada termo técnico com a forma do glossário. Não mude entrada existente do glossário sem mim: a proposta vai ao progresso.
   - Não pule a conferência da transcrição. Pare no primeiro limite de uso, em erro que se repita ou em dúvida que dependa de mim.
   - Não mude a ferramenta (tools/, site/, skill) no meio da produção: descreva o problema no progresso.

4. Ao terminar, atualize docs/progresso-noris.md (etapa; capítulos feitos; leituras [?]; propostas de glossário; pontos para mim; próximo passo), commit e push, e me dê o resumo em poucas linhas.
```
