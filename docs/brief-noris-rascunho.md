# Briefing para produzir um capítulo de Noris sem debate (subagente)

Decisão do Pedro em 4/12/2026: a *Historia Pelagiana* de Henrique Noris (Pádua, 1708) sai inteira primeiro como **transcrição conferida e tradução em rascunho, sem debate**, com agentes em paralelo; os debates com Codex e Gemini vêm depois, em lote. Você produz **um** capítulo assim, sem perguntar nada a ninguém. Outros agentes trabalham ao mesmo tempo, no mesmo repositório.

## Leia antes

`CRITERIOS.md`, `README.md` (formato), `docs/plano-noris.md` (seções "Edição de base" e "Unidade, ids e trechos"), a seção **Convenções da calibração** no fim deste arquivo, `obras/noris-historia-pelagiana/caso-extra.md`, `obras/noris-historia-pelagiana/glossario.json`, `.claude/skills/traduzir-capitulo/SKILL.md` (passos 2 a 5; você **não** faz os passos 6 e 7) e o capítulo de calibração `obras/noris-historia-pelagiana/la/va-01.md` e `pt/va-01.md` (cabeçalho, trechos, notas e tom). Se já houver capítulo pronto da mesma parte, leia um também.

## Fluxo

- **Capítulo:** a entrada de `obras/noris-historia-pelagiana/catalogo.json` com o seu id; `paginas` são páginas do PDF do volume e cobrem do início do capítulo ao início do seguinte. Confira na primeira imagem que é o capítulo certo.
- **Imagens:** `python3 tools/paginas.py <pdf> /tmp/bib/<id> --paginas <a-b>`; na dúvida sobre uma palavra, amplie o recorte com PIL e leia de novo.
- **Transcrição:** pelo `CRITERIOS.md` e pelas convenções abaixo; trechos pelos parágrafos (§), divididos em fim de frase quando passarem de 250 palavras; referência = página impressa (`@s3 72`). Depois, a **conferência** linha a linha contra os recortes (palavra saltada, linha repetida, abreviatura, fim de página). Ela não se pula.
- **Cabeçalho do latim:** `id`, `ordem` (posição no catálogo, contando de 1), `livro` (o do catálogo), `capitulo`, `titulo` (como impresso, normalizado), `colunas` (as páginas impressas, ex. `72-79`), `scan`, `transcricao: provisoria`.
- **Cabeçalho da tradução:** como `pt/va-01.md` (`livro`, `livro_curto`, `capitulo`, `titulo` traduzido, `tradutor: Pedro H. Q. Barreto`), com `processo: Primeira versão com Claude` e `estado: rascunho`.
- **Glossário:** use as formas fixadas. Termo técnico novo que vai voltar: acrescente uma entrada com a ferramenta **Edit**, antes do `]` final, sem reescrever o arquivo (outros agentes editam o mesmo arquivo; releia antes de criar). Nunca mude entrada existente: proposta vai ao relatório.
- **Tradução:** português culto, legível e atual (sem arcaísmo, mesóclise, inversão latinizante). Fidelidade antes da elegância; nada se acrescenta, explicação vai em `@n`. Não omita *enim*, *etiam*, *tamen*, *quidem*, *semper*; confira antecedente dos relativos e concordância. Citações de Padres, concílios e papas: tradução do latim que Noris cita; remissões na forma do original. Releia você mesmo, trecho a trecho com o latim ao lado, como um revisor cético.
- **Validar e publicar:** `node tools/validar.mjs` e `node tools/build.mjs` sem erro no seu capítulo. Commit **só dos seus arquivos** (`la/<id>.md`, `pt/<id>.md` e, se mexeu, `glossario.json`). Antes do push: `git pull --rebase --autostash`; se o push falhar por corrida, repita. Mensagem: `noris-historia-pelagiana <id>: transcrição e tradução (rascunho, sem debate)`, com no corpo as leituras `[?]` e as dúvidas principais, terminando com
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`
- **Não mexa** em `catalogo.json`, `tools/`, `site/`, na skill nem em `docs/`. Correção do catálogo vai no relatório.

## Paradas

Erro que se repete ou ferramenta quebrada: pare, não commite capítulo pela metade, relate. Não mude a ferramenta.

## Relatório final

Curto: capítulo; commit (hash) ou por que não; número de trechos; entradas novas do glossário; propostas de mudança do glossário; leituras `[?]`; dúvidas de tradução para o debate; correções para o catálogo.

## Convenções da calibração

(Preenchidas na calibração do `va-01`.)
