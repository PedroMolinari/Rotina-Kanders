import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLayout } from '../hooks/useLayout';
import { colors, fonts } from '../theme';

export type DemoInfo = {
  title: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  text: string;
  items: string[];
};

export default function DemoScreen({ title, icon, text, items }: DemoInfo) {
  const insets = useSafeAreaInsets();
  const { isTablet, k } = useLayout();
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#F6DDE3' }}
      contentContainerStyle={{ alignItems: 'center', paddingTop: insets.top + 24, paddingBottom: insets.bottom + 140, paddingHorizontal: 20 }}
    >
      <View style={[styles.card, { maxWidth: isTablet ? 640 : 520, padding: 24 * k }]}>
        <View style={[styles.badge, { width: 64 * k, height: 64 * k, borderRadius: 32 * k }]}>
          <Ionicons name={icon} size={32 * k} color={colors.cream} />
        </View>
        <Text style={[styles.title, { fontSize: 30 * k }]}>{title}</Text>
        <Text style={[styles.chip, { fontSize: 12 * k }]}>TELA DEMONSTRATIVA</Text>
        <Text style={[styles.text, { fontSize: 16 * k }]}>{text}</Text>
        {items.map((it) => (
          <Text key={it} style={[styles.item, { fontSize: 15 * k }]}>♡  {it}</Text>
        ))}
      </View>
      <Text style={[styles.sign, { fontSize: 13 * k }]}>Criado pelo Pedro, com carinho, para você.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: { width: '100%', backgroundColor: colors.cream, borderRadius: 28, alignItems: 'center', shadowColor: '#7A3F52', shadowOpacity: 0.12, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 4 },
  badge: { backgroundColor: colors.rose, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: fonts.title, fontWeight: '700', color: colors.ink, marginTop: 14 },
  chip: { color: colors.sageDeep, fontWeight: '700', letterSpacing: 1.5, marginTop: 6 },
  text: { color: colors.inkSoft, textAlign: 'center', marginTop: 14, lineHeight: 23 },
  item: { alignSelf: 'flex-start', color: colors.ink, marginTop: 10 },
  sign: { color: colors.inkSoft, marginTop: 22, fontStyle: 'italic' },
});
