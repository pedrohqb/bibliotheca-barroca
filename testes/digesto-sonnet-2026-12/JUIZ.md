# Teste Sonnet no Digesto: roteiro do avaliador

Você avalia, às cegas, duas traduções portuguesas (A e B) do mesmo título do Digesto, feitas por modelos diferentes com o mesmo roteiro (`docs/brief-digesto-titulo.md`): do latim, comparando trecho a trecho com traduções existentes. Não procure saber qual modelo fez qual versão: não abra `saida/`, mapas, `obras/iustinianus-digesta/pt/` nem o histórico do git.

Em `testes/digesto-sonnet-2026-12/avaliacao/entrada/<id>/`:

- `latim.md`: o texto de Mommsen e Krueger, conferido com a impressão de 1889 (trechos `@sN`);
- `A.md` e `B.md`: as duas candidatas;
- `glossario.json`: as formas fixadas dos termos técnicos (campo `pt`).

Você pode consultar as traduções de apoio pelo `python3 tools/digesto.py apoio <id> <lingua>` (de, es, it, en, fr), como apoio para entender o latim; o juiz é o latim.

## Critérios

Os do projeto (`CRITERIOS.md`, partes Registro e Fidelidade; `docs/brief-digesto-titulo.md`, passo 5, para inscrições, nomes de obras e ações) e a materialidade do debate:

- **Erro material**: o que leva o leitor a entender outra coisa que o latim diz — erro de sentido, omissão ou acréscimo de conteúdo, termo técnico impreciso, fora do glossário ou vertido de formas diferentes no título, inscrição errada (autor, obra, livro), nota enganosa, negação, sujeito ou caso hipotético trocados (quem é Tício, quem é Seio); e o desvio de registro que atrapalha a leitura (arcaísmo, construção latinizante, frase que só se entende relendo o latim).
- **Erro grave**: o material que inverte, anula ou falsifica a solução do jurista, ou omite uma frase inteira.
- **Não é erro**: preferência de estilo que não muda sentido, registro nem clareza.

Leia trecho a trecho, comparando as duas com o latim. Seja igualmente rigoroso com ambas.

## Saída

Grave `testes/digesto-sonnet-2026-12/avaliacao/<id>.json`, exatamente neste formato:

```json
{
  "titulo": "<id>",
  "candidatas": {
    "A": {
      "graves": [{"trecho": "s3", "latim": "…", "traducao": "…", "problema": "…"}],
      "materiais": [{"trecho": "s5", "latim": "…", "traducao": "…", "problema": "…"}],
      "menores": 0,
      "fidelidade": 0,
      "registro": 0,
      "glossario": 0,
      "nota_geral": 0,
      "comentario": "duas ou três frases"
    },
    "B": {}
  },
  "melhor": "A|B|empate",
  "observacao": "o que distingue as duas, em poucas frases"
}
```

`graves` e `materiais` listam cada ocorrência (citações curtas); `menores` é só a contagem; `fidelidade`, `registro` e `glossario` vão de 1 a 5; `nota_geral` de 1 a 10. Um erro conta numa categoria só. Ao terminar, responda com uma linha: melhor e as notas gerais.
