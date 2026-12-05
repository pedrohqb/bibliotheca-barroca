# va-01 — resumo do debate (calibração de Noris)

Revisores: Codex (gpt-6.1-sol) e Gemini (gemini-4-neon-high), perfil `traducao`, dados públicos. Duas rodadas, a pedido do Pedro: a R1, de mérito, já era a rodada-teto, e a R2 foi a rodada final. Na R1, o Codex trouxe 17 objeções e o Gemini 14, várias coincidentes. O `decidir.py` deu FINAL_COM_DIVERGENCIA, porque os dois revisores ainda tinham objeções abertas e com duas rodadas não havia rodada de mérito seguinte. Na R2, os dois deram por resolvidas as objeções da R1, salvo as localizações de três remissões. O Codex trouxe ainda três pontos novos de redação. Não há divergência de mérito entre autor e revisores.

O Gemini só foi aceito na R1 na terceira tentativa, com autorização do Pedro. As duas primeiras falharam (`EXIT_CODE`) porque o modelo padrão do debate, `gemini-4-argon-high`, não existe mais no agy; a terceira e a R2 usaram `gemini-4-neon-high`.

## Objeções acolhidas (R1)

- § 2 ([codex:R1:O1], [gemini:R1:O1]): *abs te vindicatum iri* fica "Prometes que tu defenderás o santo Doutor", e não "defender de ti mesmo".
- § 2 ([codex:R1:O2], [gemini:R1:O8]): *nemo non ignorat* está assim na impressão (conferido no scan). O latim fica e a dupla negação vai em nota.
- § 2 ([gemini:R1:O9]): *jactas plumbeos pugiones* fica "brandes punhais de chumbo".
- § 1 ([gemini:R1:O7], [gemini:R1:O15]): *duplici odio* fica "dupla aversão", para não usar "reprovação", reservado a *reprobatio*. *Suimet… armis* fica "pelas próprias armas".
- § 4 ([codex:R1:O3]): *non absque profunda meditatione non semper distinguit* é traduzido ao pé da letra, com Agostinho como sujeito; a nota registra a redação anômala.
- § 4 ([gemini:R1:O2]): *Haec… addita perplexitati* e *ob… percipiendam* têm a sintaxe restituída.
- § 6 ([gemini:R1:O10]): a nota sobre *praedefinitiones* foi refeita: é a disputa interna dos modernos, não a escola tomista.
- §§ 8, 9, 17 e 21 ([codex:R1:O4–O6, O9], [gemini:R1:O11]): remissões corrigidas. *De pecc. mer.* 3,2,4; *Opus imperf.* 3,60 e 4,138 (Noris dá 3,61 e 4,140); *De dono pers.* 20,52; *Contra Iul.* 6,26,83, 1,9,46 e 3,1,1. Título: "Dos méritos e da remissão dos pecados".
- § 11 ([codex:R1:O7], [gemini:R1:O3]): *pluribus explicantem* fica "que a explicava mais extensamente".
- §§ 13 e 19 ([codex:R1:O8], [gemini:R1:O12]): na carta de Próspero, o tratamento fica uniforme em 3.ª pessoa.
- § 18 ([codex:R1:O10], [gemini:R1:O13]): "perturbou extraordinariamente". A nota sobre *sorpta* foi corrigida (particípio regular de *sorbeo*).
- § 20 ([codex:R1:O11]): a reverência é a devida aos adversários de Agostinho. *Assertio* fica "defesa".
- § 23 ([codex:R1:O12], [gemini:R1:O4]): **correção do latim** de *differitur* para *disseritur*, conferida no scan (ligadura de dois esses longos, p. 5, col. 1).
- § 23 ([codex:R1:O13, O14], [gemini:R1:O5, O6]): *assignat* restituído ("e indica o modo"); Adam é o sujeito de *probans*; *Nonne… et… non destitit* fica "e nem por isso deixou de pregar".
- § 24 ([gemini:R1:O7, O13]): *decora* fica "glórias", para não usar "méritos", reservado a *meritum*. A hora 14 à italiana corresponde a cerca das 7h da manhã.
- §§ 7, 15, 16, 17, 21, 23, 26 e 27 (baixas: [codex:R1:O15–O17], [gemini:R1:O15]):
  - sem mesóclise;
  - "de maior autoridade" (§ 7) e "pensou a respeito" (§ 27);
  - "relê-lo para conhecê-lo muito bem" (§ 26);
  - "fez depender" (§ 17) e "pretensamente agudos" (§ 21);
  - "escritor francês" (§ 26) e "quimeras vãs" (§ 27);
  - Suarès, 1670 (§ 27);
  - Pedro de Trípoli, citado por Cassiodoro, na nota do § 23;
  - na nota do § 15, *cap. 10.* registrado como está na impressão.
- §§ 22 e 25 ([gemini:R1:O14]): retirados das notas os ids internos (`dsa-01`, `va-35`).
- Própria, § 11: a impressão parte *Augus-/ni*; transcreve-se *Augustini*, com nota.

## Objeções rejeitadas

- [gemini:R1:O8], item 3 (§ 26): *ut pareat* não é erro por *pateat*; *paret*, "é evidente", é latim corrente. Na R2, os dois revisores concordaram.

## Acolhidas, não aplicadas

Vieram na rodada final e não passaram por nova revisão. Por isso não estão no texto publicado; ficam para o Pedro decidir.

- § 7, nota: *Serm. 5 de Verb. Apost.* é o sermão 154,1,1 (maurina). Os dois revisores confirmaram na R2; a nota ainda diz "153 ou 154 (os revisores divergem)".
- § 20, notas: Hilário, carta 226,9; Próspero, carta 225,7 (e 225,9 para Hilário de Arles). Confirmados pelos dois na R2; as notas ainda dizem "parágrafo a conferir". No § 13, a citação de Próspero é 225,2.
- § 17 ([codex:R2:O1], alta): *neque per ipsum stetit, quin… compesceret* exclui a culpa de Agostinho, mas não afirma que as agitações cessaram. Proposta: "e fez tudo o que dele dependia para apaziguar as agitações nascidas ali, enviando…".
- § 16 ([codex:R2:O2]): "pois não se pode culpar o Sol por a toupeira não o ver".
- § 18 ([codex:R2:O3]): *ab intentione… doctrinae suae* fica "do empenho em sustentar a sua doutrina veracíssima e fidelíssima".

## Pontos em aberto para a revisão

- § 2: *nemo non ignorat* (impresso) contra o sentido "ninguém ignora".
- § 4: a dupla negação de *non absque… non semper*.
- § 15: *pag. 610. initio cap. 10.*, quando o § 4 põe a p. 610 no cap. 6 de Adam.

Nos três, o latim segue a impressão e a explicação está em nota.

**Remissões não conferidas** (pelos dois revisores, salvo indicação):
- Jean Adam, *Calvin défait par soi-même* (1650), capítulos e páginas citados (§§ 1–5, 10, 12, 14–15, 19, 21, 23).
- *Cap. 4. Dial. 6. de opin. prob.* (§ 4): obra não identificada.
- Molina, *Concordia*, q. 14, a. 13, disp. 53, m. 2, § *Parvipendunt* (§ 6), e a passagem citada no § 18.
- Suárez, *De gratia*, t. 2, l. 5, prelúdio (§ 7).
- Correspondência antiga dos sermões *de Verb. Apost.* 5, 13 e 11, cap. 14 (§§ 7, 8, 22). O 5 e o 13 estão localizados na maurina (154 e 156); o 11 não.
- Próspero, *De ingratis*, cap. 2 (§§ 10, 21).
- Prudêncio de Troyes, carta a Hincmaro e Pardulo (§ 21).
- *Liber de tribus epistolis*, cap. 35 (§ 18): o texto foi achado, a numeração não.
- Clemente X, breve de 18/12/1671 (§§ 24–25), e Alexandre VII, breve a Lovaina (§ 25).
- Suarès, *De chronologia operum S. Augustini* (§ 27).
- Remissões internas de Noris à *Historia Pelagiana*, ao Apêndice da *Dissertatio* e às antíteses (§§ 9, 11, 12, 14, 19, 22, 25, 26). Conferem-se quando esses capítulos forem transcritos.

## Glossário

Glossário inicial de Noris: 32 entradas copiadas do *Augustinus* com as mesmas formas, mais duas novas, a confirmar pelo Pedro:
- *Recentiores* (com maiúscula) → "modernos";
- *Semipelagiani* (sem hífen) → "semipelagianos".

*Intellectus* não entrou: em Noris, *intellectu* é quase sempre supino ("difícil de entender"). Nenhuma proposta de mudança de entrada existente.

## Leituras da transcrição

Sem `[?]`. Corrigida no debate: *disseritur* (§ 23).
