# Calibração da pandectística (2026-12-15)

Etapa 1 do `docs/plano-pandectistica.md`: Jhering, *Culpa in contrahendo* (inteiro) e Savigny, *System*, §§ 4, 5 e 52. Tudo em `estado: cotejada`, `transcricao: provisoria`. **Para o Pedro ler e aprovar antes da produção.**

## O que foi feito

| Obra | Capítulos | Palavras alemãs (corpo) |
|---|---|---|
| `savigny-system` | `p004` (§ 4), `p005` (§ 5), `p052` (§ 52) | cerca de 1.500 |
| `jhering-culpa-in-contrahendo` | `c00` Introdução (S. 1-8), `c01` I (8-22), `c02` II (23-56), `c03-1` III (56-82), `c03-2` III (82-106), `c04` Aditamento (106-112) | cerca de 24.900 |

- Original conferido contra as imagens: MDZ (Savigny) e PDF do Internet Archive (Jhering, sem camada de texto). Para o Jhering o OCR do MDZ da reimpressão de 1881 (*Gesammelte Aufsätze*) serviu só de rascunho de leitura; vale sempre a impressão de 1861.
- Cotejo: Savigny §§ 4-5 com Scialoja (1886) e Holloway (1867); § 52 com Scialoja. Jhering com Meulenaere (1893). Guenoux e Mesía-Poley foram consultados no § 4, mas ainda não constam de `traducoes_cotejadas` (sem data de morte).
- Jhering: quatro agentes Sonnet em paralelo (introdução e I; II; III primeira parte; III segunda parte e Aditamento), cada um com o mesmo roteiro; revisão minha por amostragem e validação do conjunto.

## Achados que importam

1. **Leitura corrigida (Savigny, p. 6, § 4)**: as duas linhas em corpo menor e em duas colunas no pé da p. 6 foram tomadas, na calibração, por fragmento estranho colado ao exemplar. Na produção, o agente dos §§ 1–3 e a imagem mostraram que são o fim da nota (a) do § 3 (que começa na p. 5), e a nota do § 4 foi corrigida. Lição: antes de declarar defeito do exemplar, ler a nota anterior.
2. **OCR**: o OCR do MDZ e o de 1881 leem *tz* como *k*, *s* ou *z* ("Gesek", "Schadensersak", "benußt") e *J* como *I*. Só a conferência pela imagem corrige.
3. **Páginas do PDF do Jhering**: página do PDF = S + 9 (S. 1 é a p. 10; a p. 9 está em branco). Links de scan e catálogo já acertados.
4. **Meulenaere traduziu o texto de 1881, não o de 1861**. Diverge do alemão de 1861 em remissões de página, números de artigos de projeto de lei (1881 trocou o projeto de Nuremberg pelo Código Comercial promulgado) e em pequenas leituras; os pontos de sentido estão em `@n`. Num caso (o telegrama do c00) Meulenaere acrescenta por conta própria um erro (*haufen* "quer dizer comprar").
5. **Erros de impressão de 1861 mantidos e anotados** (por exemplo "Dem römischem Recht"; "Mand. 17. 4)" onde o título certo é 17.1; citação errada de títulos do Digesto). Meulenaere corrige alguns em silêncio.
6. **Holloway** (inglês, 1867) traduz mal *Erwerb des Vaters durch die Kinder* ("inheritance by the children to the father"); Scialoja acerta. Anotado no § 5.

## Critérios de transcrição do alemão (proposta para o `CRITERIOS.md`)

Estes foram os critérios efetivamente seguidos; proponho adotá-los. (Vão também para `CRITERIOS.md`, marcados como "a confirmar".)

- Fraktur em letra comum; *ſ* → *s*; ligaduras desfeitas; **grafia da impressão mantida** (*Theil*, *seyn*, *Daseyn*, *Contrakts*…), mesmo com variações do próprio impressor.
- Espaçado (*Sperrsatz*, inclusive Antiqua espaçada) → `*…*`. Se só parte de um composto está espaçada, marca-se a palavra inteira. Nomes próprios espaçados também. Linha inteira com espaçamento uniforme pode ser justificação, não ênfase: nesse caso decidiu-se caso a caso.
- Palavras em Antiqua dentro da Fraktur (latim, títulos) ficam sem marcação.
- Cabeçalho corrente e número de página fora do texto; hifenização de fim de linha desfeita.
- Trecho = parágrafo da impressão. Intertítulos e itens numerados de listas viram trechos próprios. Citação em bloco fica no trecho que a introduz, ou, quando é longa, em trecho próprio.
- **Notas do autor** (`@r`): chamada `{r1}` por trecho; no Jhering, a nota abre com o número impresso (`@r 46) …`), porque ele remete a notas por número. Citações de fontes e de literatura ficam como impressas; só a prosa da nota se traduz. Nota que continua na página seguinte é unida.
- Defeito do exemplar, leitura duvidosa: `[?]` e `@n`; não houve nenhum `[?]` nesta calibração. Erro de impressão: mantido e anotado em `@n`.

## Decisões de glossário para o Pedro

Os glossários não foram alterados. Os agentes fixaram os termos abaixo para trabalhar; **proponho promovê-los ao glossário depois do seu aval**, e uniformizar os conflitos assim:

**Conflitos entre as partes do Jhering (e com o Savigny)**

| Alemão | Usos hoje | Proposta |
|---|---|---|
| *Versehen* (o engano ao transmitir, no caso do telegrama) | "engano" (introdução, I) e "lapso" (III, Aditamento) | **lapso** |
| *Depesche* | "telegrama" (introdução) e "despacho telegráfico" (II, III, Aditamento) | **telegrama** |
| *Unrecht* | "injusto" (Savigny § 52) e "ilícito" (Jhering II, III) | **ilícito** onde é fato jurídico (Jhering); **injusto** como categoria geral oposta a *Recht* (Savigny). Decisão sua. |
| *Verbindlichkeit* | "obrigação" (I, II), "força vinculante" (III, quando abstrata) | **obrigação** como regra; "força vinculante" só para a *abstrakte Verbindlichkeit* do contrato, com `@n` |
| *Ersatz* simples / *Schadloshaltung* | "ressarcimento" | **ressarcimento**; *Schadensersatz* = **indenização** |
| *Darlehn* | "mútuo" e "empréstimo" | **mútuo** (no Savigny § 4 usei "empréstimo"; ajustar) |

**Termos que ainda não estão no glossário e os agentes usaram de modo consistente**: *Gültigkeit* validade; *Nichtigkeit* nulidade; *Ungültigkeit* invalidade; *Erfüllung* cumprimento; *Erfüllungsinteresse* interesse no cumprimento; *positives/negatives Vertragsinteresse* interesse contratual positivo/negativo; *Bote* mensageiro; *Schriftsteller* autor; *Kläger* demandante; *Beklagter* réu; *Contractsklage* ação contratual; *Auslobung* promessa pública de recompensa; *Rechtssatz* regra jurídica (sem relação com *Rechtsregel* = regra de direito, que usei no Savigny); *Vertrauen* confiança; *Zuverlässigkeit* confiabilidade; *Verkehr* tráfico; *Haftung* responsabilidade; *Leistung* prestação; *Stellvertreter* representante; *Vollmacht* procuração; *Offerent/Oblat* ofertante/oblato. Há dezenas de outros, de segundo plano, nos relatórios dos agentes; posso reuni-los numa tabela se você quiser.

**Termos do Savigny usados nos §§ 4, 5 e 52** (também sem glossário): *Rechtsregel* regra de direito; *Rechtsfall* caso jurídico; *Urtheil* juízo (ou sentença, quando é ato do juiz); *Befugniß* faculdade; *Subsumtion* subsunção; *Gesammtanschauung* visão de conjunto.

## Pontos para sua leitura crítica

- O registro da tradução: ver `pt/p004.md` e `pt/p005.md` (Savigny) e, como amostra do Jhering, `pt/c04.md` (curto) e o começo de `pt/c02.md` (teoria).
- Anotações em `@n`: dosei pouco, só termo difícil, divergência entre traduções antigas e erro de impressão. Diga se quer mais ou menos.
- Cabeçalho `pt`: o Jhering usa "Artigo de 1861 (Jahrbücher, vol. 4)" como livro; o Savigny, "Livro I — Fontes".
- Isto ainda não passou por conferência humana: o campo `transcricao` fica `provisoria`.

## Próximos passos, se aprovado

1. Promover os termos acima ao glossário (com a sua decisão) e uniformizar os conflitos nos capítulos.
2. Produção: Savigny, *Beruf* (1828), *System*, *Obligationenrecht*, *Besitz*, Windscheid, nessa ordem; lotes de até 10 mil palavras, terminando no fim de um §.
3. Datas de morte (Guenoux, Mesía, Poley) para completar `traducoes_cotejadas`.
