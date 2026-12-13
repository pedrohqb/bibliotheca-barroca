# Revisão independente: Digesto, livro IX (D. 9.1 a 9.4)

Revisor: Claude, sem participação na tradução, segundo `docs/revisao-digesto.md`. Data: 2026-12-12.

Método: tradução lida contra o latim em todos os trechos; latim conferido contra a impressão de 1889 (Krueger) por amostragem; cotejo com as traduções de apoio nos pontos suspeitos. Não foram alterados `estado`, `processo`, glossário, catálogo, `tools/` nem `docs/` (salvo este relatório).

## Resumo

- **Trechos lidos:** 308 (D. 9.1: 23; D. 9.2: 173; D. 9.3: 33; D. 9.4: 79), todos contra o latim.
- **Latim conferido na impressão (amostra):** cerca de 45 trechos (D. 9.1 s6-s21; D. 9.2 s139-s142; D. 9.3 s3-s9, s17-s21; D. 9.4 s58-s63). Nenhuma divergência. Amostra abaixo de 1 em 5 em D. 9.2 e D. 9.4, por limite de tempo.
- **Correções:** 14 (latim: 0).

| Tipo | Nº | Onde |
|---|---|---|
| Sentido | 3 | 9.2 s143; 9.3 s20; 9.4 s46 |
| Registro (mesóclise, arcaísmo) | 6 | 9.1 s17; 9.2 s86, s171; 9.3 s11, s32; 9.4 s55 |
| Forma fixada / uniformidade | 5 | 9.1 s5 (Sérvio); 9.2 s68 (Sula), s143 nota (conjecturou), aspas simples no português (s54, s61, s81, s89); 9.3 s26 (conjectura) |

- **Pontos a decidir (principais):** *noxae dedere* "dar em abandono noxal" (D. 9.1, 9.2) × "entregar por noxa" (brief; D. 9.3, 9.4); D. 9.2 s62 (sujeito "ele" no corpo); D. 9.2 s165 (`[?]` no português); D. 9.4 s1 *vis et potestas*; D. 9.4 s75 (nota sobre o *quia*).
- **Validador:** `node tools/validar.mjs` com 0 erros; no livro IX restam só dois avisos de glossário (*ius* em *in iure*, D. 9.1 s16 e D. 9.4 s49), ambos já explicados em nota.
- Imagens do scan apagadas (`trabalho/rev-09`).
- Não alterados: `estado`, `processo`, latim, glossário, catálogo, `tools/`.

## D. 9.1 — Se se disser que um quadrúpede causou dano

23 trechos, todos lidos. Latim conferido na impressão (p. 124, col. 1b-2a): s6-s21, sem divergência.

Correções:
- s5 (forma fixada): "Servio" → "Sérvio" (forma de 114 ocorrências no corpus, contra 14).
- s17 (registro, mesóclise): "levar-se-á em conta no juízo a Lei Aquília" → "o juízo levará em conta a Lei Aquília".

A decidir:
- *noxae dedere*: o brief fixa "entregar por noxa" (e *noxae deditio* "abandono noxal"); D. 9.1 usa "dar em abandono noxal" (s1 nota, s12, s15, s16, s17) e diz isso na nota de s1. O livro IX mistura as duas formas (ver D. 9.4). Escolher uma.
- s5: a tradução estende "derrubou a carga sobre alguém" aos três casos (lugar, culpa do muleteiro, sobrecarga); no latim o verbo *everterit* só rege o terceiro, e os dois primeiros dependem do *nocuit* implícito. Diferença pequena; pode ficar.

## D. 9.2 — Da Lei Aquília

173 trechos, todos lidos. Latim conferido na impressão (p. 133, col. 1a): s139-s142, sem divergência. Amostra abaixo de 1 em 5 neste título, por limite de tempo; as notas que falam em correção da fonte digital (s23, s152, s164) não foram reconferidas na imagem.

Correções:
- s143 (sentido): *ego apud eum notavi*: "Anotei a respeito dele" → "Anotei na obra dele" (Ulpiano anotou os *Digestos* de Marcelo; "a respeito dele" parece dizer que anotou algo sobre a pessoa).
- s171 (registro, mesóclise): "entender-se-á que valeu mais" → "se entenderá que valeu mais".
- s86 (registro, arcaísmo): "que eu tema que mo causes" → "que eu tema que me causes dano".
- s68 (uniformidade, nota): "Lei Cornélia [...] de Sila" → "de Sula" (forma de s9 e do corpus: 10 × 1).
- s54, s61, s81, s89 (uniformidade): aspas simples ‘…’ no português trocadas por aspas duplas, como no resto da tradução (6 pares; as aspas simples ficam só no latim, como na impressão).
- s143 (uniformidade, nota): "Noodt conjeturou" → "conjecturou" (forma decidida no livro I).

A decidir:
- s62: o corpo diz "ele pode agir pela Lei Aquília", com sujeito gramatical aparente no pintor (escravo morto); a nota já explica que só pode ser o dono. Melhor pôr "o dono pode agir" no corpo e deixar a ambiguidade do latim na nota.
- s165: "em que havia dor [?]": o marcador `[?]` é, pelos critérios, de leitura duvidosa do latim; aqui está no português. Tirar o `[?]` do corpo (a nota já discute *dolor*/*dolo*) ou mantê-lo.
- s153: "deram culpa a um dano" (*damni culpam dederint*) reproduz um latim estranho, com nota; pode ficar, mas "causaram culpavelmente um dano" seria mais legível.
- *noxae dedere*: aqui também "dar em abandono noxal" (s78, s87), contra "entregar por noxa" do brief (ver D. 9.1).

## D. 9.3 — Dos que lançarem ou derramarem alguma coisa

33 trechos, todos lidos. Latim conferido na impressão (p. 130-131): s3-s9 e s17-s21, sem divergência.

Correções:
- s11 (registro, mesóclise): "dar-se-á esta ação contra qualquer deles" → "esta ação será dada contra qualquer deles".
- s32 (registro, mesóclise): "dar-se-á ação útil contra quem foi posto" → "será dada ação útil contra quem foi posto".
- s20 (sentido): *quasi non sit damnum pecuniarium*: "como se não fosse dano pecuniário" (contrafactual, sugere que o dano é pecuniário) → "por não ser, por assim dizer, dano pecuniário" (*quasi* causal; o alemão: *indem derselbe gleichsam kein zu Geld* […] *Schaden ist*). Em s27 o mesmo *quasi* já estava causal ("visto que").
- s26 (uniformidade): "Ruckerus conjetura" → "conjectura" (forma decidida no livro I).

A decidir: nada de relevo. Observação: aqui *noxam dedere* é "entregar por noxa" (forma do brief), ao contrário de D. 9.1.

## D. 9.4 — Das ações noxais

79 trechos, todos lidos. Latim conferido na impressão (p. 136, col. 1a): s58-s63, sem divergência.

Correções:
- s46 (sentido, sujeito trocado): *exceptione a sequenti summovebitur*: "será repelido por exceção por aquele que demandar em seguida" → "por aquele que for demandado em seguida" (quem opõe a exceção é o segundo réu, não um segundo autor).
- s55 (registro, arcaísmo): "e tu mo tiveres entregado por noxa" → "e tu o tiveres entregado a mim por noxa".

A decidir:
- s1: *vis et potestas* "a força e o efeito"; no livro I (D. 1.3 s17) o coordenador decidiu *vim ac potestatem* "força e poder". Uniformizar ou manter (aqui "efeito" é defensável: trata-se do alcance da ação).
- s75: *idcirco legis Aquiliae actio non est, quia, si extraneo damnum dedisset…*: a tradução é literal e a lógica do "porque" é estranha (o fato de caber a Aquília contra um estranho não explica que não caiba entre condôminos). As traduções de apoio também são literais; talvez valha uma nota.
- Cabeçalho `colunas: 133-136` (o título termina na p. 136, col. 1, e a p. 136 abre o livro X na col. seguinte): sem alteração.

