
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import tokens from '../theme/tokens';
import useThemeColors from '../theme/useThemeColors';
import Icon from 'react-native-vector-icons/Feather';
import RequestModal from '../components/RequestModal';

const tasks = [
  { id: 1, title: 'FIELD PLOWING - NORTH SECTION', status: 'in progress', priority: 'high', location: 'North Field A', field: 'FLD-A01', time: '08:00 - 12:00', vehicle: 'TRC-2024-01', color: '#0b1220', details: 'Ploughing for wheat sowing. Use tractor TRC-2024-01.' },
  { id: 2, title: 'WHEAT HARVESTING', status: 'pending', priority: 'medium', location: 'East Field B', field: 'FLD-B03', time: '13:00 - 17:00', vehicle: 'HRV-2024-02', color: '#0f1724', details: 'Harvest wheat in field B03. Use harvester HRV-2024-02.' },
  { id: 3, title: 'TRANSPORT TO STORAGE', status: 'pending', priority: 'low', location: 'Main Warehouse', field: 'WHS-001', time: '17:30 - 18:30', vehicle: 'TIP-2024-03', color: '#0f1724', details: 'Transport harvested wheat to warehouse WHS-001.' },
];

const TasksScreen = () => {
  const [modalTask, setModalTask] = useState<any>(null);
  const theme = useThemeColors();
  const styles = makeStyles(theme, tokens);

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>TASK MANAGER</Text>
        <Text style={styles.headerDate}>DATE Jan 26, 2026</Text>
      </View>
      <Text style={styles.subHeader}>TODAY'S SCHEDULE</Text>
      <View style={styles.farmOverview}>
        {/* Demo farm overview with status dots */}
        <View style={styles.farmDotRow}>
          <View style={[styles.farmDot, { backgroundColor: '#3b82f6' }]} />
          <View style={[styles.farmDot, { backgroundColor: '#18181B' }]} />
          <View style={[styles.farmDot, { backgroundColor: '#10b981' }]} />
        </View>
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 32 }}>
        {tasks.map((task) => (
          <TouchableOpacity key={task.id} style={[styles.taskCard, { backgroundColor: task.color }]} onPress={() => setModalTask(task)}>
            <View style={styles.taskLeftIndicator} />
            <View style={styles.taskContent}>
              <View style={styles.taskTopRow}>
                <Text style={styles.taskTitle}>{task.title}</Text>
                  <View style={[styles.priorityBadge, task.priority === 'high' ? styles.priorityHigh : task.priority === 'medium' ? styles.priorityMedium : styles.priorityLow]}>
                  <Text style={styles.priorityText}>{task.priority.toUpperCase()}</Text>
                </View>
              </View>
              <View style={styles.metaRow}>
                <Icon name="map-pin" size={14} color={theme.textSecondary} />
                <Text style={styles.taskMeta}>{task.location} • {task.field}</Text>
              </View>
              <View style={styles.metaRow}>
                <Icon name="clock" size={14} color={theme.textSecondary} />
                <Text style={styles.taskMeta}>{task.time} • {task.vehicle}</Text>
              </View>
              <View style={styles.taskBottomRow}>
                <Text style={[styles.taskStatus, { color: task.status === 'in progress' ? theme.info : theme.textSecondary }]}>{task.status.toUpperCase()}</Text>
                <View style={styles.actionButtons}>
                  <TouchableOpacity style={styles.smallButton} onPress={() => setModalTask(task)}>
                    <Text style={styles.smallButtonText}>DETAILS</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={[styles.smallButton, styles.startButton]}>
                    <Text style={[styles.smallButtonText, { color: '#fff' }]}>START</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <RequestModal visible={!!modalTask} onClose={() => setModalTask(null)} title={modalTask ? 'Task Details' : ''}>
        {modalTask && (
          <View>
            <View style={styles.detailHeader}>
              <View style={styles.detailIcon}><Icon name="truck" size={18} color="#fff" /></View>
              <View style={{ flex: 1, marginLeft: 8 }}>
                <Text style={styles.detailTitle}>{modalTask.title}</Text>
                <Text style={styles.detailSub}>{'TSK-00' + modalTask.id}</Text>
              </View>
            </View>

            <View style={styles.row}><Text style={styles.rowLabel}>LOCATION</Text><Text style={styles.rowValue}>{modalTask.location}</Text></View>
            <View style={styles.row}><Text style={styles.rowLabel}>FIELD ID</Text><Text style={styles.rowValue}>{modalTask.field}</Text></View>
            <View style={styles.row}><Text style={styles.rowLabel}>TIME</Text><Text style={styles.rowValue}>{modalTask.time}</Text></View>
            <View style={styles.row}><Text style={styles.rowLabel}>VEHICLE</Text><Text style={styles.rowValue}>{modalTask.vehicle}</Text></View>
            <View style={styles.row}><Text style={styles.rowLabel}>STATUS</Text><Text style={[styles.rowValue, { color: modalTask.status === 'in progress' ? theme.info : theme.textSecondary }]}>{modalTask.status.toUpperCase()}</Text></View>
            <View style={styles.row}><Text style={styles.rowLabel}>PRIORITY</Text><View style={{ flexDirection: 'row', alignItems: 'center' }}><View style={[styles.priorityDot, modalTask.priority === 'high' ? { backgroundColor: tokens.colors.accentYellow } : modalTask.priority === 'medium' ? { backgroundColor: tokens.colors.accentYellow } : { backgroundColor: tokens.colors.accentGreen }]} /><Text style={styles.rowValueSmall}>{modalTask.priority.charAt(0).toUpperCase() + modalTask.priority.slice(1)}</Text></View></View>

            <Text style={[styles.fieldLabel, { marginTop: 10 }]}>INSTRUCTIONS</Text>
            <View style={styles.instructionsBox}><Text style={{ color: theme.textPrimary }}>{modalTask.details}</Text></View>

            <TouchableOpacity style={[styles.completeButton, { backgroundColor: theme.primary }]}><Text style={styles.completeButtonText}>COMPLETE TASK</Text></TouchableOpacity>
          </View>
        )}
      </RequestModal>
    </View>
  );
};

const makeStyles = (theme: any, tk: any) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: tk.colors.bg, paddingTop: 24 },
    headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, marginBottom: 2 },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: theme.textPrimary, letterSpacing: 1 },
    headerDate: { color: theme.textSecondary, fontSize: 13, fontWeight: 'bold' },
    subHeader: { color: theme.textSecondary, fontSize: 13, fontWeight: 'bold', marginLeft: 24, marginBottom: 10 },
    farmOverview: { backgroundColor: tk.colors.cardBg, borderRadius: 12, marginHorizontal: 24, marginBottom: 18, padding: 16 },
    farmDotRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    farmDot: { width: 18, height: 18, borderRadius: 9, marginHorizontal: 8 },
    taskCard: { borderRadius: 14, padding: 18, marginHorizontal: 24, marginBottom: 14, elevation: 1 },
    taskLeftIndicator: { width: 6, borderTopLeftRadius: 12, borderBottomLeftRadius: 12, backgroundColor: tk.colors.accentGreen, marginRight: 12 },
    taskContent: { flex: 1 },
    taskTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    taskTitle: { color: tk.colors.text, fontWeight: 'bold', fontSize: 15, letterSpacing: 0.6, marginBottom: 8, flex: 1 },
    priorityBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
    priorityText: { color: '#111827', fontWeight: 'bold', fontSize: 11 },
    priorityHigh: { backgroundColor: tk.colors.accentYellow },
    priorityMedium: { backgroundColor: tk.colors.accentYellow },
    priorityLow: { backgroundColor: tk.colors.accentGreen },
    metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
    taskMeta: { color: theme.textSecondary, fontSize: 12, marginLeft: 8 },
    taskBottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
    taskStatus: { fontWeight: 'bold', fontSize: 12 },
    actionButtons: { flexDirection: 'row', alignItems: 'center' },
    smallButton: { backgroundColor: tk.colors.cardBg, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, marginLeft: 8 },
    smallButtonText: { color: tk.colors.muted, fontWeight: 'bold', fontSize: 12 },
    startButton: { backgroundColor: tk.colors.accentGreen },
    detailHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
    detailIcon: { width: 44, height: 44, borderRadius: 10, backgroundColor: '#0b1220', alignItems: 'center', justifyContent: 'center' },
    detailTitle: { color: tk.colors.text, fontWeight: '800', fontSize: 14 },
    detailSub: { color: theme.textSecondary, fontSize: 12, marginTop: 4 },
    row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8, alignItems: 'center' },
    rowLabel: { color: '#9ca3af', fontSize: 11, fontWeight: '700' },
    rowValue: { color: tk.colors.text, fontWeight: '700' },
    rowValueSmall: { color: tk.colors.text, marginLeft: 8 },
    priorityDot: { width: 10, height: 10, borderRadius: 6, marginRight: 8 },
    instructionsBox: { backgroundColor: tk.colors.inputBg, borderRadius: 8, padding: 10, marginTop: 8, borderWidth: 1, borderColor: tk.colors.inputBorder },
    completeButton: { marginTop: 12, paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
    completeButtonText: { color: tk.colors.text, fontWeight: '800' },
  });

export default TasksScreen;
