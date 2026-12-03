import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Envelope from '../components/Envelope';
import LetterModal from '../components/LetterModal';
import { CARTINHAS, CATEGORIAS } from '../data/cartinhas';
import { CartinhasApi } from '../hooks/useCartinhas';
import { useLayout } from '../hooks/useLayout';
import { colors, fonts } from '../theme';

export default function CartinhasScreen({ api }: { api: CartinhasApi }) {
  const { favorites, openId, open, close, toggleFavorite, surprise } = api;
  const insets = useSafeAreaInsets();
  const { isTablet, k } = useLayout();
  const [view, setView] = useState<'todas' | 'favoritas'>('todas');
  const cols = isTablet ? 3 : 2;

  const favLetters = CARTINHAS.filter((c) => favorites.includes(c.id));
  const openLetter = CARTINHAS.find((c) => c.id === openId) ?? null;

  const grid = (list: typeof CARTINHAS) => (
    <View style={styles.grid}>
      {list.map((c) => (
        <Envelope key={c.id} title={c.title} favorite={favorites.includes(c.id)} cols={cols} k={k} onPress={() => open(c.id)} />
      ))}
    </View>
  );

  const pill = (key: 'todas' | 'favoritas', label: string) => (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: view === key }}
      onPress={() => setView(key)}
      style={[styles.pill, { minHeight: 40 * k }, view === key && styles.pillOn]}
    >
      <Text style={[styles.pillText, { fontSize: 13 * k }, view === key && { color: colors.roseDeep }]}>{label}</Text>
    </Pressable>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#F6DDE3' }}>
      <ScrollView
        contentContainerStyle={{ alignItems: 'center', paddingTop: insets.top + 24, paddingBottom: insets.bottom + 140, paddingHorizontal: 20 }}
      >
        <View style={{ width: '100%', maxWidth: isTablet ? 760 : 520 }}>
          <Text style={[styles.title, { fontSize: 32 * k }]}>Cartinhas para você</Text>
          <Text style={[styles.intro, { fontSize: 15 * k, lineHeight: 22 * k }]}>
            Aqui moram mensagens escritas com carinho para diferentes momentos. Abra uma quando sentir vontade.
          </Text>

          <Pressable accessibilityRole="button" onPress={surprise} style={[styles.surprise, { minHeight: 52 * k }]}>
            <Ionicons name="sparkles" size={20 * k} color={colors.cream} />
            <Text style={[styles.surpriseText, { fontSize: 16 * k }]}>Surpreenda-me</Text>
          </Pressable>

          <View style={styles.pills}>
            {pill('todas', 'Todas')}
            {pill('favoritas', `♡ Favoritas (${favLetters.length})`)}
          </View>

          {view === 'favoritas' ? (
            favLetters.length === 0 ? (
              <View style={styles.empty}>
                <Text style={[styles.emptyText, { fontSize: 15 * k }]}>
                  Ainda não há favoritas. Abra uma cartinha e toque no coração para guardá-la aqui.
                </Text>
              </View>
            ) : (
              grid(favLetters)
            )
          ) : (
            CATEGORIAS.map((cat) => {
              const list = CARTINHAS.filter((c) => c.categoria === cat.id);
              if (list.length === 0) return null;
              return (
                <View key={cat.id}>
                  <Text style={[styles.section, { fontSize: 13 * k }]}>{cat.title.toUpperCase()}</Text>
                  {grid(list)}
                </View>
              );
            })
          )}
        </View>
      </ScrollView>

      <LetterModal letter={openLetter} favorite={openLetter ? favorites.includes(openLetter.id) : false} onToggleFavorite={() => openLetter && toggleFavorite(openLetter.id)} onClose={close} />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: fonts.title, fontWeight: '700', color: colors.ink },
  intro: { color: colors.inkSoft, marginTop: 6, marginBottom: 16 },
  surprise: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.roseDeep, borderRadius: 26, shadowColor: '#7A3F52', shadowOpacity: 0.2, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 4 },
  surpriseText: { color: colors.cream, fontWeight: '700' },
  pills: { flexDirection: 'row', gap: 8, marginTop: 14 },
  pill: { paddingHorizontal: 16, borderRadius: 20, backgroundColor: colors.roseSoft, borderWidth: 1.5, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center' },
  pillOn: { backgroundColor: colors.cream, borderColor: colors.roseDeep },
  pillText: { color: colors.ink, fontWeight: '600' },
  section: { color: colors.sageDeep, fontWeight: '700', letterSpacing: 1.2, marginTop: 20, marginBottom: 10, marginLeft: 6 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 4 },
  empty: { backgroundColor: colors.cream, borderRadius: 24, padding: 20, marginTop: 16 },
  emptyText: { color: colors.inkSoft, textAlign: 'center', lineHeight: 22 },
});
