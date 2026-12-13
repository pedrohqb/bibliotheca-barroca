# Revisão por agente: t1-pmf-00

Conferido contra o scan (PDF p. 415 = p. impressa 400; tomo I), em recortes ampliados 2×. O capítulo é só a p. 400 (proêmio e *Huius relectionis summa*); a p. 401 abre o título "Didaci Covarruvias a Leyva Toletani, Relectio regulae Possessor malae fidei, de regul. iur. libro VI." e a *Prima relectionis pars*, de onde vem o `livro_sub`. O proêmio está todo em itálico, e a alegação em redondo foi marcada corretamente; o sumário está em redondo; não há números marginais nem acréscimos de Brederode nesta página.

## Latim corrigido

Nada.

## Tradução corrigida

- s1, *Ex quibus aliquot ipse vidi*: "Vi, porém, que algumas dessas coisas" → "Entre elas, eu mesmo vi que algumas"; o *ipse* tinha sido omitido e o "porém" foi acrescentado sem base no latim.
- s6, *imo eos qui deducuntur a dominio directo*: "e mais, dos que se deduzem" → "ou antes, dos que se deduzem"; o *imo* aqui corrige a frase anterior, não acrescenta.
- s6, *penes priorem dominum*: "o primeiro dono" → "o dono anterior"; *prior* é "anterior", e "primeiro" sugeria o primeiro proprietário da cadeia.

## Para o Pedro

- s5, § 12, *praesertim de ea, quae ob malam fidem procedit*: a tradução põe "da que corre apesar da má-fé" e dá o literal em nota ("que procede por causa da má-fé"). Isso já é interpretação, e o *ob* não diz "apesar de". Não mudei: vale conferir no próprio § 12 da segunda parte o que ele trata, e então escolher entre o literal no texto, com a explicação em nota, e a forma atual.
- s5, nota sobre *missus in possessionem ex causa noxali*: a nota fala da "coisa (ou do escravo, ou do animal) que lhe causou dano". A ação noxal trata do dano causado por escravo ou filho (e, por extensão, pela *pauperies* do animal); o dano iminente de uma coisa (*damnum infectum*) é outra *missio*. Proponho tirar a "coisa" da nota, depois de conferir no § 9.
- s2, *eo quidem animo*: o *quidem* não aparece na tradução ("com o propósito de"). Aqui ele é quase só enfático e não mudei.
- s3, nota: a identificação da "definição do jurisconsulto" com Modestino (D. 41, 3, 3) se confirma em t1-pmf-02, que a cita como *l. 3. ff. de vsucap.*
- Catálogo: a entrada tem `colunas: 400-401` e `paginas: 415-416`, mas o capítulo ocupa só a p. 400 (PDF 415); a p. 401 já é o início da *Prima relectionis pars* (t1-pmf-01). O cabeçalho do latim tem `colunas: 400`, o que está certo. O título no catálogo ("Didacvs Covarrvvias In Reg. …") está em caixa de título, sem normalização.
- `tools/paginas.py` voltou a produzir recortes errados nas páginas 415 e 416 (página de título, com coluna única e larguras de 843 e 2733 px). Recortei com PIL.
