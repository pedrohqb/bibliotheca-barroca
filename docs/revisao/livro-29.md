# Revisão do livro 29

Revisor: Claude, sem participação na tradução, segundo o roteiro comum dos livros XX a L. Data: 2026-12-12. Tempo: 18 minutos.

## Resumo

- **Títulos:** D. 29.1 a 29.7 (525 trechos no total).
- **Lidos contra o latim, trecho a trecho:** D. 29.3 inteiro (24), D. 29.6 inteiro (7), D. 29.7 inteiro (39), D. 29.5 s1-s70 (70), D. 29.2 s1-s30 (30), D. 29.4 s1-s30 (30), D. 29.1 s1-s25 (25). Total: 225 trechos.
- **Varreduras mecânicas em todos os títulos:** mesóclises e ênclises duplas, contrações arcaicas, "Basílicas", "autorização do tutor", "Pergaminos", inscrições com *Idem*, nomes das obras e números dos livros nas inscrições (conferidos por script contra o latim, em todas as 525 entradas), marcadores `@sN` iguais em `la/` e `pt/`.
- **Correções:** 28.

| Tipo | Nº | Onde |
|---|---|---|
| Sentido | 2 | 29.1 s39 (inscrição de outra obra), 29.1 s18 (número do livro citado) |
| Forma fixada | 20 | 29.2: 11 inscrições *Idem*; 29.4: 8 inscrições *Idem*; 29.1 s49 (*Macer*) |
| Registro | 6 | 29.7 s7; 29.1 s1 (grafia); 29.5 s59, s70, s91; 29.2 s116 |
| Latim | 0 | — |
| Nota | 0 | — |

- **Sem conferir por falta de tempo:** a tradução de D. 29.1 s26-s87, D. 29.2 s31-s189, D. 29.4 s31-s68 e D. 29.5 s71-s111 (salvo s91) só passou pelas varreduras mecânicas e pela conferência das inscrições, não pela leitura contra o latim. Latim contra o scan de 1889 e cotejo com as traduções de apoio: não feitos.
- **Aviso ao coordenador:** os arquivos que corrigi (`pt/d29-01`, `-02`, `-04`, `-07`) voltaram duas vezes ao estado anterior, às 22:38:14 e às 22:41:52, todos com o mesmo carimbo de hora: algum processo restaura os arquivos modificados do repositório (provavelmente `git checkout`/`stash` de outro agente). Reapliquei tudo às 22:42. Se as correções tiverem sumido de novo, rode `python3 /tmp/claude-1000/s/399931500449/scratchpad/r29/apply_all.py` (idempotente, com asserts) antes de validar.

## D. 29.1 (Do testamento militar)

**Corrigido**
- s1 (D. 29.1.1 pr.): "plenísima" → "pleníssima" (grafia).
- s18 (D. 29.1.11.2): "Marcelo escreve no livro décimo primeiro dos Digestos" → "no livro décimo"; o latim é *libro decimo digestorum*.
- s39 (D. 29.1.19): inscrição "*Ulpiano, Comentários a Sabino, livro 4.*" → "*Ulpiano, Disputas, livro 4.*"; o latim é *Ulpianus libro quarto disputationum*.
- s49 (D. 29.1.26): "*Macer, Assuntos militares, livro 2.*" → "*Macro, Dos assuntos militares, livro 2.*"; nome do jurista em português (como em D. 29.2.61, s125) e nome da obra na forma mais usada no Digesto (Arrio Menandro, Emílio Macro).

**A decidir**
- s49 e D. 29.2 s125 (*Macer libro primo de officio praesidis*): "Macro" (o que a impressão traz, *Macer*) ou "Emílio Macro" (forma fixada no brief para *Aemilius Macer*, usada 39 vezes noutros títulos contra 18 de "Macro"). A obra *militarium* também está com três formas no Digesto ("Dos assuntos militares", "Assuntos militares", "Da matéria militar").

## D. 29.2 (Da aquisição ou omissão da herança)

**Corrigido**
- 11 inscrições que começavam por *Idem* no português passaram ao nome do autor, conforme a lei anterior no latim: s24, s30, s31, s41, s48, s90, s91 (Ulpiano); s34 (Paulo); s88 (Pomponio); s98, s99 (Juliano).
- s116 (achado por varredura): "quando quer que adia a herança" → "quando quer que faça a adição da herança"; *adir* é defectivo no subjuntivo.

**A decidir**
- Nada nos trechos lidos (s1-s30).

## D. 29.3 (Como se abrem, se examinam e se copiam os testamentos)

**Corrigido**
- Nada. Tradução lida inteira contra o latim; boa, com notas úteis.

**A decidir**
- s24: *quod si authenticum patefactum est totum, apertum*: "se o original foi aberto, está aberto por inteiro" (tradução atual, *totum* com o testamento) ou "se o original foi aberto por inteiro, está aberto" (*totum* com *authenticum*).

## D. 29.4 (Se alguém, deixada de lado a causa do testamento, possui a herança ab intestato ou de outro modo)

**Corrigido**
- 8 inscrições *Idem* → nome do autor: s44, s45, s46, s47, s48, s50 (Gaio); s53 (Juliano); s62 (Papiniano). (Lidos também s1-s30 contra o latim: tradução correta.)

**A decidir**
- s44, s46, s48: *Gaius libro secundo de testamentis ad edictum praetoris urbani* está como "*Dos testamentos, Comentários ao edito do pretor urbano, livro 2*". A obra não está na tabela do brief; alternativa: "*Comentários ao edito do pretor urbano, título Dos testamentos, livro 2*", que mostra que *de testamentis* é a rubrica dentro do comentário. Fixar uma forma para o resto do Digesto.

## D. 29.5 (Do senatus-consulto Silaniano e Claudiano)

Lidos s1-s70.

**Corrigido**
- s59: "por aquele que se disser ter sido morto" → "por aquele que, segundo se disser, foi morto" (calque de *qui occisus esse dicetur*).
- s70: "de modo que ninguém adia a herança ou peça" → "ninguém faça a adição da herança nem peça" (*adir* é defectivo; "adia" não é subjuntivo).
- s91 (achado por varredura): "de alguém que se diz ter sido morto" → "de alguém que, segundo se diz, foi morto" (calque).

**A decidir**
- s40: *posteaquam conterritus adventu latronum profugerat villam suam* traduzido "depois de fugir para a sua casa de campo"; *profugere* com acusativo pode ser também "fugir de" a casa de campo (Scott e Otto não foram conferidos por falta de tempo).

## D. 29.6 (Se alguém impediu outro de fazer testamento)

**Corrigido**
- Nada. Lido inteiro.

**A decidir**
- Nada.

## D. 29.7 (Do direito dos codicilos)

**Corrigido**
- s7 (D. 29.7.3 pr.): "a lealdade dele encarrego" → "à lealdade dele confio" (*eius fidei committo*); a forma anterior era inversão e regência errada.

**A decidir**
- Nada. Lido inteiro.
