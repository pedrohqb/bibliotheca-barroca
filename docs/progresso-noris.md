# Progresso: Noris, *Historia Pelagiana* (obra inteira)

Estado da produção, atualizado ao fim de cada sessão. O plano está em `docs/plano-noris.md`.

## Etapa atual

**Calibração (etapa 2) feita, esperando o Pedro (2026-12-05).** Feitos o PDF do volume, o catálogo (116 capítulos) e o `va-01` de ponta a ponta, debatido com Codex e Gemini em duas rodadas (a pedido do Pedro: "pode usar o debate, em apenas duas rodadas"). Próximo passo, depois do "pode seguir": o rascunho da parte seguinte (o resto das *Vindiciae*), por agentes, pelo `docs/brief-noris-rascunho.md`.

## Ponto de controle: o que o Pedro precisa ler

1. `debate/noris-historia-pelagiana/va-01/resumo.md`. Em especial, a seção "Acolhidas, não aplicadas": cinco correções que chegaram na rodada final. Duas são de notas (as localizações já confirmadas pelos dois revisores) e três de redação (§§ 16, 17 e 18; a do § 17 é de sentido). Aplicar ou não?
2. Convenções da calibração, no fim de `docs/brief-noris-rascunho.md`: cabeçalhos, trechos, remissões, maiúsculas de realce, francês e grego, erros tipográficos.
3. Glossário: entradas novas *Recentiores* → "modernos" e *Semipelagiani* → "semipelagianos"; *intellectus* fica fora.
4. Nome da parte no site: "Defesas de Agostinho (*Vindiciae Augustinianae*)", e o padrão para a *Historia* e a *Dissertatio*.
5. Duas rodadas por capítulo deixam a R1 como rodada-teto. Toda objeção da R1 que não for unânime sai como FINAL_COM_DIVERGENCIA, e o que vier na R2 só pode ir para o resumo. Para o lote, convém três rodadas (R1 e R2 de mérito, R3 final), ou aceitar que as correções da final fiquem para o Pedro.

## Capítulos

| Capítulo | Estado | Rodadas | `decidir.py` | Em aberto |
|---|---|---|---|---|
| va-01 | debatida | 2 | R1 FINAL_COM_DIVERGENCIA (teto), R2 final | 5 correções acolhidas e não aplicadas; *nemo non ignorat*, § 2; *cap. 10*, § 15 |

## Problemas de ferramenta e observações

- O modelo padrão do Gemini no debate (`gemini-4-argon-high`) não existe mais no agy. O debate usou `gemini-4-neon-high`, com autorização do Pedro; a skill `rbsa-debate` ainda traz o padrão antigo.
- O hook de leitura do plugin RBSA bloqueia as respostas dos revisores (mais de 16 KB). Com autorização do Pedro nesta sessão, foram lidas pelo terminal.
- `tools/build.mjs` leva mais de 2 minutos; rode em segundo plano.

## Consumo

- Sessão de 05/12 (fontes, catálogo, calibração e debate): 114 chamadas do Claude (Opus 5.5), US$ 15,93 a preço de API; a parte do debate, US$ 8,75.
- Revisores: Codex com 3,6 + 2,4 milhões de tokens de entrada (quase tudo em cache) e 140 buscas; Gemini com 1,6 + 0,4 milhão e 78 buscas.
