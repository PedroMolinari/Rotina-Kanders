import React from 'react';
import { Ionicons } from '@expo/vector-icons';

export type IconName = React.ComponentProps<typeof Ionicons>['name'];
export type Mood = 'bem' | 'maisOuMenos' | 'cansada';

export const MOODS: { key: Mood; label: string; icon: IconName; message: string }[] = [
  { key: 'bem', label: 'Bem', icon: 'happy-outline', message: 'Que bom! Aproveite o dia com leveza.' },
  { key: 'maisOuMenos', label: 'Mais ou menos', icon: 'partly-sunny-outline', message: 'Tudo bem ter dias assim. Escolha só o que parecer gostoso hoje.' },
  { key: 'cansada', label: 'Cansada', icon: 'bed-outline', message: 'Seu corpo merece gentileza hoje. Que tal algo bem suave?' },
];

export type Suggestion = { id: string; text: string; icon: IconName };
export type Category = { key: string; title: string; items: Suggestion[] };

export const CATEGORIES: Category[] = [
  {
    key: 'corpo', title: 'Corpo',
    items: [
      { id: 'agua', text: "Beber um copo d'água", icon: 'water-outline' },
      { id: 'caminhar', text: 'Caminhar um pouquinho', icon: 'walk-outline' },
      { id: 'pele', text: 'Cuidar da pele', icon: 'sparkles-outline' },
    ],
  },
  {
    key: 'mente', title: 'Mente',
    items: [
      { id: 'musica', text: 'Ouvir uma música de que gosta', icon: 'musical-notes-outline' },
      { id: 'respirar', text: 'Respirar fundo três vezes', icon: 'leaf-outline' },
      { id: 'coisaboa', text: 'Anotar uma coisa boa do dia', icon: 'create-outline' },
    ],
  },
  {
    key: 'descanso', title: 'Descanso',
    items: [
      { id: 'pausa', text: 'Fazer uma pausa de cinco minutos', icon: 'cafe-outline' },
      { id: 'olhos', text: 'Descansar os olhos longe da tela', icon: 'eye-off-outline' },
      { id: 'dormir', text: 'Dormir um pouco mais cedo', icon: 'moon-outline' },
    ],
  },
  {
    key: 'ambiente', title: 'Ambiente',
    items: [
      { id: 'organizar', text: 'Organizar um pequeno espaço', icon: 'home-outline' },
      { id: 'arejar', text: 'Abrir a janela e arejar', icon: 'sunny-outline' },
      { id: 'luz', text: 'Acender uma luz aconchegante', icon: 'bulb-outline' },
    ],
  },
];
