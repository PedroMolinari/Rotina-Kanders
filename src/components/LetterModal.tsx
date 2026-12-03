import React from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ASSINATURA, CATEGORIAS, Cartinha } from '../data/cartinhas';
import { useLayout } from '../hooks/useLayout';
import { colors, fonts } from '../theme';

type Props = { letter: Cartinha | null; favorite: boolean; onToggleFavorite: () => void; onClose: () => void };

export default function LetterModal({ letter, favorite, onToggleFavorite, onClose }: Props) {
  const insets = useSafeAreaInsets();
  const { height, isTablet, k } = useLayout();
  const categoria = letter ? CATEGORIAS.find((c) => c.id === letter.categoria)?.title ?? '' : '';

  return (
    <Modal transparent animationType="fade" visible={letter !== null} onRequestClose={onClose}>
      <View style={[styles.backdrop, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }]}>
        {letter && (
          <View style={[styles.paper, { maxWidth: isTablet ? 580 : 440, maxHeight: height - insets.top - insets.bottom - 32, padding: 22 * k }]}>
            <View style={styles.top}>
              <Text style={[styles.category, { fontSize: 12 * k }]}>{categoria.toUpperCase()}</Text>
              <Pressable
                accessibilityLabel={favorite ? 'Remover das favoritas' : 'Adicionar às favoritas'}
                onPress={onToggleFavorite}
                style={[styles.iconBtn, { width: 44 * k, height: 44 * k }]}
              >
                <Ionicons name={favorite ? 'heart' : 'heart-outline'} size={26 * k} color={colors.roseDeep} />
              </Pressable>
              <Pressable accessibilityLabel="Fechar cartinha" onPress={onClose} style={[styles.iconBtn, { width: 44 * k, height: 44 * k }]}>
                <Ionicons name="close" size={26 * k} color={colors.inkSoft} />
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={[styles.title, { fontSize: 24 * k }]}>{letter.title}</Text>
              <View style={styles.divider} />
              <Text style={[styles.body, { fontSize: 17 * k, lineHeight: 28 * k }]}>{letter.content}</Text>
              <Text style={[styles.sign, { fontSize: 18 * k }]}>{ASSINATURA}</Text>
            </ScrollView>
          </View>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(122,63,82,0.4)', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 },
  paper: { width: '100%', backgroundColor: '#FFFBF2', borderRadius: 18, borderWidth: 1.5, borderColor: '#EBCFD6', shadowColor: '#7A3F52', shadowOpacity: 0.25, shadowRadius: 16, shadowOffset: { width: 0, height: 6 }, elevation: 8 },
  top: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  category: { flex: 1, color: colors.sageDeep, fontWeight: '700', letterSpacing: 1.2 },
  iconBtn: { alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: fonts.title, fontWeight: '700', color: colors.ink },
  divider: { height: 2, width: 48, backgroundColor: colors.rose, borderRadius: 1, marginVertical: 14 },
  body: { fontFamily: fonts.title, color: colors.ink },
  sign: { fontFamily: fonts.title, fontStyle: 'italic', color: colors.roseDeep, textAlign: 'right', marginTop: 22, marginBottom: 4 },
});
