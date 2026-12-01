// Monta avaliacao/entrada/<id>/ com latim, glossário e as duas versões embaralhadas em A e B.
// O mapa (letra → modelo) fica fora do repositório até o fim: node preparar-avaliacao.mjs <arquivo-do-mapa>
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const T = path.dirname(new URL(import.meta.url).pathname), R = path.resolve(T, '../..');
const IDS = ['d10-01', 'd13-01', 'd18-05'];
const mapa = {};
for (const id of IDS) {
  const d = path.join(T, 'avaliacao', 'entrada', id);
  fs.mkdirSync(d, { recursive: true });
  fs.copyFileSync(path.join(T, 'entrada', `${id}.la.md`), path.join(d, 'latim.md'));
  fs.copyFileSync(path.join(R, 'obras/iustinianus-digesta/glossario.json'), path.join(d, 'glossario.json'));
  const ordem = crypto.randomInt(2) ? ['opus', 'sonnet'] : ['sonnet', 'opus'];
  mapa[id] = {};
  ['A', 'B'].forEach((l, i) => {
    // Tira do cabeçalho o que identifica a produção (tradutor, processo, estado), para a avaliação ser cega
    const txt = fs.readFileSync(path.join(T, 'saida', ordem[i], `${id}.md`), 'utf8')
      .replace(/^(id|livro|livro_curto|tradutor|processo|estado|debate):.*\n/gm, '');
    fs.writeFileSync(path.join(d, `${l}.md`), txt);
    mapa[id][l] = ordem[i];
  });
}
fs.writeFileSync(process.argv[2], JSON.stringify(mapa, null, 2) + '\n');
console.log('pronto; mapa em', process.argv[2]);
