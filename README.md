# Kanders ♡

App de rotina, organização e acolhimento (Expo + React Native + TypeScript). Os dados ficam só no dispositivo. Na web/PWA são salvos no `localStorage` do navegador e voltam ao reabrir; no Expo Go (celular) não há persistência ainda, os dados somem ao fechar o app.

## Executar
```bash
npm install
npx expo install --fix
npx expo start -c
```
Abra no **Expo Go** (iPhone ou Android) lendo o QR code. `npm run typecheck` valida o TypeScript.

## Estrutura
- `App.tsx` navegação por estado entre as abas; os estados de tarefas, rotinas, Cuidar e Cartinhas ficam aqui para sobreviver à troca de abas
- `src/screens/` Home, MeuDia (tarefas + rotinas), Cuidar, Cartinhas, DemoScreen (usada só por Ajustes)
- `src/components/` GardenScene, BottomNav, RoutineSection, Envelope, LetterModal
- `src/hooks/` useLayout, useTasks, useRoutines, useCuidar, useCartinhas
- `src/storage/` persistência local: `kv.ts` (localStorage com fallback em memória), `appData.ts` (formato versionado, validação, load/save), `usePersistence.ts`, `daily.ts` + `useDailyRollover.ts` (virada do dia)
- `src/data/` `cartinhas.ts` (textos das cartas, fáceis de editar) e `cuidar.ts` (sugestões)

## Testes
`bash tests/run-tests.sh` (usa `npx tsx`; roda os cenários de armazenamento e virada do dia).
# Rotina-Kanders
