# Revisão do livro 28

Revisor: Claude, sem participação na tradução. Data: 2026-12-12. Revisão rápida (cerca de 18 minutos), segundo o roteiro comum da revisão dos livros XX a L.

## Resumo

- **Títulos revistos:** D. 28.1 a 28.8 (varreduras mecânicas em todos; leitura contra o latim só em parte).
- **Trechos lidos contra o latim:** cerca de 239 de 535.
  - D. 28.1: 61 de 61 (inteiro);
  - D. 28.2: s1-s50 (50 de 71);
  - D. 28.3: s1-s20 (20 de 43);
  - D. 28.4: 9 de 9 (inteiro);
  - D. 28.5: s1-s60 (60 de 196);
  - D. 28.6: s1-s12 (12 de 95);
  - D. 28.7: s1-s12 (12 de 43);
  - D. 28.8: 17 de 17 (inteiro).
- **Varreduras feitas em todos os títulos:** mesóclises e ênclises duplas; contrações arcaicas (*mo*, *lho*…); "Basílicas"; "autorização do tutor"; "Pergaminos"; *Idem* no português; *socius*; "há de"; marcadores `@sN` iguais em `la/` e `pt/` (conferidos depois das correções, sem divergência); inscrições: todas as 267 conferidas uma a uma contra o latim (autor, obra, número do livro). Nenhuma mesóclise, nenhum *Idem* e nenhuma forma de inscrição fora da tabela.
- **Correções:** 10 no total.

| Tipo | Nº | Onde |
|---|---|---|
| Sentido | 3 | 28.2 s22; 28.5 s50; 28.7 s2 |
| Forma fixada | 3 | 28.5 s27 e s28 (*socius* → "condômino"); "Lei Veleia" uniformizada (28.3, 28.5, 28.6: 5 ocorrências, contadas como 1 correção) |
| Registro | 2 | 28.2 s3; 28.4 s8 |
| Latim | 0 | — |
| Nota | 0 | — |

- **Ficou sem conferir por falta de tempo:**
  - a leitura contra o latim de 28.2 s51-s71, 28.3 s21-s43, 28.5 s61-s196, 28.6 s13-s95 e 28.7 s13-s43, ou seja, cerca de 300 trechos;
  - o latim contra o scan de 1889 (nenhuma amostra);
  - o cotejo com as traduções de apoio.

  O 28.5 (o título mais longo) e o 28.6 são os que mais pedem uma segunda passada.

## Aviso ao coordenador

Durante a revisão, por duas vezes, entre 22:39 e 22:42, as correções já gravadas em `pt/d28-02` a `d28-07` foram desfeitas por outro processo, que regravou os arquivos com o texto anterior. Outros revisores parecem ter enfrentado o mesmo problema (há um `r46/reapply.py`). Reapliquei tudo por um script idempotente, `/tmp/claude-1000/s/399931500449/scratchpad/r28/reapply.py`, e às 22:43 as correções estavam no disco. Antes de validar, convém rodar esse script de novo: ele só altera o que ainda estiver no texto antigo.

## D. 28.1

**Corrigido.** Nada.

**A decidir.**
- Todo o título (e 28.3, 28.5, 28.6): *testamenti factio* aparece como "capacidade de testar", e o brief fixa "capacidade de fazer testamento". No Digesto inteiro, "capacidade de testar" tem 54 ocorrências e "capacidade de fazer testamento", 7. Por isso não alterei. Ou o brief se ajusta ao uso, ou se uniformiza o Digesto todo.
- s34 (28.1.20.5): o latim impresso diz *adhiberi posse* ("pode ser chamado"); a tradução diz "não pode", seguindo Hulot, Otto, García del Corral e Scott, e diz isso em nota. Há duas leituras:
  - manter, como está;
  - traduzir o impresso: "pode ser chamado, porque só lhe é vedado ser testemunha em juízo". É a leitura da Florentina e de alguns modernos.

## D. 28.2

**Corrigido.**
- s22 (28.2.10): *sive vivo me sive mortuo natus fuerit*. "nasça eu vivo ou depois de morto" → "quer nasça em minha vida, quer depois da minha morte". Motivo: o português fazia o testador sujeito de "nascer".
- s3 (28.2.3.pr): "é antes de se entender que foi deserdado" → "prevalece o entendimento de que foi deserdado". Motivo: registro (*magis est*).

**A decidir.**
- s41 (28.2.23.1): "o testamento não é rompido, pela sucessão do neto, por aquele que se encontra instituído herdeiro" é fiel, mas obscuro. Uma reescrita possível: "aquele que já se acha instituído herdeiro não rompe o testamento ao suceder como neto".

## D. 28.3

**Corrigido.**
- s4 e outro trecho do título: "Lei Vélea" → "Lei Veleia". Motivo: uniformidade com 28.2, que tem 11 ocorrências.

**A decidir.**
- s1 (28.3.1): "é injusto, ou seja, não feito conforme o direito" acrescenta "injusto" ao *non iure factum*. A glosa prepara o *iniustum faciunt* de s6. Duas soluções:
  - manter;
  - deixar só "não feito conforme o direito" e explicar o termo em nota.
- s17 (28.3.6.5): *ad actum gerendum pretiumve participandum* está como "para administrar negócios ou para participar do preço". Convém conferir no cotejo o sentido de *ad actum gerendum*: pode ser simplesmente "para fazer o negócio" da venda.

## D. 28.4

**Corrigido.**
- s8 (28.4.3): "não é menos justo do que mais seguro" → "não é menos justo do que seguro". Motivo: registro, porque "mais" sobrava.

**A decidir.**
- s8 (28.4.3): *legatis quae adscripta erant his, quorum institutio fuerat inducta* está como "escritos a favor dos herdeiros". O mais provável é "impostos a esses herdeiros", isto é, a cargo deles, como em 28.4.2 (*legata ab eo nominatim relicta*). Conferir com Scott e Otto.

## D. 28.5

**Corrigido.**
- s27 e s28 (28.5.4.pr-1): "Dois sócios" → "Dois condôminos", e "cada um dos sócios" → "cada um dos condôminos". Motivo: *socii* de escravo comum, sem *societas*, como o próprio título faz em s193.
- Dois trechos: "Lei Vélea" → "Lei Veleia". Motivo: uniformidade.
- s50 (28.5.10): *ex diversitate pretium*. "a partir da diversidade dos terrenos" → "a partir da diferença de valor dos terrenos". Motivo: *pretium* é genitivo plural de *pretium* (preços), não "terrenos".

**A decidir.**
- s123: o latim tem *quaestionnm* na inscrição. É provável erro de transcrição por *quaestionum*. Conferir no scan antes de corrigir.

## D. 28.6

**Corrigido.**
- s5 (28.6.2.pr): "lei Veleia" → "Lei Veleia". Motivo: maiúscula, como nas demais.

**A decidir.** Nada.

## D. 28.7

**Corrigido.**
- s2 (28.7.2.pr): "quis inserir aquelas palavras em lugar desta condição: 'se o escravo inteiro…'" → "quis, em lugar desta condição, inserir estas palavras: 'se o escravo inteiro…'". Motivo: a ordem antiga fazia a citação parecer a condição substituída, e não a inserida.

**A decidir.** Nada.

## D. 28.8

**Corrigido.** Nada.

**A decidir.** Nada.
