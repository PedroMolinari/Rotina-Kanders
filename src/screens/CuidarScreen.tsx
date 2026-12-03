import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CATEGORIES, MOODS } from '../data/cuidar';
import { CuidarApi } from '../hooks/useCuidar';
import { useLayout } from '../hooks/useLayout';
import { colors, fonts } from '../theme';

export default function CuidarScreen({ api }: { api: CuidarApi }) {
  const { mood, setMood, doneIds, toggle } = api;
  const insets = useSafeAreaInsets();
  const { isTablet, k } = useLayout();
  const tileWidth = isTablet ? '31.5%' : '48%';
  const current = MOODS.find((m) => m.key === mood);
  const count = doneIds.length;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#F6DDE3' }}
      contentContainerStyle={{ alignItems: 'center', paddingTop: insets.top + 24, paddingBottom: insets.bottom + 140, paddingHorizontal: 20 }}
    >
      <View style={{ width: '100%', maxWidth: isTablet ? 760 : 520 }}>
        <Text style={[styles.title, { fontSize: 32 * k }]}>Cuidar</Text>
        <Text style={[styles.sub, { fontSize: 14 * k }]}>
          {count === 0 ? 'Escolha o que quiser, sem pressa.' : count === 1 ? 'Hoje você cuidou de 1 coisinha.' : `Hoje você cuidou de ${count} coisinhas.`}
        </Text>

        <View style={styles.card}>
          <Text style={[styles.question, { fontSize: 18 * k }]}>Como você está hoje?</Text>
          <View style={styles.moods}>
            {MOODS.map((m) => {
              const on = mood === m.key;
              return (
                <Pressable
                  key={m.key}
                  accessibilityRole="button"
                  accessibilityState={{ selected: on }}
                  onPress={() => setMood(m.key)}
                  style={[styles.mood, { minHeight: 84 * k }, on && styles.moodOn]}
                >
                  <Ionicons name={m.icon} size={28 * k} color={colors.roseDeep} />
                  <Text style={[styles.moodLabel, { fontSize: 13 * k }, on && { color: colors.roseDeep }]}>{m.label}</Text>
                </Pressable>
              );
            })}
          </View>
          <Text style={[styles.moodMsg, { fontSize: 14 * k }]}>
            {current ? current.message : 'Você pode mudar a resposta quando quiser.'}
          </Text>
        </View>

        {CATEGORIES.map((cat) => (
          <View key={cat.key}>
            <Text style={[styles.section, { fontSize: 13 * k }]}>{cat.title.toUpperCase()}</Text>
            <View style={styles.tiles}>
              {cat.items.map((it) => {
                const done = doneIds.includes(it.id);
                return (
                  <Pressable
                    key={it.id}
                    accessibilityRole="button"
                    accessibilityLabel={`${it.text}${done ? ', feito' : ''}`}
                    accessibilityState={{ selected: done }}
                    onPress={() => toggle(it.id)}
                    style={[styles.tile, { width: tileWidth, minHeight: 104 * k }, done && styles.tileOn]}
                  >
                    <Ionicons name={it.icon} size={28 * k} color={done ? colors.sageDeep : colors.roseDeep} />
                    <Text style={[styles.tileText, { fontSize: 14 * k }]}>{it.text}</Text>
                    {done && <Ionicons name="heart" size={16 * k} color={colors.sageDeep} style={styles.tileMark} />}
                  </Pressable>
                );
              })}
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: fonts.title, fontWeight: '700', color: colors.ink },
  sub: { color: colors.inkSoft, marginTop: 2, marginBottom: 16 },
  card: { backgroundColor: colors.cream, borderRadius: 24, padding: 16, marginBottom: 6, shadowColor: '#7A3F52', shadowOpacity: 0.1, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 3 },
  question: { fontFamily: fonts.title, fontWeight: '700', color: colors.ink },
  moods: { flexDirection: 'row', gap: 8, marginTop: 12 },
  mood: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 6, paddingHorizontal: 4, borderRadius: 20, backgroundColor: colors.roseSoft, borderWidth: 2, borderColor: 'transparent' },
  moodOn: { backgroundColor: '#FBE0E8', borderColor: colors.roseDeep },
  moodLabel: { color: colors.ink, fontWeight: '600', textAlign: 'center' },
  moodMsg: { color: colors.inkSoft, marginTop: 12, lineHeight: 21 },
  section: { color: colors.sageDeep, fontWeight: '700', letterSpacing: 1.2, marginTop: 16, marginBottom: 8, marginLeft: 6 },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  tile: { backgroundColor: colors.cream, borderRadius: 22, padding: 14, marginBottom: 10, gap: 8, borderWidth: 2, borderColor: 'transparent', shadowColor: '#7A3F52', shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  tileOn: { backgroundColor: 'rgba(169,191,160,0.45)', borderColor: colors.sageDeep },
  tileText: { color: colors.ink, lineHeight: 19 },
  tileMark: { position: 'absolute', top: 10, right: 10 },
});
