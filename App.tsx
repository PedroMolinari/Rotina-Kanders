import React, { useEffect, useState } from 'react';
import { BackHandler, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import BottomNav, { TabKey } from './src/components/BottomNav';
import DemoScreen, { DemoInfo } from './src/screens/DemoScreen';
import CartinhasScreen from './src/screens/CartinhasScreen';
import CuidarScreen from './src/screens/CuidarScreen';
import HomeScreen from './src/screens/HomeScreen';
import MeuDiaScreen from './src/screens/MeuDiaScreen';
import { useCartinhas } from './src/hooks/useCartinhas';
import { useCuidar } from './src/hooks/useCuidar';
import { useRoutines } from './src/hooks/useRoutines';
import { useTasks } from './src/hooks/useTasks';
import { loadAppData } from './src/storage/appData';
import { useDailyRollover } from './src/storage/useDailyRollover';
import { usePersistence } from './src/storage/usePersistence';
import { colors } from './src/theme';

type ScreenKey = TabKey | 'ajustes';

const DEMOS: Record<'ajustes', DemoInfo> = {
  ajustes: { title: 'Ajustes', icon: 'settings-sharp', text: 'Preferências do app chegarão em uma próxima etapa.', items: ['Nome na saudação (já editável na tela inicial)', 'Tema e sons', 'Sobre o Kanders'] },
};

export default function App() {
  const [screen, setScreen] = useState<ScreenKey>('casa');
  // Os estados ficam no App para sobreviver à troca de abas e para serem salvos em um só lugar.
  const [saved] = useState(loadAppData); // leitura única e síncrona, antes de qualquer gravação
  const cartinhasApi = useCartinhas(saved.cartinhas.favorites);
  const cuidarApi = useCuidar(saved.cuidar);
  const routinesApi = useRoutines(saved.routines);
  const tasksApi = useTasks(saved.tasks);
  const [lastDailyDate, setLastDailyDate] = useState(saved.lastDailyDate);
  usePersistence({
    tasks: tasksApi.tasks,
    routines: routinesApi.lists,
    cuidar: { mood: cuidarApi.mood, doneIds: cuidarApi.doneIds },
    cartinhas: { favorites: cartinhasApi.favorites },
    lastDailyDate,
  });
  // Virada do dia com o app aberto: confere a data ao voltar ao primeiro plano (favoritas não mudam).
  useDailyRollover(lastDailyDate, (today) => {
    tasksApi.resetDaily();
    routinesApi.resetDaily();
    cuidarApi.resetDaily();
    setLastDailyDate(today);
  });

  // Botão "voltar" do Android leva de volta para a Casa.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen !== 'casa') { setScreen('casa'); return true; }
      return false;
    });
    return () => sub.remove();
  }, [screen]);

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <View style={{ flex: 1, backgroundColor: colors.cream }}>
        {screen === 'casa' ? (
          <HomeScreen onOpenSettings={() => setScreen('ajustes')} />
        ) : screen === 'meudia' ? (
          <MeuDiaScreen api={tasksApi} routines={routinesApi} />
        ) : screen === 'cuidar' ? (
          <CuidarScreen api={cuidarApi} />
        ) : screen === 'cartinhas' ? (
          <CartinhasScreen api={cartinhasApi} />
        ) : (
          <DemoScreen {...DEMOS[screen]} />
        )}
        <BottomNav active={screen} onChange={setScreen} />
      </View>
    </SafeAreaProvider>
  );
}
