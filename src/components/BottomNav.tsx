import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLayout } from '../hooks/useLayout';
import { colors } from '../theme';

export type TabKey = 'casa' | 'meudia' | 'cuidar' | 'cartinhas';

const ITEMS: { key: TabKey; label: string; icon: 'home' | 'calendar' | 'heart' | 'mail' }[] = [
  { key: 'casa', label: 'Casa', icon: 'home' },
  { key: 'meudia', label: 'Meu Dia', icon: 'calendar' },
  { key: 'cuidar', label: 'Cuidar', icon: 'heart' },
  { key: 'cartinhas', label: 'Cartinhas', icon: 'mail' },
];

export default function BottomNav({ active, onChange }: { active: string; onChange: (k: TabKey) => void }) {
  const insets = useSafeAreaInsets();
  const { isTablet, k } = useLayout();
  return (
    <View
      pointerEvents="box-none"
      style={[styles.wrap, { bottom: Math.max(insets.bottom, 12), left: insets.left + 14, right: insets.right + 14 }]}
    >
      <View style={[styles.bar, { maxWidth: isTablet ? 700 : 480, paddingVertical: 8 * k }]}>
        {ITEMS.map((it) => {
          const on = active === it.key;
          return (
            <Pressable
              key={it.key}
              accessibilityRole="button"
              accessibilityLabel={it.label}
              onPress={() => onChange(it.key)}
              style={[styles.item, on && styles.itemOn, { minHeight: 52 * k }]}
            >
              <Ionicons name={on ? it.icon : (`${it.icon}-outline` as any)} size={26 * k} color={colors.roseDeep} />
              <Text style={[styles.label, { fontSize: 12 * k }, on && styles.labelOn]}>{it.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', alignItems: 'center' },
  bar: {
    width: '100%',
    flexDirection: 'row',
    backgroundColor: 'rgba(255,246,234,0.95)',
    borderRadius: 32,
    paddingHorizontal: 8,
    shadowColor: '#7A3F52',
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 24, gap: 2 },
  itemOn: { backgroundColor: colors.roseSoft },
  label: { color: colors.ink, fontWeight: '600' },
  labelOn: { color: colors.roseDeep },
});
