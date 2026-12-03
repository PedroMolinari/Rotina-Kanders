import { CARTINHAS } from '../data/cartinhas';
import { CATEGORIES, MOODS, Mood } from '../data/cuidar';
import { RoutineItem, RoutineKey } from '../hooks/useRoutines';
import { MAX_PRIORITIES, MAX_TITLE, Task } from '../hooks/useTasks';
import { applyDailyReset, isValidDateKey, localDateKey } from './daily';
import { readItem, writeItem } from './kv';

/** Tudo o que o Kanders guarda no dispositivo. Nada além disto é gravado. */
export type AppData = {
  tasks: Task[];
  routines: Record<RoutineKey, RoutineItem[]>;
  cuidar: { mood: Mood | null; doneIds: string[] };
  cartinhas: { favorites: string[] };
  /** Último dia (data local, YYYY-MM-DD) em que a virada diária foi aplicada. */
  lastDailyDate: string;
};

export const STORAGE_KEY = 'kanders:data';
export const BACKUP_KEY = 'kanders:data:backup';
/** Versão do formato. Ao mudar o formato, aumente e trate a versão antiga em `migrate`. */
export const DATA_VERSION = 2;

export function emptyData(today: string = localDateKey()): AppData {
  return {
    tasks: [],
    routines: { morning: [], night: [] },
    cuidar: { mood: null, doneIds: [] },
    cartinhas: { favorites: [] },
    lastDailyDate: today,
  };
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Objetos com id único (texto) e título não vazio; o resto é descartado. */
function entries(v: unknown): { id: string; title: string; raw: Record<string, unknown> }[] {
  if (!Array.isArray(v)) return [];
  const seen = new Set<string>();
  const out: { id: string; title: string; raw: Record<string, unknown> }[] = [];
  for (const it of v) {
    if (!isObj(it)) continue;
    const id = typeof it.id === 'string' ? it.id.slice(0, 100) : '';
    const title = typeof it.title === 'string' ? it.title.trim().slice(0, MAX_TITLE) : '';
    if (!id || !title || seen.has(id)) continue;
    seen.add(id);
    out.push({ id, title, raw: it });
  }
  return out;
}

function sanitizeTasks(v: unknown): Task[] {
  let priorities = 0;
  return entries(v).map(({ id, title, raw }) => {
    let priority = raw.priority === true;
    if (priority) {
      if (priorities >= MAX_PRIORITIES) priority = false;
      else priorities += 1;
    }
    return { id, title, done: raw.done === true, priority };
  });
}

function sanitizeRoutine(v: unknown): RoutineItem[] {
  return entries(v).map(({ id, title, raw }) => ({ id, title, done: raw.done === true }));
}

/** Apenas ids de textos que ainda existem no app; ids antigos ou inventados são ignorados. */
function sanitizeIds(v: unknown, known: Set<string>): string[] {
  if (!Array.isArray(v)) return [];
  return Array.from(new Set(v.filter((x): x is string => typeof x === 'string' && known.has(x))));
}

const KNOWN_SUGGESTIONS = () => new Set(CATEGORIES.flatMap((c) => c.items.map((i) => i.id)));
const KNOWN_LETTERS = () => new Set(CARTINHAS.map((c) => c.id));

function sanitize(data: unknown, today: string): AppData {
  const d = isObj(data) ? data : {};
  const routines = isObj(d.routines) ? d.routines : {};
  const cuidar = isObj(d.cuidar) ? d.cuidar : {};
  const cartinhas = isObj(d.cartinhas) ? d.cartinhas : {};
  const mood = MOODS.find((m) => m.key === cuidar.mood)?.key ?? null;
  return {
    tasks: sanitizeTasks(d.tasks),
    routines: { morning: sanitizeRoutine(routines.morning), night: sanitizeRoutine(routines.night) },
    cuidar: { mood, doneIds: sanitizeIds(cuidar.doneIds, KNOWN_SUGGESTIONS()) },
    cartinhas: { favorites: sanitizeIds(cartinhas.favorites, KNOWN_LETTERS()) },
    // data ausente ou inválida: assume hoje, sem reiniciar nada
    lastDailyDate: isValidDateKey(d.lastDailyDate) ? d.lastDailyDate : today,
  };
}

/** Converte o conteúdo salvo para o formato atual. Retorna null se a versão for desconhecida. */
function migrate(parsed: unknown, today: string): unknown | null {
  if (!isObj(parsed)) return null;
  if (parsed.version === 2) return parsed.data;
  if (parsed.version === 1) {
    // v1 não tinha data diária: mantém tudo e assume hoje, para a migração nunca apagar nada.
    return { ...(isObj(parsed.data) ? parsed.data : {}), lastDailyDate: today };
  }
  return null;
}

/**
 * Lê os dados salvos (síncrono, uma vez na abertura do app).
 * Já aplica a virada diária (uma vez) se a data local mudou desde o último uso.
 * Nunca lança erro: ausente → vazio; ilegível/versão desconhecida → guarda cópia de segurança e começa vazio.
 */
export function loadAppData(now: Date = new Date()): AppData {
  const today = localDateKey(now);
  const raw = readItem(STORAGE_KEY);
  if (raw === null) return emptyData(today);
  try {
    const data = migrate(JSON.parse(raw), today);
    if (data !== null) return applyDailyReset(sanitize(data, today), today);
  } catch {
    // JSON inválido: tratado abaixo
  }
  writeItem(BACKUP_KEY, raw);
  return emptyData(today);
}

/** Grava o estado completo. Retorna false se não foi possível persistir (fica só na memória). */
export function saveAppData(data: AppData): boolean {
  try {
    return writeItem(STORAGE_KEY, JSON.stringify({ version: DATA_VERSION, data }));
  } catch {
    return false;
  }
}
