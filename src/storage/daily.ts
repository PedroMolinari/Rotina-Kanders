import type { RoutineItem, RoutineKey } from '../hooks/useRoutines';
import type { Task } from '../hooks/useTasks';
import type { AppData } from './appData';

/** Data LOCAL do dispositivo no formato YYYY-MM-DD (nunca UTC). */
export function localDateKey(d: Date = new Date()): string {
  const y = String(d.getFullYear()).padStart(4, '0');
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function isValidDateKey(v: unknown): v is string {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const [y, m, d] = v.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d));
  return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
}

/**
 * Só há virada quando hoje é POSTERIOR à última data registrada (comparação de texto YYYY-MM-DD).
 * Se o relógio do aparelho voltar no tempo, nada é reiniciado.
 */
export const isNewDay = (lastDailyDate: string, today: string) => today > lastDailyDate;

/** Pendentes continuam; concluídas saem; prioridades zeram. */
export const resetTasksDaily = (tasks: Task[]): Task[] =>
  tasks.filter((t) => !t.done).map((t) => (t.priority ? { ...t, priority: false } : t));

/** Mantém atividades, nomes, ids e ordem; zera só a conclusão. */
export const resetRoutinesDaily = (lists: Record<RoutineKey, RoutineItem[]>): Record<RoutineKey, RoutineItem[]> => ({
  morning: lists.morning.map((i) => (i.done ? { ...i, done: false } : i)),
  night: lists.night.map((i) => (i.done ? { ...i, done: false } : i)),
});

/** Aplica a virada uma única vez, não importa quantos dias se passaram. Favoritas nunca são tocadas. */
export function applyDailyReset(data: AppData, today: string): AppData {
  if (!isNewDay(data.lastDailyDate, today)) return data;
  return {
    tasks: resetTasksDaily(data.tasks),
    routines: resetRoutinesDaily(data.routines),
    cuidar: { mood: null, doneIds: [] },
    cartinhas: data.cartinhas,
    lastDailyDate: today,
  };
}
