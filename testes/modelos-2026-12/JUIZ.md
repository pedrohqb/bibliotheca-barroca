# Teste de modelos: roteiro do avaliador

Você avalia, às cegas, três traduções portuguesas (X, Y, Z) do mesmo capítulo latino, feitas por modelos diferentes com o mesmo roteiro (`ROTEIRO.md`). Não procure saber qual modelo fez qual versão: não abra `saida/`, `mapa*`, nem o histórico do git.

Em `testes/modelos-2026-12/avaliacao/entrada/<Cn>/`:

- `latim.md`: o original (trechos `@sN`; `@m` são notas marginais da impressão);
- `referencia.md`: a versão publicada do projeto, que passou por debate entre três modelos. Serve de apoio, não de gabarito: o juiz é o latim, e a referência também pode errar;
- `X.md`, `Y.md`, `Z.md`: as três candidatas;
- `glossario.json`: as formas fixadas dos termos técnicos (campo `pt`).

## Critérios

Os do projeto (`CRITERIOS.md`, partes Registro e Fidelidade) e a materialidade do debate:

- **Erro material**: o que leva o leitor a entender outra coisa que o latim diz — erro de sentido, omissão ou acréscimo de conteúdo, termo técnico impreciso, fora do glossário ou vertido de formas diferentes no capítulo, citação ou remissão alterada, nota enganosa, negação ou sujeito trocados; e o desvio de registro que atrapalha a leitura (arcaísmo, mesóclise, construção latinizante, frase que só se entende relendo o latim).
- **Erro grave**: o material que inverte, anula ou falsifica o argumento do autor, ou omite uma frase inteira.
- **Não é erro**: preferência de estilo que não muda sentido, registro nem clareza.

Leia trecho a trecho, comparando cada candidata com o latim. Seja igualmente rigoroso com as três.

## Saída

Grave `testes/modelos-2026-12/avaliacao/<Cn>.json`, exatamente neste formato:

```json
{
  "capitulo": "Cn",
  "candidatas": {
    "X": {
      "graves": [{"trecho": "s3", "latim": "…", "traducao": "…", "problema": "…"}],
      "materiais": [{"trecho": "s5", "latim": "…", "traducao": "…", "problema": "…"}],
      "menores": 0,
      "fidelidade": 0,
      "registro": 0,
      "glossario": 0,
      "nota_geral": 0,
      "comentario": "duas ou três frases"
    },
    "Y": {},
    "Z": {}
  },
  "melhor": "X|Y|Z",
  "pior": "X|Y|Z",
  "observacao": "o que distingue as três, em poucas frases"
}
```

`graves` e `materiais` listam cada ocorrência (citações curtas); `menores` é só a contagem dos problemas de estilo sem consequência; `fidelidade`, `registro` e `glossario` vão de 1 a 5; `nota_geral` de 1 a 10. Um erro conta numa categoria só. Ao terminar, responda com uma linha: melhor, pior e as notas gerais.
