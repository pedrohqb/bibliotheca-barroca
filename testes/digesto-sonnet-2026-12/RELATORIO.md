# Teste: Sonnet no Digesto (tradução com comparações, sem debate)

Pedido do Pedro, 2026-12-01: ver se o Sonnet pode fazer as traduções do Digesto, que se fazem já comparando, trecho a trecho, com as traduções existentes e não passam por debate. O teste anterior (`testes/modelos-2026-12/RELATORIO.md`) mediu a primeira versão sem comparação e deu ao Sonnet cerca de 2 erros materiais por mil palavras de latim.

## Como foi feito

- **Amostra:** três títulos de livros sem revisão independente, cerca de 2.800 palavras de latim e 72 trechos: `d10-01` (Da demarcação de limites, 26 trechos), `d13-01` (Da *condictio* furtiva, 32) e `d18-05` (Da rescisão da venda, 14).
- **Tradução:**
  - **Opus:** a versão publicada em `obras/iustinianus-digesta/pt/`, feita pelo `docs/brief-digesto-titulo.md`.
  - **Sonnet:** uma versão nova do Sonnet 5.5, um subagente por título (`model: "sonnet"`), que fez só os passos 4 (apoio) e 5 (tradução) desse roteiro.
  - **Entrada comum:** os dois partiram do mesmo latim já conferido, com as mesmas traduções de apoio e o mesmo glossário.
  - **Isolamento:** o Sonnet não teve acesso à versão publicada.
- **Apoio usado pelo Sonnet:**
  - `d10-01` e `d13-01`: as seis traduções (Hulot, Otto-Schilling-Sintenis, Vignali, García del Corral, Monro, Scott).
  - `d18-05`: cinco, porque Monro só cobre os livros 1 a 15.
- **Conferência mecânica:** `conferir.mjs`, que grava `mecanica.json`.
- **Avaliação às cegas:**
  - Avaliador: Claude Fable 5.2, que não é nenhum dos dois concorrentes, um por título (`JUIZ.md`).
  - A ferramenta Agent aceitou `model: "fable"`, então não foi preciso usar o Codex.
  - As duas versões foram embaralhadas em A e B por `preparar-avaliacao.mjs`, que tira do cabeçalho o que identifica a produção.
  - O mapa (`mapa.json`) ficou fora do repositório até o fim.
  - O sorteio deu A = Sonnet nos três títulos; os avaliadores não sabiam disso.

## Resultado

| | Opus | Sonnet |
|---|---|---|
| Nota geral (soma de 3 títulos, máx. 30) | 22 | 22 |
| Erros graves | 0 | 0 |
| Erros materiais | 3 | 3 |
| Problemas menores | 22 | 21 |
| Fidelidade / registro / glossário (soma, máx. 15 cada) | 13 / 12 / 11 | 12 / 11 / 13 |
| Melhor versão do título | 1 (`d18-05`) | 1 (`d10-01`) |
| Empate | 1 (`d13-01`) | 1 (`d13-01`) |

Por título (nota geral e erros materiais):

| | Opus | Sonnet | Melhor |
|---|---|---|---|
| `d10-01`, demarcação de limites | 7 (1) | 8 (1) | Sonnet |
| `d13-01`, *condictio* furtiva | 7 (1) | 7 (1) | empate |
| `d18-05`, rescisão da venda | 8 (1) | 7 (1) | Opus |

**Conferência mecânica:**

| | Opus | Sonnet |
|---|---|---|
| Trechos alinhados com o latim | 72 de 72 | 72 de 72 |
| Trechos vazios | 0 | 0 |
| Mesóclises | 0 | 0 |
| Termos fora do `glossario.json` (em 59 usos) | 0 | 1 |
| Notas | 48 | 57 |
| Razão de palavras pt/la | 1,38 a 1,41 | 1,36 a 1,45 |

## Erros materiais

### Opus

| Título | Trecho | Latim | Tradução | Problema |
|---|---|---|---|---|
| `d10-01` | s12 | *ego et socius meus … adversarii esse non possumus* | "eu e o meu sócio não podemos ser adversários" | *socius* em condomínio tem a forma fixada "condômino"; o erro se repete em s22. |
| `d13-01` | s1 e todo o título | *condicere* | "reclamar por *condictio*" | A tabela do brief fixa "reclamar pela *condictio*"; o termo central aparece cerca de 25 vezes na forma errada, e a nota de s1 a consagra. |
| `d18-05` | s10 | *tutore auctore … sine tutore auctore* | "com a autorização do tutor" | A forma fixada é "com a autoridade do tutor"; o próprio trecho alterna as duas. |

### Sonnet

| Título | Trecho | Latim | Tradução | Problema |
|---|---|---|---|---|
| `d10-01` | s19 | *integrum locum adsignare compellitur* | "atribuir o lugar por inteiro aos demais" | No corpo, lê-se como entregar o lugar todo aos outros; só a nota desfaz a leitura errada. |
| `d13-01` | s3 | *veluti si heres sit institutus* | "como se ele tiver sido instituído herdeiro" | É agramatical, soa contrafactual e deixa ambíguo quem foi instituído herdeiro (o escravo). |
| `d18-05` | s3 e s6 | *antequam fuerit res secuta* | "antes que a coisa tenha tido seguimento" | Calque latinizante, que só se entende relendo o latim ou a nota. |

## Leitura

- **Os erros são de tipos diferentes.**
  - Os três erros materiais do Opus são de **forma fixada**: o termo está certo no sentido, mas fora da forma da tabela do brief. Uma passagem mecânica os corrige.
  - Os três do Sonnet são de **sentido ou registro** no corpo do texto: um passo obscuro, um agramatical, um calque. Para achá-los, é preciso ler a tradução contra o latim.
  - Nenhum dos dois inverteu solução, omitiu frase ou errou inscrição.
- **Sonnet:**
  - Segue melhor as formas fixadas: nota 13 em glossário, contra 11 do Opus.
  - Anota mais e cita bem as traduções de apoio.
  - Perde em registro, com calques e inversões pontuais. O pior caso é o `d18-05` (registro 3).
- **Opus:**
  - Lê o latim com mais segurança e escreve com mais naturalidade nos passos difíceis, como `d13-01` s3, s19, s27 a s32 e `d18-05` inteiro.
  - Em duas notas do `d10-01` (s6 e s16), atribui a Vignali leituras que ele não tem.
- **Comparado com o teste anterior:** sem comparação, o Sonnet teve 9 erros materiais em 4.300 palavras (cerca de 2 por mil). Aqui, com as traduções de apoio, teve 3 em 2.800 (cerca de 1 por mil), o mesmo número do Opus.

## Limites do teste

- **Amostra pequena:** três títulos, um avaliador por título. Com 3 a 3 em erros materiais e 22 a 22 na nota, o teste não distingue os dois modelos; também não mostra que sejam iguais.
- **As duas versões não estão em pé de igualdade:**
  - A do Opus é a publicada, que pode ter passado por correções depois da primeira versão (o histórico do git não foi aberto).
  - A do Sonnet é a primeira versão, sem retoque.
- **Formas fixadas do brief:** as formas que pesaram contra o Opus estão na tabela de `docs/brief-digesto-titulo.md` (linhas 141 e 143), não no `glossario.json`, e por isso o `conferir.mjs` não as pega.
  - As versões publicadas de `d13-01` ("reclamar por *condictio*"), `d10-01` ("sócio" em s12 e s22) e `d18-05` ("autorização do tutor" em s10) se desviam dessa tabela.
  - Este teste não as corrigiu, porque não mexe em `obras/`.
- **Marcas `@p`:** as três versões publicadas do Opus não têm as marcas de início de lei, que o latim tem (13, 20 e 10). As do Sonnet têm. O `conferir.mjs` não verifica isso; o avaliador do `d10-01` notou.
- **Correções do avaliador não conferidas:** as notas que o avaliador apontou como inexatas sobre o apoio (Opus, `d10-01` s6 e s16) não foram conferidas à parte.
- **Custo:** não foi medido em dinheiro. Tokens consumidos pelos subagentes:

| Subagente | Título | Tokens |
|---|---|---|
| Tradução (Sonnet) | `d10-01` | 147.121 |
| Tradução (Sonnet) | `d13-01` | 194.359 |
| Tradução (Sonnet) | `d18-05` | 142.039 |
| **Tradução (Sonnet), total** | | **483.519** |
| Avaliação (Fable) | `d10-01` | 100.435 |
| Avaliação (Fable) | `d13-01` | 95.650 |
| Avaliação (Fable) | `d18-05` | 100.675 |

  Os tokens do Opus na produção original não foram medidos.

## Conclusão

O Sonnet pode fazer as traduções com comparações do Digesto: com as traduções de apoio, empatou com o Opus em nota (22 a 22) e em erros materiais (3 a 3), sem erro grave. Mas seus erros são de sentido e de registro, mais difíceis de achar do que os desvios de forma fixada do Opus; por isso uma conferência dos passos difíceis contra o latim continua necessária.

## Arquivos

| Arquivo | O que é |
|---|---|
| `PROMPT.md` | o teste e os passos da sessão |
| `entrada/` | o latim conferido |
| `saida/opus/`, `saida/sonnet/` | as traduções |
| `avaliacao/entrada/` | o que o avaliador recebeu (A e B) |
| `avaliacao/<id>.json` | a avaliação de cada título, com cada erro citado |
| `mapa.json` | letra → modelo |
| `mecanica.json` | a conferência mecânica |
| `conferir.mjs`, `preparar-avaliacao.mjs`, `JUIZ.md` | os scripts e o roteiro do avaliador |
