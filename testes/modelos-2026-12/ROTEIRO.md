# Teste de modelos: roteiro de tradução (igual para todos)

Você traduz quatro capítulos do latim para o português, como primeira versão, para a Bibliotheca Barroca. É um teste cego: **não abra** nada em `obras/*/pt/`, `debate/`, `_site/`, `docs/`, nem o histórico do git, e não procure traduções existentes destes textos na web. Use só os arquivos indicados aqui.

## Entrada

Em `testes/modelos-2026-12/entrada/`:

- `C1.la.md` e `C2.la.md`: dois capítulos de Jansênio, *Augustinus* (Lovaina, 1640), teologia da graça; glossário: `glossario-augustinus.json`.
- `C3.la.md` e `C4.la.md`: duas seções de Pedro de Oñate, *De contractibus* (Roma, 1646), direito dos contratos; glossário: `glossario-onate.json`.
- Critérios do projeto: `CRITERIOS.md`, na raiz do repositório (leia as partes Registro e Fidelidade).

Cada arquivo latino tem um cabeçalho e trechos que começam por `@sN <referência>`; `@m` é nota marginal da impressão; `@p` marca parágrafo novo.

## O que fazer

Para cada capítulo `Cn`, escreva `testes/modelos-2026-12/saida/<seu-modelo>/Cn.md` neste formato:

```
---
capitulo: <tradução do campo capitulo>
titulo: <tradução do campo titulo>
---

@s1
<tradução do trecho s1>
@n <nota do tradutor, se houver; uma por linha>

@s2
<tradução do trecho s2>
```

Regras:

- Os mesmos trechos do latim, na mesma ordem, um `@sN` para cada `@sN` do latim (sem a referência de coluna ou página). Não traduza as linhas `@m`; não repita `@p`.
- Registro: português culto, mas legível e atual; sem arcaísmos, mesóclises nem inversões latinizantes; período muito longo pode ser dividido se o sentido não mudar.
- Fidelidade antes da elegância: nada se acrescenta; explicação, dúvida ou jogo de palavras perdido vão em `@n`.
- Termos técnicos: sempre a forma do glossário da obra (campo `pt`), em todo o capítulo. Se o autor usar a palavra noutro sentido, traduza conforme o sentido e explique em `@n`.
- Citação da Escritura: tradução direta do latim citado pelo autor. Remissões (Agostinho, leis, doutores) ficam como no original.
- Itálico do original em `*…*`. Leitura duvidosa do latim (`[?]`): traduza a leitura mais provável e anote.

Trabalhe capítulo a capítulo, na ordem C1, C2, C3, C4. Ao terminar, responda só com uma linha por capítulo: número de trechos traduzidos e de notas.
