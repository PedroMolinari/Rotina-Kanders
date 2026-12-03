import { useCallback, useState } from 'react';
import { Mood } from '../data/cuidar';

/** Estado local e temporário do Cuidar: humor do dia e sugestões realizadas. */
export function useCuidar(initial: { mood: Mood | null; doneIds: string[] } = { mood: null, doneIds: [] }) {
  const [mood, setMood] = useState<Mood | null>(initial.mood);
  const [doneIds, setDoneIds] = useState<string[]>(initial.doneIds);

  const toggle = useCallback((id: string) => {
    setDoneIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  /** Virada do dia: zera humor e sugestões realizadas. */
  const resetDaily = useCallback(() => {
    setMood(null);
    setDoneIds([]);
  }, []);

  return { mood, setMood, doneIds, toggle, resetDaily };
}

export type CuidarApi = ReturnType<typeof useCuidar>;
