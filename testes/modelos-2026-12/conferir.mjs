// Conferência mecânica das traduções do teste de modelos.
// Uso: node testes/modelos-2026-12/conferir.mjs  →  grava testes/modelos-2026-12/mecanica.json e imprime a tabela.
import fs from 'node:fs';
import path from 'node:path';
import { lerCapitulo, textoPlano } from '../../tools/lib.mjs';

const T = path.dirname(new URL(import.meta.url).pathname);
const CAPS = { C1: 'augustinus', C2: 'augustinus', C3: 'onate', C4: 'onate' };
const MODELOS = ['opus', 'sonnet', 'haiku'];
const palavras = s => (textoPlano(s).match(/\p{L}+/gu) || []).length;
// Mesóclise e ênclise de futuro/condicional (far-se-á, dar-lhe-ia), marcas do registro arcaizante que o projeto proíbe.
const MESOCLISE = /\b\p{L}+-(?:se|me|te|lhe|lhes|nos|vos|o|a|os|as|lo|la|los|las)-(?:á|ão|ás|emos|eis|ia|iam|ias|íamos|íeis)\b/giu;

const res = [];
for (const [cap, obra] of Object.entries(CAPS)) {
  const la = lerCapitulo(path.join(T, 'entrada', `${cap}.la.md`));
  const gl = JSON.parse(fs.readFileSync(path.join(T, 'entrada', `glossario-${obra}.json`), 'utf8'));
  const plaPal = la.trechos.reduce((s, t) => s + palavras(t.texto), 0);
  for (const m of MODELOS) {
    const arq = path.join(T, 'saida', m, `${cap}.md`);
    if (!fs.existsSync(arq)) { res.push({ cap, modelo: m, falta: true }); continue; }
    let pt;
    try { pt = lerCapitulo(arq); } catch (e) { res.push({ cap, modelo: m, erro: e.message }); continue; }
    const idsLa = la.trechos.map(t => t.id).join(), idsPt = pt.trechos.map(t => t.id).join();
    let glossario = 0, usos = 0;
    la.trechos.forEach((t, i) => {
      const tr = textoPlano(pt.trechos[i]?.texto || '').toLowerCase();
      for (const g of gl) {
        if (!g.formas.some(f => new RegExp(`(?<![\\p{L}])${f}(?![\\p{L}])`, 'u').test(t.texto))) continue;
        usos++;
        if (!g.pt.some(p => tr.includes(p.toLowerCase()))) glossario++;
      }
    });
    const texto = pt.trechos.map(t => t.texto).join(' ');
    res.push({
      cap, modelo: m,
      trechos_alinhados: idsLa === idsPt, trechos: `${pt.trechos.length}/${la.trechos.length}`,
      vazios: pt.trechos.filter(t => !t.texto).length,
      glossario_fora: glossario, glossario_usos: usos,
      mesoclises: (texto.match(MESOCLISE) || []).length,
      notas: pt.trechos.reduce((s, t) => s + t.notas.length, 0),
      razao_palavras: +(palavras(texto) / plaPal).toFixed(2),
    });
  }
}
fs.writeFileSync(path.join(T, 'mecanica.json'), JSON.stringify(res, null, 2) + '\n');
console.log('cap  modelo  alinhado trechos vazios glossário(fora/usos) mesóclises notas razão_pt/la');
for (const r of res) console.log(r.falta || r.erro ? `${r.cap} ${r.modelo} ${r.falta ? 'FALTA' : 'ERRO ' + r.erro}` :
  `${r.cap}  ${r.modelo.padEnd(6)}  ${String(r.trechos_alinhados).padEnd(8)} ${r.trechos.padEnd(7)} ${String(r.vazios).padEnd(6)} ${(r.glossario_fora + '/' + r.glossario_usos).padEnd(20)} ${String(r.mesoclises).padEnd(10)} ${String(r.notas).padEnd(5)} ${r.razao_palavras}`);
