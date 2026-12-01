# Teste: Sonnet no Digesto (tradução com comparações, sem debate)

Pedido do Pedro, 2026-12-01. O teste anterior (`testes/modelos-2026-12/RELATORIO.md`) mostrou o Sonnet com cerca de 2 erros materiais por mil palavras de latim na primeira versão, contra quase nenhum do Opus, mas sem comparação com traduções existentes. Aqui se mede o caso do Digesto, em que a tradução é feita já comparando, trecho a trecho, com as traduções de apoio, e não passa por debate.

**Títulos:** `d10-01` (Da demarcação de limites), `d13-01` (Da *condictio* furtiva) e `d18-05` (Da rescisão da venda), cerca de 2.800 palavras de latim, de livros sem revisão independente.

**Comparação:** a versão publicada (Opus, feita pelo `docs/brief-digesto-titulo.md`) contra uma versão nova do Sonnet, feita pelo mesmo roteiro, com o mesmo latim já conferido e as mesmas traduções de apoio. Avaliação às cegas por um modelo que não seja nenhum dos dois.

## Como rodar (na VM)

Sessão XFCE: `cd ~/bibliotheca-barroca && git pull && claude`, e cole:

```text
Rode o teste descrito em testes/digesto-sonnet-2026-12/PROMPT.md, seção "Passos da sessão". Siga os passos na ordem, sem mexer em obras/, tools/, docs/ nem no glossário.
```

## Passos da sessão

1. **Entrada.** Para cada id (`d10-01`, `d13-01`, `d18-05`), copie `obras/iustinianus-digesta/la/<id>.md` para `testes/digesto-sonnet-2026-12/entrada/<id>.la.md`. Não copie nem abra `obras/iustinianus-digesta/pt/<id>.md` antes do passo 3.

2. **Tradução pelo Sonnet.** Para cada id, chame um subagente (ferramenta Agent) com `model: "sonnet"` e este pedido, trocando `<id>`:

   > Você está em ~/bibliotheca-barroca. Leia CRITERIOS.md, docs/plano-digesto.md e docs/brief-digesto-titulo.md (inclusive a parte sobre arquivos grandes e o gateway RBSA, escopo bibliotheca-digesto). Faça **só os passos 4 (apoio) e 5 (tradução)** do roteiro para o título `<id>`: o latim já está conferido em `testes/digesto-sonnet-2026-12/entrada/<id>.la.md` (não refaça os passos 1 a 3). Use as traduções de apoio de todas as línguas, trecho a trecho, como manda o roteiro, e o glossário da obra. Grave a tradução em `testes/digesto-sonnet-2026-12/saida/sonnet/<id>.md`, no formato do roteiro. **Não abra** `obras/iustinianus-digesta/pt/`, `docs/revisao/`, `testes/digesto-sonnet-2026-12/saida/opus/` nem o histórico do git. Não faça commit. Ao terminar, responda: trechos traduzidos, notas, traduções de apoio efetivamente usadas, e termos recorrentes fora do glossário que você escolheu.

   Os três podem rodar em paralelo.

3. **Versão do Opus.** Copie `obras/iustinianus-digesta/pt/<id>.md` para `testes/digesto-sonnet-2026-12/saida/opus/<id>.md`.

4. **Conferência mecânica.** `node testes/digesto-sonnet-2026-12/conferir.mjs` (grava `mecanica.json`).

5. **Avaliação às cegas.** `node testes/digesto-sonnet-2026-12/preparar-avaliacao.mjs ~/mapa-digesto-sonnet.json` (embaralha as duas versões em A e B por título; o mapa fica fora do repositório). Depois, para cada id, chame um avaliador com o pedido abaixo, trocando `<id>`. O avaliador não pode ser Opus nem Sonnet: use `model: "fable"` se a ferramenta Agent aceitar; se não aceitar, rode o mesmo pedido pelo Codex (`codex exec`, com acesso de leitura ao repositório e escrita só em `testes/digesto-sonnet-2026-12/avaliacao/`) e anote no relatório qual avaliador foi usado.

   > Você está em ~/bibliotheca-barroca. Leia e siga à risca testes/digesto-sonnet-2026-12/JUIZ.md e avalie o título `<id>` (arquivos em testes/digesto-sonnet-2026-12/avaliacao/entrada/<id>/). Grave o resultado em testes/digesto-sonnet-2026-12/avaliacao/<id>.json. Não abra saida/, mapas, obras/iustinianus-digesta/pt/ nem o git. Não faça commit.

6. **Resultado.** Copie o mapa para `testes/digesto-sonnet-2026-12/mapa.json`, some as avaliações por modelo e escreva `testes/digesto-sonnet-2026-12/RELATORIO.md` no molde de `testes/modelos-2026-12/RELATORIO.md`: método, tabela por modelo (nota geral, erros graves, materiais, menores, fidelidade, registro, glossário), tabela por título, a lista dos erros materiais de cada modelo (do JSON), limites e uma conclusão de uma frase: o Sonnet pode ou não fazer as traduções com comparações. Inclua os tokens consumidos por cada subagente de tradução. `git add testes/digesto-sonnet-2026-12`, commit ("Teste: Sonnet no Digesto"), pull --rebase e push.
