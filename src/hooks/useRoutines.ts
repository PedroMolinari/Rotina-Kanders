import { useCallback, useRef, useState } from 'react';
import { resetRoutinesDaily } from '../storage/daily';

export type RoutineKey = 'morning' | 'night';
export type RoutineItem = { id: string; title: string; done: boolean };

/** Estado local e temporário das rotinas; manhã e noite são listas independentes. */
export function useRoutines(initial: Record<RoutineKey, RoutineItem[]> = { morning: [], night: [] }) {
  const [lists, setLists] = useState<Record<RoutineKey, RoutineItem[]>>(initial);
  const counter = useRef(0);

  const update = (key: RoutineKey, fn: (items: RoutineItem[]) => RoutineItem[]) =>
    setLists((prev) => ({ ...prev, [key]: fn(prev[key]) }));

  const add = useCallback((key: RoutineKey, title: string) => {
    const t = title.trim();
    if (!t) return;
    counter.current += 1;
    const id = `${key}-${Date.now()}-${counter.current}`;
    update(key, (items) => [...items, { id, title: t, done: false }]);
  }, []);

  const edit = useCallback((key: RoutineKey, id: string, title: string) => {
    const t = title.trim();
    if (!t) return;
    update(key, (items) => items.map((x) => (x.id === id ? { ...x, title: t } : x)));
  }, []);

  const remove = useCallback((key: RoutineKey, id: string) => {
    update(key, (items) => items.filter((x) => x.id !== id));
  }, []);

  const toggle = useCallback((key: RoutineKey, id: string) => {
    update(key, (items) => items.map((x) => (x.id === id ? { ...x, done: !x.done } : x)));
  }, []);

  /** Virada do dia: mantém as atividades e zera só a conclusão. */
  const resetDaily = useCallback(() => setLists(resetRoutinesDaily), []);

  return { lists, add, edit, remove, toggle, resetDaily };
}

export type RoutinesApi = ReturnType<typeof useRoutines>;
