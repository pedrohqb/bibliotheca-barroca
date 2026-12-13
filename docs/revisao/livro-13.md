# Revisão independente: Digesto, livro XIII (D. 13.1 a 13.7)

Revisor: Claude, sem participação na tradução, segundo `docs/revisao-digesto.md`. Data: 2026-12-12.

Método: tradução lida contra o latim em todos os trechos dos sete títulos. Latim conferido contra a impressão de 1889 (Krueger) por amostragem: 13.1 s5-s14; 13.4 s1-s5; 13.5 s41-s48; 13.6 s21-s25; 13.7 s48-s55 e s71-s76 (o grego de s72 incluído). São cerca de 45 de 274 trechos, acima de 1 em 5 nos títulos amostrados. 13.2 e 13.3, que são curtos, não foram conferidos no scan. Cotejo de controle com Scott em D. 13.6.5.12. Também conferi o latim de D. 19.2.41 no próprio repositório, para a nota de D. 13.6.19. Não foram alterados `estado`, `processo`, glossário, catálogo, `tools/` nem `docs/` (salvo este relatório).

## Resumo

- **Trechos lidos:** 274 (13.1: 32; 13.2: 1; 13.3: 5; 13.4: 20; 13.5: 68; 13.6: 61; 13.7: 87).
- **Latim contra o scan:** nenhuma divergência nos trechos conferidos.
- **Erros corrigidos:** 10.

| Tipo | Nº | Onde |
|---|---|---|
| Sentido (sujeito ou negação ambíguos) | 3 | 13.5 s68; 13.6 s3; 13.7 s3 |
| Registro (mesóclise) | 5 | 13.5 s41, s56; 13.6 s35; 13.7 s5, s54 |
| Nota | 2 | 13.6 s25, s56 |

- **Pontos a decidir:** 3 (ver "Gerais").
- **Validador:** 0 erros; nenhum aviso nos títulos do livro XIII.
- Imagens do scan apagadas (`trabalho/rev-13`).

## D. 13.1 — Da *condictio* furtiva

- Trechos lidos: 32, todos contra o latim. Scan: p. 289-290, s5-s14, sem divergência.
- Nada a corrigir. Tradução fiel, e as notas sobre *pro fure* (s7), *deprehensa/adprehensa* (s14) e *mihi* (s19) estão bem fundamentadas.

## D. 13.2 — Da *condictio* fundada na lei

- Trecho lido: 1. Sem observações.

## D. 13.3 — Da *condictio* triticiária

- Trechos lidos: 5. Nada a corrigir.

## D. 13.4 — Do que se deve dar em lugar certo

- Trechos lidos: 20. Scan: p. 291, s1-s5, sem divergência.
- Nada a corrigir.
- Observação: s5, "não está, de modo algum, sempre no poder do réu" (*non utique … semper*) está correto, mas pode ser lido como "nunca". "Não está necessariamente sempre" seria mais claro. Fica como sugestão; não alterei.

## D. 13.5 — Do dinheiro constituído

- Trechos lidos: 68. Scan: p. 293, s41-s48, sem divergência.

### Corrigido
- s68. Antes: "Respondeu que não lhe cabia ação civil a esse título". Depois: "Respondeu que não cabia contra ele ação civil a esse título". Motivo: *nec civilem eo nomine actionem competere* nega a ação contra Mévio. "Não lhe cabia" deixava entender que a ação era dele. Tipo: sentido (ambiguidade de sujeito).
- s41. Antes: "poder-se-á demandar qualquer um pelo todo". Depois: "qualquer um poderá ser demandado pelo todo". Tipo: registro (mesóclise).
- s56. Antes: "poder-se-ia demandar-te imediatamente". Depois: "poderias ser demandado imediatamente". Tipo: registro (mesóclise).

### Observações
- s16: a nota sobre *conveniri debere* / *non debere* é boa e deixa a escolha clara. Sem mudança.

## D. 13.6 — Da ação de comodato ou contrária

- Trechos lidos: 61. Scan: p. 295, s21-s25, sem divergência (*repigneras* confere).

### Corrigido
- s3. Antes: "porque ela não existiu desde o início". Depois: "porque o comodato não existiu desde o início". Motivo: o sujeito implícito de *ab initio non constitit* é o comodato (cf. *nec constitit commodatum* na mesma frase). "Ela" remetia a "esta ação". Tipo: sentido (sujeito).
- s35. Antes: "responder-me-á igualmente pela culpa". Depois: "também me responderá pela culpa". Tipo: registro (mesóclise).
- s25, nota. A nota dizia que, "na última frase, quem fala passa a ser o dono da coisa, o comodante". É o inverso. A partir de *idem Labeo recte dicit*, "eu" é quem recebeu em comodato e deu a coisa em penhor (*sive iam solvi pecuniam*), e "tu" é o comodante (*competere tibi … commodati*). Scott confirma ("if I am not guilty of negligence in redeeming…"). Reescrevi a nota. Tipo: nota.
- s56, nota. Antes: "A mesma lei aparece, sob o nome de Ulpiano, em D. 19.2.41". Depois: "Ulpiano refere a mesma opinião de Juliano em D. 19.2.41". Motivo: D. 19.2.41 (Ulpiano, *ad edictum* 5) é outro texto, que cita Juliano (*Iulianus ait*), e não a mesma lei. Conferido em `la/d19-02.md`. Tipo: nota.

### Observações
- s2: a forma "Pacônio" segue a impressão (*Paconius*) e está explicada em nota, contra "Pacúvio" das traduções de apoio. Está bem.
- s25, nota: "O Código (C. 4.23) traz *repigneras*". Não consegui conferir. C. 4.23 (*de commodato*) não parece reproduzir este fragmento. Sugiro conferir ou retirar a frase.

## D. 13.7 — Da ação pignoratícia ou contrária

- Trechos lidos: 87. Scan: p. 298 (s48-s55) e p. 299 (s71-s76), sem divergência; o grego ἀντίχρησιν (s72) confere.

### Corrigido
- s3. Antes: "e se, porque houve consentimento sobre a própria coisa, ela não se considera dada em penhor; e esta é a melhor opinião". Depois: "e se, porque houve consentimento sobre a própria coisa, se deve considerar que ela está em penhor; e esta é a melhor opinião". Motivo: *numquid … pignori esse videatur: quod magis est* conclui que o bronze está empenhado. O "não" do português, lido ao pé da letra, invertia a solução. Tipo: sentido (negação).
- s5. Antes: "replicar-se-á com a réplica de dolo e fraude". Depois: "ele será rebatido pela réplica de dolo e fraude". Tipo: registro (mesóclise).
- s54. Antes: "aproveitar-lhe-á, portanto,". Depois: "portanto, lhe aproveitará". Tipo: registro (mesóclise).

### Observações
- s69: "a risco dele, credor" explicita *eius*. É um pequeno acréscimo, mas desfaz uma ambiguidade real. Mantive.
- s73: a tradução faz de Semprônio o sujeito de *petit*, contra a letra (*petit a creditore*), e a nota explica a emenda do aparato. Está bem.

## Gerais

### A decidir
1. **"há de" + infinitivo** ("o mesmo se há de dizer", "não se há de dar ouvidos"): 5 ocorrências em 13.7 e cerca de 110 em 70 arquivos do corpus. O `CRITERIOS.md` dá "há de ser livrado" como exemplo de forma a evitar. Leitura A: manter, porque é corrente no português culto e está em toda a obra. Leitura B: trocar por "deve-se" em todo o corpus. Não alterei.
2. **Mesóclises no restante do corpus:** há mesóclises em cerca de 25 outros arquivos de `pt/`. Corrigi só as do livro XIII. Convém uma passada única.
3. **Grego em itálico nas notas** (13.7 s72: "*ἀντίχρησιν*"): o roteiro manda grego sem asteriscos no latim, mas não diz nada sobre as notas. Uniformizar.

### Formas e termos
- As inscrições estão conformes ao roteiro em todos os títulos: Pomponio, Cévola, Trifonino; *Breves*; *Epítomes dos Digestos de Alfeno Varo*; *Comentários à fórmula hipotecária*; *Comentários a Urseio Feroz*; *Diferenças*; *Pareceres*.
- Formas do título que não estão no roteiro, usadas com coerência: "ação de dinheiro constituído", "constituto", "comodante", "ação pignoratícia contrária", "juízo contrário", "ação constitutória" (13.5.20), "anticrese", "dar em abandono noxal".

## Validador

`node tools/validar.mjs`: 0 erros no conjunto (6 obras, 1140 capítulos). Nenhum aviso nos títulos D. 13.1 a 13.7.
