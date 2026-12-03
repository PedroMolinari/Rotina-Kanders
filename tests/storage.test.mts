// @ts-nocheck  (arquivo de teste rodado com `npx tsx`; fora do typecheck do app)
// Uso: npx tsx tests/storage.test.mts <cenário>   |   bash tests/run-tests.sh
import assert from 'node:assert/strict';

const scenario = process.argv[2];

class FakeLS {
  m = new Map();
  failSet = false;
  failGet = false;
  getItem(k) { if (this.failGet) throw new Error('blocked'); return this.m.has(k) ? this.m.get(k) : null; }
  setItem(k, v) { if (this.failSet) throw new Error('quota'); this.m.set(k, v); }
  removeItem(k) { this.m.delete(k); }
}
const ls = new FakeLS();
if (scenario !== 'nolocalstorage') globalThis.localStorage = ls;

const ok = (n) => console.log('OK  ', scenario, '-', n);

// Datas LOCAIS do aparelho
const D0 = new Date(2026, 11, 2, 10, 0);     // 2026-12-02
const D0_LATE = new Date(2026, 11, 2, 23, 59);
const D1 = new Date(2026, 11, 3, 0, 5);      // 2026-12-03
const D1_LATE = new Date(2026, 11, 3, 22, 0);
const D5 = new Date(2026, 11, 7, 9, 0);      // 2026-12-07 (5 dias depois)
const DAY0 = '2026-12-02', DAY1 = '2026-12-03', DAY5 = '2026-12-07';

function sample(day) {
  return {
    tasks: [
      { id: 't1', title: 'Pendente prioridade', done: false, priority: true },
      { id: 't2', title: 'Feita prioridade', done: true, priority: true },
      { id: 't3', title: 'Pendente comum', done: false, priority: false },
      { id: 't4', title: 'Feita comum', done: true, priority: false },
    ],
    routines: {
      morning: [{ id: 'm1', title: 'Alongar', done: true }, { id: 'm2', title: 'Café', done: false }],
      night: [{ id: 'n1', title: 'Skincare', done: true }],
    },
    cuidar: { mood: 'cansada', doneIds: ['agua', 'luz'] },
    cartinhas: { favorites: ['saudade-1', 'especial-2'] },
    lastDailyDate: day,
  };
}
// Resultado esperado da virada para sample(...)
function afterReset(day) {
  return {
    tasks: [
      { id: 't1', title: 'Pendente prioridade', done: false, priority: false },
      { id: 't3', title: 'Pendente comum', done: false, priority: false },
    ],
    routines: {
      morning: [{ id: 'm1', title: 'Alongar', done: false }, { id: 'm2', title: 'Café', done: false }],
      night: [{ id: 'n1', title: 'Skincare', done: false }],
    },
    cuidar: { mood: null, doneIds: [] },
    cartinhas: { favorites: ['saudade-1', 'especial-2'] },
    lastDailyDate: day,
  };
}

async function main() {
  const A = await import('../src/storage/appData');
  const D = await import('../src/storage/daily');
  const { loadAppData, saveAppData, emptyData, STORAGE_KEY, BACKUP_KEY } = A;

  switch (scenario) {
    case 'firstuse': {
      assert.deepEqual(loadAppData(D0), emptyData(DAY0));
      assert.equal(loadAppData(D0).lastDailyDate, DAY0);
      ok('primeiro uso: dados vazios com a data de hoje');
      break;
    }
    case 'sameday': {
      saveAppData(sample(DAY0));
      assert.deepEqual(loadAppData(D0), sample(DAY0));
      assert.deepEqual(loadAppData(D0_LATE), sample(DAY0));
      ok('reabrir/atualizar no mesmo dia (inclusive 23:59) não reinicia nada');
      break;
    }
    case 'nextday': {
      saveAppData(sample(DAY0));
      const r = loadAppData(D1);
      assert.deepEqual(r, afterReset(DAY1));
      ok('virada de 1 dia: pendentes preservadas (ids e títulos), concluídas removidas');
      assert.equal(r.tasks.filter((t) => t.priority).length, 0);
      ok('prioridades reiniciadas');
      assert.deepEqual(r.routines.morning.map((i) => [i.id, i.title]), [['m1', 'Alongar'], ['m2', 'Café']]);
      assert.ok(r.routines.morning.every((i) => !i.done) && r.routines.night.every((i) => !i.done));
      ok('rotinas: atividades, nomes, ids e ordem mantidos; conclusão zerada');
      assert.deepEqual(r.cuidar, { mood: null, doneIds: [] });
      ok('Cuidar: humor e sugestões reiniciados');
      assert.deepEqual(r.cartinhas.favorites, ['saudade-1', 'especial-2']);
      ok('favoritas das Cartinhas preservadas');
      break;
    }
    case 'idempotent': {
      saveAppData(sample(DAY0));
      const r = loadAppData(D1);
      saveAppData(r);
      assert.deepEqual(loadAppData(D1_LATE), r);
      ok('reabrir no mesmo dia depois da virada não reinicia de novo');
      const changed = { ...r, tasks: r.tasks.map((t) => (t.id === 't1' ? { ...t, done: true, priority: true } : t)) };
      saveAppData(changed);
      assert.deepEqual(loadAppData(D1_LATE), changed);
      ok('mudanças feitas no novo dia são mantidas ao recarregar');
      assert.deepEqual(D.applyDailyReset(r, DAY1), r);
      ok('applyDailyReset na mesma data não altera nada');
      break;
    }
    case 'multidays': {
      saveAppData(sample(DAY0));
      assert.deepEqual(loadAppData(D5), afterReset(DAY5));
      ok('vários dias sem abrir: uma única virada, data atualizada para hoje');
      saveAppData(sample('2026-12-31'));
      const ny = loadAppData(new Date(2027, 0, 1, 8, 0));
      assert.deepEqual(ny, afterReset('2027-01-01'));
      ok('virada de ano (31/12 -> 01/01)');
      break;
    }
    case 'localdate': {
      const late = new Date(2026, 11, 2, 22, 30);
      assert.equal(D.localDateKey(late), '2026-12-02');
      assert.equal(D.localDateKey(new Date(2026, 0, 5, 0, 1)), '2026-01-05');
      assert.equal(D.localDateKey(new Date(2026, 11, 2, 0, 0)), '2026-12-02');
      const utc = late.toISOString().slice(0, 10);
      ok(`data local usada (TZ=${process.env.TZ ?? 'sistema'}): local=2026-12-02, UTC seria ${utc}`);
      assert.equal(D.isNewDay('2026-12-02', '2026-12-03'), true);
      assert.equal(D.isNewDay('2026-12-02', '2026-12-02'), false);
      assert.equal(D.isNewDay('2026-12-10', '2026-12-02'), false);
      ok('isNewDay: só quando hoje é posterior');
      break;
    }
    case 'backwards': {
      saveAppData(sample('2026-12-10'));
      assert.deepEqual(loadAppData(D0), sample('2026-12-10'));
      ok('relógio voltou no tempo: nada é reiniciado e a data registrada é mantida');
      break;
    }
    case 'migratev1': {
      const { lastDailyDate, ...v1data } = sample(DAY0);
      ls.m.set(STORAGE_KEY, JSON.stringify({ version: 1, data: v1data }));
      const r = loadAppData(D5);
      assert.deepEqual(r, sample(DAY5));
      ok('migração v1 -> v2: todos os dados válidos preservados (nada apagado) e data = hoje');
      saveAppData(r);
      assert.equal(JSON.parse(ls.m.get(STORAGE_KEY)).version, 2);
      assert.deepEqual(loadAppData(D5), sample(DAY5));
      ok('após migrar, grava versão 2 e reabre igual no mesmo dia');
      assert.deepEqual(loadAppData(new Date(2026, 11, 8, 9, 0)), afterReset('2026-12-08'));
      ok('no dia seguinte à migração, a virada acontece normalmente');
      break;
    }
    case 'corrupt': {
      ls.m.set(STORAGE_KEY, '{nao e json');
      assert.deepEqual(loadAppData(D0), emptyData(DAY0));
      assert.equal(ls.m.get(BACKUP_KEY), '{nao e json');
      ok('JSON corrompido -> app vazio + cópia de segurança');
      ls.m.set(STORAGE_KEY, JSON.stringify({ version: 99, data: sample(DAY0) }));
      assert.deepEqual(loadAppData(D0), emptyData(DAY0));
      assert.ok(ls.m.get(BACKUP_KEY));
      ok('versão desconhecida -> app vazio + cópia de segurança');
      ls.m.set(STORAGE_KEY, JSON.stringify([1, 2]));
      assert.deepEqual(loadAppData(D0), emptyData(DAY0));
      ok('raiz não-objeto -> app vazio');
      ls.m.set(STORAGE_KEY, JSON.stringify({ version: 2 }));
      assert.deepEqual(loadAppData(D0), emptyData(DAY0));
      ok('campo data ausente -> app vazio');
      for (const bad of ['banana', '2026-02-30', '', 123, null]) {
        ls.m.set(STORAGE_KEY, JSON.stringify({ version: 2, data: { ...sample(DAY0), lastDailyDate: bad } }));
        assert.deepEqual(loadAppData(D5), sample(DAY5));
      }
      ok('data diária inválida -> assume hoje, sem reiniciar e sem perder dados');
      break;
    }
    case 'invalid': {
      ls.m.set(STORAGE_KEY, JSON.stringify({ version: 2, data: {
        lastDailyDate: DAY0,
        tasks: [
          { id: 'a', title: '  ok  ', done: 'yes', priority: true },
          { id: 'a', title: 'duplicada', done: true },
          { id: 'b', title: '', done: true },
          { id: 3, title: 'id numérico' },
          'texto', null,
          { id: 'c', title: 'x'.repeat(200), priority: true },
          { id: 'd', title: 'p3', priority: true },
          { id: 'e', title: 'p4', priority: true },
        ],
        routines: { morning: 'nope', night: [{ id: 'n1', title: 'Chá', done: true }, { id: 'n1', title: 'dup' }] },
        cuidar: { mood: 'furiosa', doneIds: ['agua', 'agua', 'inventado', 7] },
        cartinhas: { favorites: ['saudade-1', 'nao-existe', 'saudade-1'] },
      } }));
      const d = loadAppData(D0);
      assert.deepEqual(d.tasks.map((t) => t.id), ['a', 'c', 'd', 'e']);
      assert.equal(d.tasks[0].title, 'ok'); assert.equal(d.tasks[0].done, false);
      assert.equal(d.tasks[1].title.length, 80);
      assert.equal(d.tasks.filter((t) => t.priority).length, 3);
      assert.deepEqual(d.routines.morning, []);
      assert.deepEqual(d.routines.night, [{ id: 'n1', title: 'Chá', done: true }]);
      assert.equal(d.cuidar.mood, null); assert.deepEqual(d.cuidar.doneIds, ['agua']);
      assert.deepEqual(d.cartinhas.favorites, ['saudade-1']);
      ok('campos inválidos são limpos sem erro');
      break;
    }
    case 'roundtrip': {
      assert.equal(saveAppData(sample(DAY0)), true);
      assert.deepEqual(loadAppData(D0), sample(DAY0));
      const stored = JSON.parse(ls.m.get(STORAGE_KEY));
      assert.equal(stored.version, 2);
      assert.deepEqual(Object.keys(stored.data).sort(), ['cartinhas', 'cuidar', 'lastDailyDate', 'routines', 'tasks']);
      ok('salvar/recarregar igual; versão 2; só os grupos esperados são gravados');
      break;
    }
    case 'quota': {
      ls.failSet = true;
      const d = sample(DAY0);
      assert.equal(saveAppData(d), false);
      assert.deepEqual(loadAppData(D0), d);
      ok('falha de gravação não lança erro; dados seguem na sessão (memória)');
      break;
    }
    case 'blockedget': {
      ls.failGet = true;
      assert.deepEqual(loadAppData(D0), emptyData(DAY0));
      ok('leitura bloqueada não impede a abertura');
      break;
    }
    case 'nolocalstorage': {
      assert.deepEqual(loadAppData(D0), emptyData(DAY0));
      const d = sample(DAY0);
      assert.equal(saveAppData(d), false);
      assert.deepEqual(loadAppData(D0), d);
      assert.deepEqual(loadAppData(D1), afterReset(DAY1));
      ok('sem localStorage (nativo): funciona em memória, inclusive a virada');
      break;
    }
    default:
      throw new Error('cenário desconhecido: ' + scenario);
  }
}

main().catch((e) => { console.error('FALHOU', scenario, '-', e.message); process.exit(1); });
