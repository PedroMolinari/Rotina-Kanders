import React, { useRef, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import RoutineSection from '../components/RoutineSection';
import { useLayout } from '../hooks/useLayout';
import { RoutineKey, RoutinesApi } from '../hooks/useRoutines';
import { MAX_PRIORITIES, MAX_TITLE, Task, TasksApi } from '../hooks/useTasks';
import { colors, fonts } from '../theme';

function dataHoje() {
  const s = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
  return s.charAt(0).toUpperCase() + s.slice(1);
}

type RowProps = {
  task: Task;
  k: number;
  onToggle: () => void;
  onStar: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

function TaskRow({ task, k, onToggle, onStar, onEdit, onDelete }: RowProps) {
  const icon = 24 * k;
  const hit = 44 * k;
  return (
    <View style={[styles.row, task.done && styles.rowDone]}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: task.done }}
        accessibilityLabel={task.done ? 'Desmarcar tarefa' : 'Concluir tarefa'}
        onPress={onToggle}
        style={{ width: hit, height: hit, alignItems: 'center', justifyContent: 'center' }}
      >
        <View style={[styles.check, { width: 28 * k, height: 28 * k, borderRadius: 14 * k }, task.done && styles.checkOn]}>
          {task.done && <Ionicons name="checkmark" size={18 * k} color={colors.cream} />}
        </View>
      </Pressable>

      <Text style={[styles.rowText, { fontSize: 16 * k }, task.done && styles.rowTextDone]}>{task.title}</Text>

      <Pressable accessibilityLabel={task.priority ? 'Remover prioridade' : 'Marcar como prioridade'} onPress={onStar} style={[styles.iconBtn, { width: hit, height: hit }]}>
        <Ionicons name={task.priority ? 'star' : 'star-outline'} size={icon} color={task.priority ? '#E0A23A' : colors.inkSoft} />
      </Pressable>
      <Pressable accessibilityLabel="Editar tarefa" onPress={onEdit} style={[styles.iconBtn, { width: hit, height: hit }]}>
        <Ionicons name="pencil-outline" size={icon - 2} color={colors.inkSoft} />
      </Pressable>
      <Pressable accessibilityLabel="Excluir tarefa" onPress={onDelete} style={[styles.iconBtn, { width: hit, height: hit }]}>
        <Ionicons name="trash-outline" size={icon - 2} color={colors.inkSoft} />
      </Pressable>
    </View>
  );
}

export default function MeuDiaScreen({ api, routines }: { api: TasksApi; routines: RoutinesApi }) {
  const { tasks, add, edit, remove, toggleDone, togglePriority } = api;
  const insets = useSafeAreaInsets();
  const { isTablet, k } = useLayout();
  const inputRef = useRef<TextInput>(null);
  const scrollRef = useRef<ScrollView>(null);
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [notice, setNotice] = useState('');

  const total = tasks.length;
  const doneCount = tasks.filter((t) => t.done).length;
  const pct = total ? doneCount / total : 0;
  const pendingFirst = (a: Task, b: Task) => Number(a.done) - Number(b.done);
  const prios = tasks.filter((t) => t.priority).sort(pendingFirst);
  const others = tasks.filter((t) => !t.priority).sort(pendingFirst);

  const cancel = () => { setEditingId(null); setText(''); };
  const submit = () => {
    if (!text.trim()) return;
    if (editingId) edit(editingId, text); else add(text);
    setNotice('');
    cancel();
  };
  const startEdit = (t: Task) => { setEditingId(t.id); setText(t.title); setNotice(''); scrollRef.current?.scrollTo({ y: 0, animated: true }); inputRef.current?.focus(); };
  const confirmDelete = (t: Task) =>
    Alert.alert('Excluir tarefa?', `"${t.title}" será removida.`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => { remove(t.id); if (editingId === t.id) cancel(); } },
    ]);
  const onStar = (t: Task) =>
    setNotice(togglePriority(t.id) ? '' : `Você já tem ${MAX_PRIORITIES} prioridades hoje. Retire uma estrela para escolher outra.`);

  const routineProps = (key: RoutineKey) => ({
    k,
    items: routines.lists[key],
    onAdd: (title: string) => routines.add(key, title),
    onEdit: (id: string, title: string) => routines.edit(key, id, title),
    onRemove: (id: string) => routines.remove(key, id),
    onToggle: (id: string) => routines.toggle(key, id),
  });

  const renderRow = (t: Task) => (
    <TaskRow key={t.id} task={t} k={k} onToggle={() => toggleDone(t.id)} onStar={() => onStar(t)} onEdit={() => startEdit(t)} onDelete={() => confirmDelete(t)} />
  );

  return (
    <ScrollView
      ref={scrollRef}
      style={{ flex: 1, backgroundColor: '#F6DDE3' }}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      automaticallyAdjustKeyboardInsets
      contentContainerStyle={{ alignItems: 'center', paddingTop: insets.top + 24, paddingBottom: insets.bottom + 140, paddingHorizontal: 20 }}
    >
      <View style={{ width: '100%', maxWidth: isTablet ? 640 : 520 }}>
        <Text style={[styles.title, { fontSize: 32 * k }]}>Meu Dia</Text>
        <Text style={[styles.date, { fontSize: 14 * k }]}>{dataHoje()}</Text>

        {total > 0 && (
          <View style={styles.card}>
            <Text style={[styles.progressText, { fontSize: 16 * k }]}>
              {doneCount === total ? 'Tudo certo por hoje.' : `${doneCount} de ${total} concluídas`}
            </Text>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${Math.round(pct * 100)}%` as `${number}%` }]} />
            </View>
            <Text style={[styles.progressSub, { fontSize: 13 * k }]}>Um passo de cada vez.</Text>
          </View>
        )}

        <View style={[styles.card, styles.inputCard]}>
          <TextInput
            ref={inputRef}
            value={text}
            onChangeText={setText}
            onSubmitEditing={submit}
            returnKeyType="done"
            maxLength={MAX_TITLE}
            placeholder={editingId ? 'Editar tarefa…' : 'Adicionar uma tarefa…'}
            placeholderTextColor={colors.inkSoft}
            style={[styles.input, { fontSize: 16 * k }]}
          />
          {editingId && (
            <Pressable accessibilityLabel="Cancelar edição" onPress={cancel} style={[styles.iconBtn, { width: 44 * k, height: 44 * k }]}>
              <Ionicons name="close" size={24 * k} color={colors.inkSoft} />
            </Pressable>
          )}
          <Pressable accessibilityLabel={editingId ? 'Salvar edição' : 'Adicionar tarefa'} onPress={submit} style={[styles.addBtn, { width: 44 * k, height: 44 * k, borderRadius: 22 * k }]}>
            <Ionicons name={editingId ? 'checkmark' : 'add'} size={26 * k} color={colors.cream} />
          </Pressable>
        </View>

        {!!notice && <Text style={[styles.notice, { fontSize: 13 * k }]}>{notice}</Text>}

        {total === 0 ? (
          <View style={[styles.card, styles.empty]}>
            <View style={[styles.emptyBadge, { width: 64 * k, height: 64 * k, borderRadius: 32 * k }]}>
              <Ionicons name="leaf-outline" size={32 * k} color={colors.cream} />
            </View>
            <Text style={[styles.emptyTitle, { fontSize: 20 * k }]}>Seu dia está em branco</Text>
            <Text style={[styles.emptyText, { fontSize: 15 * k }]}>E está tudo bem. Que tal começar com uma coisinha só? Escreva acima e toque em +.</Text>
          </View>
        ) : (
          <>
            {prios.length > 0 && (
              <>
                <Text style={[styles.section, { fontSize: 13 * k }]}>PRIORIDADES DO DIA · {prios.length}/{MAX_PRIORITIES}</Text>
                {prios.map(renderRow)}
              </>
            )}
            {others.length > 0 && (
              <>
                <Text style={[styles.section, { fontSize: 13 * k }]}>{prios.length > 0 ? 'OUTRAS TAREFAS' : 'TAREFAS'}</Text>
                {others.map(renderRow)}
              </>
            )}
            {prios.length === 0 && <Text style={[styles.hint, { fontSize: 13 * k }]}>Toque na estrela para destacar até {MAX_PRIORITIES} prioridades.</Text>}
          </>
        )}

        <Text style={[styles.section, { fontSize: 13 * k, marginTop: 18 }]}>ROTINAS</Text>
        <RoutineSection
          title="Rotina da manhã"
          icon="sunny-outline"
          badgeColor={colors.rose}
          emptyText="Sua manhã ainda está livre. Que tal começar com um gesto pequeno, como um copo d'água?"
          {...routineProps('morning')}
        />
        <RoutineSection
          title="Rotina da noite"
          icon="moon-outline"
          badgeColor={colors.sageDeep}
          emptyText="Sua noite ainda está livre. Um respiro antes de dormir também conta."
          {...routineProps('night')}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: fonts.title, fontWeight: '700', color: colors.ink },
  date: { color: colors.inkSoft, marginTop: 2, marginBottom: 16 },
  card: { backgroundColor: colors.cream, borderRadius: 24, padding: 16, marginBottom: 12, shadowColor: '#7A3F52', shadowOpacity: 0.1, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 3 },
  progressText: { color: colors.ink, fontWeight: '700' },
  track: { height: 10, borderRadius: 5, backgroundColor: colors.roseSoft, marginTop: 10, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 5, backgroundColor: colors.sageDeep },
  progressSub: { color: colors.inkSoft, marginTop: 8 },
  inputCard: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 8, paddingRight: 8 },
  input: { flex: 1, color: colors.ink, paddingVertical: 10 },
  addBtn: { backgroundColor: colors.roseDeep, alignItems: 'center', justifyContent: 'center' },
  notice: { color: colors.roseDeep, marginBottom: 10, marginHorizontal: 6 },
  section: { color: colors.sageDeep, fontWeight: '700', letterSpacing: 1.2, marginTop: 10, marginBottom: 8, marginLeft: 6 },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.cream, borderRadius: 20, paddingLeft: 4, paddingRight: 2, marginBottom: 8 },
  rowDone: { backgroundColor: 'rgba(255,246,234,0.6)' },
  check: { borderWidth: 2, borderColor: colors.rose, alignItems: 'center', justifyContent: 'center' },
  checkOn: { backgroundColor: colors.sageDeep, borderColor: colors.sageDeep },
  rowText: { flex: 1, color: colors.ink, paddingVertical: 12, paddingHorizontal: 4 },
  rowTextDone: { color: colors.inkSoft, textDecorationLine: 'line-through' },
  iconBtn: { alignItems: 'center', justifyContent: 'center' },
  hint: { color: colors.inkSoft, marginTop: 4, marginLeft: 6 },
  empty: { alignItems: 'center', paddingVertical: 28 },
  emptyBadge: { backgroundColor: colors.sage, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { fontFamily: fonts.title, fontWeight: '700', color: colors.ink, marginTop: 14 },
  emptyText: { color: colors.inkSoft, textAlign: 'center', marginTop: 8, lineHeight: 22 },
});
