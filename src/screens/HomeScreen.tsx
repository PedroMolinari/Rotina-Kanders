import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import GardenScene from '../components/GardenScene';
import { useLayout } from '../hooks/useLayout';
import { colors, fonts } from '../theme';

function saudacao() {
  const h = new Date().getHours();
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
}

export default function HomeScreen({ onOpenSettings }: { onOpenSettings: () => void }) {
  const { width, height, isLandscape, k } = useLayout();
  const insets = useSafeAreaInsets();
  const [name, setName] = useState('meu bem'); // só em memória nesta etapa
  const [draft, setDraft] = useState('');
  const [editing, setEditing] = useState(false);

  const greetingCard = (
    <Pressable
      accessibilityLabel="Editar saudação"
      onPress={() => { setDraft(name); setEditing(true); }}
      style={[styles.greet, { paddingRight: 18 * k, borderRadius: 26 * k }]}
    >
      <View style={[styles.avatar, { width: 50 * k, height: 50 * k, borderRadius: 25 * k }]}>
        <Ionicons name="heart" size={24 * k} color={colors.cream} />
      </View>
      <View>
        <Text style={[styles.greetTitle, { fontSize: 17 * k }]}>{saudacao()}, {name}! ♡</Text>
        <Text style={[styles.greetSub, { fontSize: 13 * k }]}>Que seja um dia leve!</Text>
      </View>
    </Pressable>
  );

  const gear = (
    <Pressable accessibilityLabel="Ajustes" onPress={onOpenSettings} style={[styles.gear, { width: 44 * k, height: 44 * k, borderRadius: 22 * k }]}>
      <Ionicons name="settings-sharp" size={22 * k} color={colors.ink} />
    </Pressable>
  );

  return (
    <View style={StyleSheet.absoluteFill}>
      <GardenScene width={width} height={height} />

      <View style={[styles.header, { top: insets.top + 12, left: insets.left + 20, right: insets.right + 20 }]}>
        <View style={styles.row}>
          <View>
            <Text style={[styles.title, { fontSize: 38 * k }]}>Kanders ♡</Text>
            <Text style={[styles.tagline, { fontSize: 14 * k }]}>Um cantinho para cuidar de você.</Text>
          </View>
          {isLandscape ? <View style={styles.rowCenter}>{greetingCard}{gear}</View> : gear}
        </View>
        {!isLandscape && <View style={{ marginTop: 14, alignSelf: 'flex-start', maxWidth: 360 }}>{greetingCard}</View>}
      </View>

      <Modal transparent animationType="fade" visible={editing} onRequestClose={() => setEditing(false)}>
        <View style={styles.backdrop}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>Como quer ser chamada?</Text>
            <TextInput value={draft} onChangeText={setDraft} style={styles.input} maxLength={24} placeholder="meu bem" placeholderTextColor={colors.inkSoft} autoFocus />
            <View style={styles.dialogBtns}>
              <Pressable onPress={() => setEditing(false)} style={styles.btn}><Text style={styles.btnTxt}>Cancelar</Text></Pressable>
              <Pressable onPress={() => { setName(draft.trim() || 'meu bem'); setEditing(false); }} style={[styles.btn, styles.btnMain]}>
                <Text style={[styles.btnTxt, { color: colors.cream }]}>Salvar</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { position: 'absolute' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  rowCenter: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { fontFamily: fonts.title, fontWeight: '700', color: colors.ink, textShadowColor: 'rgba(255,246,234,0.8)', textShadowRadius: 6 },
  tagline: { color: colors.ink, marginTop: 2, textShadowColor: 'rgba(255,246,234,0.8)', textShadowRadius: 6 },
  greet: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 8, backgroundColor: 'rgba(255,246,234,0.93)' },
  avatar: { backgroundColor: colors.rose, alignItems: 'center', justifyContent: 'center' },
  greetTitle: { color: colors.ink, fontWeight: '700' },
  greetSub: { color: colors.inkSoft, marginTop: 2 },
  gear: { backgroundColor: 'rgba(255,246,234,0.93)', alignItems: 'center', justifyContent: 'center' },
  backdrop: { flex: 1, backgroundColor: 'rgba(122,63,82,0.35)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  dialog: { width: '100%', maxWidth: 400, backgroundColor: colors.cream, borderRadius: 24, padding: 20 },
  dialogTitle: { fontSize: 18, fontWeight: '700', color: colors.ink, marginBottom: 12 },
  input: { backgroundColor: '#fff', borderRadius: 14, borderWidth: 1, borderColor: colors.rose, paddingHorizontal: 14, paddingVertical: 10, fontSize: 16, color: colors.ink },
  dialogBtns: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 16 },
  btn: { paddingHorizontal: 18, paddingVertical: 12, borderRadius: 16, minHeight: 44, justifyContent: 'center' },
  btnMain: { backgroundColor: colors.roseDeep },
  btnTxt: { fontWeight: '700', color: colors.ink },
});
