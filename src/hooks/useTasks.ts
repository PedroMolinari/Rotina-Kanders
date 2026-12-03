import { useCallback, useState } from 'react';
import { resetTasksDaily } from '../storage/daily';

export type Task = { id: string; title: string; done: boolean; priority: boolean };

export const MAX_PRIORITIES = 3;
export const MAX_TITLE = 80;

/** Estado local e temporário das tarefas (sem armazenamento permanente nesta etapa). */
export function useTasks(initial: Task[] = []) {
  const [tasks, setTasks] = useState<Task[]>(initial);

  const add = useCallback((title: string) => {
    const t = title.trim();
    if (!t) return;
    setTasks((prev) => [...prev, { id: `${Date.now()}-${prev.length}`, title: t, done: false, priority: false }]);
  }, []);

  const edit = useCallback((id: string, title: string) => {
    const t = title.trim();
    if (!t) return;
    setTasks((prev) => prev.map((x) => (x.id === id ? { ...x, title: t } : x)));
  }, []);

  const remove = useCallback((id: string) => {
    setTasks((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const toggleDone = useCallback((id: string) => {
    setTasks((prev) => prev.map((x) => (x.id === id ? { ...x, done: !x.done } : x)));
  }, []);

  /** Retorna false quando o limite de prioridades já foi atingido. */
  const togglePriority = (id: string): boolean => {
    const t = tasks.find((x) => x.id === id);
    if (!t) return true;
    if (!t.priority && tasks.filter((x) => x.priority).length >= MAX_PRIORITIES) return false;
    setTasks((prev) => prev.map((x) => (x.id === id ? { ...x, priority: !x.priority } : x)));
    return true;
  };

  /** Virada do dia: concluídas saem, pendentes ficam, prioridades zeram. */
  const resetDaily = useCallback(() => setTasks(resetTasksDaily), []);

  return { tasks, add, edit, remove, toggleDone, togglePriority, resetDaily };
}

export type TasksApi = ReturnType<typeof useTasks>;
