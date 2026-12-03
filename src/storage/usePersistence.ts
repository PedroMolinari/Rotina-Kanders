import { useEffect } from 'react';
import { AppData, saveAppData } from './appData';

/**
 * Grava o estado sempre que algo salvo muda. A leitura inicial acontece antes
 * (em loadAppData, de forma síncrona), então o estado vazio nunca sobrescreve dados existentes.
 */
export function usePersistence(data: AppData) {
  useEffect(() => {
    saveAppData(data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.tasks, data.routines, data.cuidar.mood, data.cuidar.doneIds, data.cartinhas.favorites, data.lastDailyDate]);
}
