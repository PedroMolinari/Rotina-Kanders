import { useEffect, useRef } from 'react';
import { AppState } from 'react-native';
import { isNewDay, localDateKey } from './daily';

/**
 * Se o app ficou aberto/em segundo plano durante a virada do dia, confere a data
 * quando ele volta ao primeiro plano e chama `onNewDay` uma única vez.
 * (A virada na abertura do app já é tratada em loadAppData.)
 */
export function useDailyRollover(lastDailyDate: string, onNewDay: (today: string) => void) {
  const last = useRef(lastDailyDate);
  last.current = lastDailyDate;
  const callback = useRef(onNewDay);
  callback.current = onNewDay;

  useEffect(() => {
    const check = () => {
      const today = localDateKey();
      if (isNewDay(last.current, today)) {
        last.current = today; // evita disparar duas vezes antes da próxima renderização
        callback.current(today);
      }
    };
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') check();
    });
    return () => sub.remove();
  }, []);
}
