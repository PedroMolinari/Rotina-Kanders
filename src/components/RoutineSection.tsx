import React, { useRef, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RoutineItem } from '../hooks/useRoutines';
import { MAX_TITLE } from '../hooks/useTasks';
import { colors, fonts } from '../theme';

type Props = {
  title: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  badgeColor: string;
  emptyText: string;
  items: RoutineItem[];
  k: number;
  onAdd: (title: string) => void;
  onEdit: (id: string, title: string) => void;
  onRemove: (id: string) => void;
  onToggle: (id: string) => void;
};

export default function RoutineSection({ title, icon, badgeColor, emptyText, items, k, onAdd, onEdit, onRemove, onToggle }: Props) {
  const inputRef = useRef<TextInput>(null);
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const doneCount = items.filter((i) => i.done).length;
  const hit = 44 * k;

  const cancel = () => { setEditingId(null); setText(''); };
  const submit = () => {
    if (!text.trim()) return;
    if (editingId) onEdit(editingId, text); else onAdd(text);
    cancel();
  };
  const startEdit = (i: RoutineItem) => { setEditingId(i.id); setText(i.title); inputRef.current?.focus(); };
  const confirmDelete = (i: RoutineItem) =>
    Alert.alert('Excluir atividade?', `"${i.title}" será removida desta rotina.`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => { onRemove(i.id); if (editingId === i.id) cancel(); } },
    ]);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={[styles.badge, { width: 40 * k, height: 40 * k, borderRadius: 20 * k, backgroundColor: badgeColor }]}>
          <Ionicons name={icon} size={22 * k} color={colors.cream} />
        </View>
        <Text style={[styles.title, { fontSize: 20 * k }]}>{title}</Text>
        {items.length > 0 && <Text style={[styles.count, { fontSize: 13 * k }]}>{doneCount} de {items.length}</Text>}
      </View>

      {items.length === 0 && <Text style={[styles.empty, { fontSize: 14 * k }]}>{emptyText}</Text>}

      {items.map((i) => (
        <View key={i.id} style={styles.row}>
          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: i.done }}
            accessibilityLabel={i.done ? 'Desmarcar atividade' : 'Concluir atividade'}
            onPress={() => onToggle(i.id)}
            style={{ width: hit, height: hit, alignItems: 'center', justifyContent: 'center' }}
          >
            <View style={[styles.check, { width: 26 * k, height: 26 * k, borderRadius: 13 * k }, i.done && styles.checkOn]}>
              {i.done && <Ionicons name="checkmark" size={17 * k} color={colors.cream} />}
            </View>
          </Pressable>
          <Text style={[styles.rowText, { fontSize: 15 * k }, i.done && styles.rowTextDone]}>{i.title}</Text>
          <Pressable accessibilityLabel="Editar atividade" onPress={() => startEdit(i)} style={[styles.iconBtn, { width: hit, height: hit }]}>
            <Ionicons name="pencil-outline" size={22 * k} color={colors.inkSoft} />
          </Pressable>
          <Pressable accessibilityLabel="Excluir atividade" onPress={() => confirmDelete(i)} style={[styles.iconBtn, { width: hit, height: hit }]}>
            <Ionicons name="trash-outline" size={22 * k} color={colors.inkSoft} />
          </Pressable>
        </View>
      ))}

      <View style={styles.inputRow}>
        <TextInput
          ref={inputRef}
          value={text}
          onChangeText={setText}
          onSubmitEditing={submit}
          returnKeyType="done"
          maxLength={MAX_TITLE}
          placeholder={editingId ? 'Editar atividade…' : 'Adicionar atividade…'}
          placeholderTextColor={colors.inkSoft}
          style={[styles.input, { fontSize: 15 * k }]}
        />
        {editingId && (
          <Pressable accessibilityLabel="Cancelar edição" onPress={cancel} style={[styles.iconBtn, { width: hit, height: hit }]}>
            <Ionicons name="close" size={22 * k} color={colors.inkSoft} />
          </Pressable>
        )}
        <Pressable accessibilityLabel={editingId ? 'Salvar edição' : 'Adicionar atividade'} onPress={submit} style={[styles.addBtn, { width: hit, height: hit, borderRadius: hit / 2 }]}>
          <Ionicons name={editingId ? 'checkmark' : 'add'} size={24 * k} color={colors.cream} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.cream, borderRadius: 24, padding: 14, marginBottom: 12, shadowColor: '#7A3F52', shadowOpacity: 0.1, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 3 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 },
  badge: { alignItems: 'center', justifyContent: 'center' },
  title: { flex: 1, fontFamily: fonts.title, fontWeight: '700', color: colors.ink },
  count: { color: colors.inkSoft },
  empty: { color: colors.inkSoft, lineHeight: 21, marginVertical: 6, marginHorizontal: 4 },
  row: { flexDirection: 'row', alignItems: 'center' },
  check: { borderWidth: 2, borderColor: colors.rose, alignItems: 'center', justifyContent: 'center' },
  checkOn: { backgroundColor: colors.sageDeep, borderColor: colors.sageDeep },
  rowText: { flex: 1, color: colors.ink, paddingVertical: 10, paddingHorizontal: 4 },
  rowTextDone: { color: colors.inkSoft, textDecorationLine: 'line-through' },
  iconBtn: { alignItems: 'center', justifyContent: 'center' },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6, backgroundColor: colors.roseSoft, borderRadius: 22, paddingLeft: 14, paddingRight: 2 },
  input: { flex: 1, color: colors.ink, paddingVertical: 10 },
  addBtn: { backgroundColor: colors.roseDeep, alignItems: 'center', justifyContent: 'center' },
});
