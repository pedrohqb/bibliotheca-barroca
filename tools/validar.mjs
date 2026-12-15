// Confere as obras antes do build: cabeçalhos, alinhamento dos trechos entre idiomas e uso do glossário.
// Erros fazem o comando falhar (e o pull request não passa); avisos só aparecem na saída.
import fs from 'node:fs';
import path from 'node:path';
import { lerObras, RAIZ, textoPlano, ancoras } from './lib.mjs';

const erros = [], avisos = [];
const rel = f => path.relative(RAIZ, f);
let obras;
try { obras = lerObras(); } catch (e) { console.error('ERRO ' + e.message); process.exit(1); }

for (const o of obras) {
  for (const k of ['id', 'autor', 'titulo', 'edicao_base', 'idiomas', 'licenca']) if (!o.meta[k]) erros.push(`${o.id}/obra.json: falta "${k}"`);
  if (o.meta.id !== o.id) erros.push(`${o.id}/obra.json: id "${o.meta.id}" difere do nome da pasta`);
  if (!o.capitulos.length) avisos.push(`${o.id}: nenhum capítulo`);
  const lgs = o.idiomas.filter(l => l !== 'la');
  // Acréscimos (@a): âncoras {a1}…{an} na ordem, uma para cada @a do trecho.
  // Notas do autor (@r): mesmas regras das âncoras, com {r1}…{rn}.
  const conferirNotasAutor = (cap, t) => {
    const nums = ancoras(t.texto, 'r'), n = t.rodapeAutor.length;
    if (nums.join() !== Array.from({ length: n }, (_, k) => k + 1).join())
      erros.push(`${rel(cap.arquivo)}:${t.linha}: trecho ${t.id} tem ${n} nota(s) @r, mas as âncoras no texto são [${nums.map(x => '{r' + x + '}').join(' ') || 'nenhuma'}] (esperado {r1}…{r${n}}, na ordem)`);
  };
  const conferirAcrescimos = (cap, t) => {
    conferirNotasAutor(cap, t);
    const nums = ancoras(t.texto), n = t.acrescimos.length;
    if (nums.join() !== Array.from({ length: n }, (_, k) => k + 1).join())
      erros.push(`${rel(cap.arquivo)}:${t.linha}: trecho ${t.id} tem ${n} acréscimo(s) @a, mas as âncoras no texto são [${nums.map(x => '{a' + x + '}').join(' ') || 'nenhuma'}] (esperado {a1}…{a${n}}, na ordem)`);
    if (n && !o.meta.acrescimos?.rotulo) erros.push(`${rel(cap.arquivo)}:${t.linha}: ${t.id} usa @a, mas obra.json não tem "acrescimos": { "rotulo": … }`);
  };

  for (const c of o.capitulos) {
    const la = c.la;
    if (!la) { erros.push(`${o.id}/${c.id}: tradução sem o latim correspondente`); continue; }
    for (const k of ['capitulo', 'titulo', ...(o.meta.referencia === 'nenhuma' ? [] : ['scan'])]) if (!la.meta[k]) erros.push(`${rel(la.arquivo)}: falta "${k}" no cabeçalho`);
    const vistos = new Set();
    for (const t of la.trechos) {
      if (vistos.has(t.id)) erros.push(`${rel(la.arquivo)}:${t.linha}: trecho ${t.id} repetido`);
      vistos.add(t.id);
      if (!t.col && o.meta.referencia !== 'nenhuma') erros.push(`${rel(la.arquivo)}:${t.linha}: trecho ${t.id} sem referência ao scan (ex.: "@${t.id} 2A")`);
      if (!t.texto) erros.push(`${rel(la.arquivo)}:${t.linha}: trecho ${t.id} vazio`);
      conferirAcrescimos(la, t);
    }
    const idsLa = la.trechos.map(t => t.id).join(' ');
    for (const lg of lgs) {
      const tr = c[lg];
      if (!tr) { avisos.push(`${o.id}/${c.id}: ainda sem ${o.meta.idiomas[lg] || lg}`); continue; }
      if (lg === 'pt') {
        // Histórico: o selo (estado) e a linha do capítulo (registro do debate) não podem se contradizer.
        const temDebate = fs.existsSync(path.join(RAIZ, 'debate', o.id, c.id, 'resumo.md'));
        if (tr.meta.estado === 'debatida' && !temDebate) erros.push(`${rel(tr.arquivo)}: estado "debatida", mas não há debate/${o.id}/${c.id}/resumo.md`);
        if (tr.meta.debate && !temDebate) erros.push(`${rel(tr.arquivo)}: "debate: ${tr.meta.debate}", mas não há debate/${o.id}/${c.id}/resumo.md`);
        if (temDebate && !tr.meta.debate) avisos.push(`${rel(tr.arquivo)}: debate registrado, mas sem a data no campo "debate"`);
        if (o.meta.traducoes_cotejadas?.length && tr.meta.estado === 'rascunho') avisos.push(`${rel(tr.arquivo)}: obra com traduções cotejadas; o estado é "cotejada", não "rascunho"`);
        if (tr.meta.estado === 'cotejada' && temDebate) avisos.push(`${rel(tr.arquivo)}: tradução cotejada não vai a debate (só obras sem outra tradução)`);
        if (/debat/i.test(tr.meta.processo || '')) avisos.push(`${rel(tr.arquivo)}: "processo" fala de debate; o histórico do debate vem do registro e do campo "debate" (README)`);
      }
      const idsTr = tr.trechos.map(t => t.id).join(' ');
      if (idsTr !== idsLa) {
        const a = new Set(la.trechos.map(t => t.id)), b = new Set(tr.trechos.map(t => t.id));
        const falta = [...a].filter(x => !b.has(x)), sobra = [...b].filter(x => !a.has(x));
        erros.push(`${rel(tr.arquivo)}: trechos desalinhados com o latim` +
          (falta.length ? `; faltam ${falta.join(', ')}` : '') + (sobra.length ? `; sobram ${sobra.join(', ')}` : '') +
          (!falta.length && !sobra.length ? '; ordem diferente' : ''));
        continue;
      }
      tr.trechos.forEach((t, i) => {
        if (!t.texto) erros.push(`${rel(tr.arquivo)}:${t.linha}: trecho ${t.id} vazio`);
        conferirAcrescimos(tr, t);
        if (t.acrescimos.length !== la.trechos[i].acrescimos.length)
          erros.push(`${rel(tr.arquivo)}:${t.linha}: trecho ${t.id} tem ${t.acrescimos.length} acréscimo(s) @a e o latim tem ${la.trechos[i].acrescimos.length}`);
        if (t.rodapeAutor.length !== la.trechos[i].rodapeAutor.length)
          erros.push(`${rel(tr.arquivo)}:${t.linha}: trecho ${t.id} tem ${t.rodapeAutor.length} nota(s) @r e o original tem ${la.trechos[i].rodapeAutor.length}`);
      });
      if (lg !== 'pt') continue;
      // Glossário: se o latim do trecho (ou de um acréscimo) usa um termo, a tradução correspondente deve trazer uma das versões fixadas.
      la.trechos.forEach((t, i) => {
        const pares = [[t.texto, tr.trechos[i].texto, t.id], ...t.acrescimos.map((a, k) => [a, tr.trechos[i].acrescimos[k] || '', `${t.id}, acréscimo a${k + 1}`]),
          ...t.rodapeAutor.map((a, k) => [a, tr.trechos[i].rodapeAutor[k] || '', `${t.id}, nota do autor r${k + 1}`])];
        for (const [lat, trad, onde] of pares) {
          const ptTxt = textoPlano(trad).toLowerCase();
          for (const g of o.glossario) {
            const usa = g.formas.some(f => new RegExp(`(?<![\\p{L}])${f}(?![\\p{L}])`, 'u').test(lat));
            if (usa && !g.pt.some(p => ptTxt.includes(p.toLowerCase())))
              avisos.push(`${rel(tr.arquivo)}:${tr.trechos[i].linha}: ${onde} tem "${g.lema}" no latim, mas nenhuma das versões do glossário (${g.pt.join(', ')})`);
          }
        }
      });
    }
  }
}

for (const a of avisos) console.log('aviso ' + a);
for (const e of erros) console.error('ERRO ' + e);
for (const o of obras) {
  for (const k of o.orfaos || []) erros.push(`${rel(k.arquivo)}: contraponto sem capítulo "${k.meta.id}" na obra`);
  for (const c of o.capitulos) if (c.contraponto) c.contraponto.blocos.forEach((b, i) => {
    if (b.tipo === 'trecho' && (!b.la?.length || !b.pt?.length)) erros.push(`${rel(c.contraponto.arquivo)}: trecho ${i + 1} ("${b.titulo}") sem @la ou @pt`);
  });
}
const n = obras.reduce((s, o) => s + o.capitulos.length, 0);
console.log(`${obras.length} obra(s), ${n} capítulo(s): ${erros.length} erro(s), ${avisos.length} aviso(s)`);
process.exit(erros.length ? 1 : 0);
