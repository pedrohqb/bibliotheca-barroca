# Critérios da edição

## Edição de base

Só impressões antigas digitalizadas, em domínio público. Cada obra registra em `obra.json` a impressão (lugar, impressor, ano) e o exemplar digitalizado; cada capítulo registra o link do scan e as colunas ou páginas que ocupa. Edições críticas modernas servem para conferir leituras difíceis, nunca como texto de base, porque o aparato e as emendas delas podem ter direitos.

As imagens não são copiadas para o repositório: o site aponta para o scan na biblioteca de origem.

## Transcrição

O texto latino é uma transcrição normalizada para leitura, não diplomática:

- abreviaturas e sinais tironianos desenvolvidos (*&* → *et*, *q;* → *que*, til de nasal → *m*/*n*);
- *ſ* longo → *s*; *æ*, *œ* → *ae*, *oe*; *ij* final → *ii* (*alijs* → *aliis*);
- acentos gráficos da época retirados (*quàm*, *ergò*, *reipsâ* → *quam*, *ergo*, *reipsa*);
- grafia da impressão mantida em tudo o mais: *j* e *v* como estão (*hujus*, *jam*), *lachrymarum*, *caeteris*, *coelo*, e as variações do próprio impressor (*hujusmodi* e *huiusmodi*);
- versaletes do nome de Jesus (IESV) → *Iesu*, *Iesus*;
- pontuação da impressão mantida, sem o espaço antes de sinais;
- itálico da impressão (citações) marcado com `*…*`;
- notas marginais da impressão registradas com `@m`, tal como impressas; leitura duvidosa marcada com `[?]`;
- acréscimos de editor posterior que a própria impressão marca como tais (por exemplo, os de Brederode na edição de Antuérpia de 1610 do Covarrubias) saem do corpo do texto e vão para o rodapé do trecho com `@a`, deixando a âncora `{a1}`, `{a2}`… no ponto em que estavam; são transcritos e traduzidos com os mesmos critérios. Só sai do corpo o que a impressão marca; na dúvida sobre onde a marca começa ou termina, `[?]` e nota.

Limitação do projeto: a transcrição é conferida pelo agente que a faz e, depois, no debate (os revisores apontam leituras suspeitas, e quem aplica o resultado confere na imagem do scan antes de corrigir o latim). Não há conferência humana integral contra o scan; o Pedro corrige só o defeito que perceber. O campo `transcricao` fica `provisoria` e só passa a `conferida` se o capítulo for conferido inteiro por uma pessoa; o site não mostra esse campo.

## Transcrição do alemão (obras pandectísticas; a confirmar pelo Pedro, ver `docs/calibracao-pandectistica.md`)

- Fraktur em letra comum; *ſ* → *s*; ligaduras desfeitas; grafia da impressão mantida (*Theil*, *seyn*, *Daseyn*), sem modernizar.
- Espaçado (*Sperrsatz*, inclusive Antiqua espaçada) → `*…*`; se só parte de um composto está espaçada, marca-se a palavra inteira. Palavras em Antiqua dentro da Fraktur ficam sem marcação.
- Cabeçalho corrente e número de página fora do texto; hifenização de fim de linha desfeita. Trecho = parágrafo da impressão.
- Notas do autor com `@r` (chamada `{r1}`, por trecho; citações de fontes e literatura como impressas, só a prosa se traduz). No Jhering, a nota abre com o número impresso, porque o autor remete a notas por número.
- O OCR (MDZ, Internet Archive) é só ponto de partida e sempre se confere contra a imagem: erros típicos são *tz* lido como *k*, *s* ou *z*, *J* como *I*, *x* como *r*. Defeito do exemplar e erro de impressão ficam como estão, com `@n`.

## Tradução

**Registro.** Português culto, mas legível e atual: o de um bom ensaio de hoje, não o de um texto do século XIX.

- Nada de arcaísmos, mesóclises ou inversões latinizantes (*conhece-a todo aquele*, *se nos ensina*, *há de ser livrado*); a ordem das palavras é a natural do português.
- Período latino muito longo pode ser dividido em dois ou mais quando isso não muda o sentido nem a ênfase; a divisão é anotada se a estrutura do argumento depender dela.
- Vocabulário corrente sempre que existir equivalente exato; a palavra rara só entra quando é termo técnico ou quando a corrente perderia sentido.
- Termos técnicos (teológicos, filosóficos, jurídicos) com uma forma só ao longo de todo o texto, a do glossário: o mesmo termo latino, no mesmo sentido, tem sempre a mesma tradução, em todos os capítulos. Quando o autor usa a palavra noutro sentido, a tradução muda e o motivo vai em nota.

**Fidelidade.**

- Fidelidade antes da elegância: nada se acrescenta ao texto; explicação vai para nota (`@n`).
- O glossário (`glossario.json`) fixa a versão dos termos técnicos para a obra inteira, e o validador avisa quando um trecho foge dele.
- Citações da Escritura: tradução direta do latim citado pelo autor, porque o argumento costuma depender da palavra latina; a divergência com as versões correntes vai em nota.
- Remissões (Agostinho, concílios, Escritura) são conferidas na fonte antes de passar a tradução para `revisada`; numeração antiga (por exemplo, cartas de Agostinho antes dos Maurinos) é indicada como tal.
- Jogos de palavras e ambiguidades do latim são conservados quando possível; quando não, nota.

O debate entre IAs só se faz quando a obra não tem outra tradução que sirva de comparação. Obra com traduções existentes (o Digesto, por exemplo) é traduzida do latim e comparada com elas, trecho a trecho, com as edições usadas registradas em `obra.json` → `traducoes_cotejadas` e no `processo`; fica `cotejada` e não vai a debate.

Estados da tradução (`estado:` no cabeçalho):

| Estado | O que significa |
|---|---|
| `rascunho` | primeira versão, ainda sem debate |
| `cotejada` | tradução feita do latim e comparada com outras traduções da obra; não vai a debate ("tradução com comparações" no site) |
| `debatida` | passou pelo debate entre modelos; objeções registradas em `debate/` |
| `revisada` | revista pelo tradutor, com remissões conferidas |
| `publicada` | revisão final concluída |
