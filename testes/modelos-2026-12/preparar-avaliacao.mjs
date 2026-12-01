// Monta avaliacao/entrada/<Cn>/ com latim, referência (versão debatida), glossário e as três candidatas embaralhadas em X, Y, Z.
// O mapa (letra → modelo) fica fora do repositório até o fim da avaliação: node preparar-avaliacao.mjs <arquivo-do-mapa>
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const T = path.dirname(new URL(import.meta.url).pathname), R = path.resolve(T, '../..');
const REF = { C1: 'jansenius-augustinus/pt/t2-lp-03', C2: 'jansenius-augustinus/pt/t2-lp-09', C3: 'onate-de-contractibus/pt/t1-d001-s01', C4: 'onate-de-contractibus/pt/t1-d001-s03' };
const GLOS = { C1: 'glossario-augustinus-C1-C2.json', C2: 'glossario-augustinus-C1-C2.json', C3: 'glossario-onate.json', C4: 'glossario-onate.json' };
const MODELOS = ['opus', 'sonnet', 'haiku'];
const mapa = {};
for (const c of Object.keys(REF)) {
  const d = path.join(T, 'avaliacao', 'entrada', c);
  fs.mkdirSync(d, { recursive: true });
  fs.copyFileSync(path.join(T, 'entrada', `${c}.la.md`), path.join(d, 'latim.md'));
  // Referência sem o cabeçalho de produção (tradutor, processo, estado, debate), só capítulo, título e trechos
  const ref = fs.readFileSync(path.join(R, 'obras', REF[c] + '.md'), 'utf8')
    .replace(/^(id|livro|livro_curto|tradutor|processo|estado|debate):.*\n/gm, '');
  fs.writeFileSync(path.join(d, 'referencia.md'), ref);
  fs.copyFileSync(path.join(T, 'entrada', GLOS[c]), path.join(d, 'glossario.json'));
  const ordem = [...MODELOS].sort(() => crypto.randomInt(3) - 1);
  mapa[c] = {};
  ['X', 'Y', 'Z'].forEach((l, i) => {
    fs.copyFileSync(path.join(T, 'saida', ordem[i], `${c}.md`), path.join(d, `${l}.md`));
    mapa[c][l] = ordem[i];
  });
}
fs.writeFileSync(process.argv[2], JSON.stringify(mapa, null, 2) + '\n');
console.log('pronto; mapa em', process.argv[2]);
