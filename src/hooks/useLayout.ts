import { useWindowDimensions } from 'react-native';

/** Decide o formato da interface a partir do tamanho real da janela. */
export function useLayout() {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const isTablet = Math.min(width, height) >= 600;
  return { width, height, isLandscape, isTablet, k: isTablet ? 1.3 : 1 };
}
