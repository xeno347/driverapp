
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import tokens from '../theme/tokens';
import useThemeColors from '../theme/useThemeColors';
import Icon from 'react-native-vector-icons/Feather';
import RequestModal from '../components/RequestModal';

const RequestsScreen = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [requests, setRequests] = useState<any[]>([
    { id: 1, type: 'fuel', status: 'pending', amount: 200, color: '#1e293b' },
    { id: 2, type: 'logistics', status: 'approved', name: 'Spare Parts Delivery', note: 'Oil filter, air filter, and drive belt needed', location: 'East Field B', date: '2026-01-26', time: '16:30', color: '#6d28d9' },
    { id: 3, type: 'fuel', status: 'done', amount: 150, color: '#059669' },
  ]);

  const theme = useThemeColors();

  // form state for new request
  const [requestType, setRequestType] = useState<'fuel'|'logistics'>('fuel');
  const [fuelAmount, setFuelAmount] = useState('');
  const [reqName, setReqName] = useState('');
  const [note, setNote] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const submitRequest = () => {
    const newReq: any = {
      id: Date.now(),
      type: requestType,
      status: 'pending',
      color: requestType === 'fuel' ? '#1e293b' : '#6d28d9',
    };
    if (requestType === 'fuel') {
      newReq.amount = fuelAmount ? parseInt(fuelAmount, 10) : 0;
      newReq.name = 'Fuel Request';
    } else {
      newReq.name = reqName || 'Logistics Request';
      newReq.note = note;
      newReq.location = location;
      newReq.date = date;
      newReq.time = time;
    }
    setRequests(prev => [newReq, ...prev]);
    // reset
    setFuelAmount(''); setReqName(''); setNote(''); setLocation(''); setDate(''); setTime('');
    setShowModal(false);
  };
  const styles = makeStyles(theme, tokens);

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.headerTitle}>REQUESTS</Text>
          <Text style={styles.subHeader}>SERVICE & LOGISTICS</Text>
        </View>
        <TouchableOpacity style={styles.newButton} onPress={() => setShowModal(true)}>
          <Text style={styles.newButtonText}>+ NEW</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.statusRow}>
        <View style={[styles.statusCard, { backgroundColor: tokens.colors.cardAlt }]}> <Text style={styles.statusLabel}>PENDING</Text><Text style={styles.statusValue}>1</Text></View>
        <View style={[styles.statusCard, { backgroundColor: tokens.colors.cardBg }]}> <Text style={styles.statusLabel}>APPROVED</Text><Text style={styles.statusValue}>1</Text></View>
        <View style={[styles.statusCard, { backgroundColor: tokens.colors.successGreen }]}> <Text style={styles.statusLabel}>DONE</Text><Text style={styles.statusValue}>1</Text></View>
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 32 }}>
        {requests.map((req, i) => (
          <View key={req.id} style={[styles.requestCard, { backgroundColor: req.color }] }>
            <View style={styles.requestTopRow}>
              <View style={styles.iconCircle}><Icon name={req.type === 'fuel' ? 'droplet' : 'package'} size={18} color={tokens.colors.text} /></View>
              <Text style={styles.requestType}>{req.type === 'fuel' ? 'FUEL REQUEST' : 'SPARE PARTS DELIVERY'}</Text>
              <Text style={styles.requestStatus}>{req.status.toUpperCase()}</Text>
            </View>
            {req.type === 'fuel' ? (
              <Text style={styles.requestAmount}>{req.amount}L</Text>
            ) : (
              <View style={{ marginTop: 6 }}>
                <Text style={styles.requestNote}>{req.note}</Text>
                <Text style={styles.requestMeta}>{req.location}   {req.date}  {req.time}</Text>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
      <RequestModal visible={showModal} onClose={() => setShowModal(false)} title="New Request">
        <View style={{ marginTop: 8 }}>
          <Text style={styles.fieldLabel}>REQUEST TYPE</Text>
          <View style={{ flexDirection: 'row', marginTop: 8 }}>
            <TouchableOpacity onPress={() => setRequestType('fuel')} style={[styles.typeButton, requestType === 'fuel' ? styles.typeSelectedFuel : null]}>
              <Icon name="droplet" size={18} color={requestType === 'fuel' ? '#000' : tokens.colors.text} />
              <Text style={[styles.typeText, requestType === 'fuel' ? styles.typeTextSelected : null]}>FUEL</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setRequestType('logistics')} style={[styles.typeButton, requestType === 'logistics' ? styles.typeSelectedLogistics : null]}>
              <Icon name="box" size={18} color={tokens.colors.text} />
              <Text style={[styles.typeText, requestType === 'logistics' ? styles.typeTextSelected : null]}>LOGISTICS</Text>
            </TouchableOpacity>
          </View>

          {requestType === 'fuel' ? (
            <>
              <Text style={styles.fieldLabel}>FUEL AMOUNT (L)</Text>
              <TextInput value={fuelAmount} onChangeText={setFuelAmount} placeholder="e.g., 150" placeholderTextColor="#9ca3af" style={styles.input} keyboardType="numeric" />
            </>
          ) : (
            <>
              <Text style={styles.fieldLabel}>REQUEST NAME</Text>
              <TextInput value={reqName} onChangeText={setReqName} placeholder="e.g., Spare Parts Delivery" placeholderTextColor="#9ca3af" style={styles.input} />
              <Text style={styles.fieldLabel}>NOTE</Text>
              <TextInput value={note} onChangeText={setNote} placeholder="Add any additional details..." placeholderTextColor="#9ca3af" style={[styles.input, { height: 84 }]} multiline />
              <Text style={styles.fieldLabel}>LOCATION</Text>
              <TextInput value={location} onChangeText={setLocation} placeholder="e.g., North Field A" placeholderTextColor="#9ca3af" style={styles.input} />
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <View style={{ flex: 1, marginRight: 8 }}>
                  <Text style={styles.fieldLabel}>DATE</Text>
                  <TextInput value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" placeholderTextColor="#9ca3af" style={styles.input} />
                </View>
                <View style={{ flex: 1, marginLeft: 8 }}>
                  <Text style={styles.fieldLabel}>TIME</Text>
                  <TextInput value={time} onChangeText={setTime} placeholder="HH:MM" placeholderTextColor="#9ca3af" style={styles.input} />
                </View>
              </View>
            </>
          )}

          <View style={{ flexDirection: 'row', marginTop: 18 }}>
            <TouchableOpacity onPress={() => setShowModal(false)} style={styles.cancelButton}><Text style={styles.cancelText}>CANCEL</Text></TouchableOpacity>
            <TouchableOpacity onPress={submitRequest} style={styles.submitButton}><Text style={styles.submitText}>SUBMIT REQUEST</Text></TouchableOpacity>
          </View>
        </View>
      </RequestModal>
    </View>
  );
};

const makeStyles = (theme: any, tk: any) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: tk.colors.bg, paddingTop: 24, paddingHorizontal: 0 },
    headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, marginBottom: 2 },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: theme.textPrimary, letterSpacing: 1 },
    newButton: { backgroundColor: tk.colors.accentGreen, borderRadius: 8, paddingHorizontal: 18, paddingVertical: 8 },
    newButtonText: { color: tk.colors.text, fontWeight: 'bold', fontSize: 15 },
    subHeader: { color: theme.textSecondary, fontSize: 13, fontWeight: 'bold', marginLeft: 24, marginBottom: 10 },
    statusRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 18, paddingHorizontal: 24 },
    statusCard: { flex: 1, borderRadius: 10, marginHorizontal: 4, paddingVertical: 12, alignItems: 'center', justifyContent: 'center' },
    statusLabel: { color: theme.textSecondary, fontSize: 12, fontWeight: 'bold', marginBottom: 2 },
    statusValue: { color: tk.colors.text, fontWeight: 'bold', fontSize: 16 },
    requestCard: { borderRadius: 14, padding: 16, marginHorizontal: 24, marginBottom: 14, elevation: 2 },
    requestTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    iconCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
    requestType: { color: tk.colors.text, fontWeight: '700', fontSize: 15, letterSpacing: 0.6, flex: 1, marginLeft: 10 },
    requestStatus: { color: tk.colors.text, fontWeight: '800', fontSize: 12 },
    requestAmount: { color: tk.colors.accentYellow, fontWeight: '800', fontSize: 20, marginTop: 8 },
    requestNote: { color: tk.colors.text, fontSize: 14, marginBottom: 2 },
    requestMeta: { color: theme.textSecondary, fontSize: 12 },
    fieldLabel: { color: theme.textSecondary, fontSize: 11, fontWeight: '700', marginTop: 6 },
    typeButton: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 10, marginRight: 10, backgroundColor: 'rgba(255,255,255,0.04)' },
    typeSelectedFuel: { backgroundColor: tk.colors.accentYellow, },
    typeSelectedLogistics: { backgroundColor: tk.colors.accentPurple },
    typeText: { color: tk.colors.text, fontWeight: '700', marginLeft: 8 },
    typeTextSelected: { color: '#000' },
    input: { backgroundColor: tk.colors.inputBg, borderRadius: 6, paddingHorizontal: 12, paddingVertical: 10, color: tk.colors.text, marginTop: 6, borderWidth: 1, borderColor: tk.colors.inputBorder },
    cancelButton: { flex: 1, backgroundColor: 'rgba(255,255,255,0.06)', paddingVertical: 12, marginRight: 8, borderRadius: 8, alignItems: 'center' },
    submitButton: { flex: 1, backgroundColor: tk.colors.accentGreen, paddingVertical: 12, marginLeft: 8, borderRadius: 8, alignItems: 'center' },
    cancelText: { color: '#d1d5db', fontWeight: '700' },
    submitText: { color: tk.colors.text, fontWeight: '800' },
  });

export default RequestsScreen;
