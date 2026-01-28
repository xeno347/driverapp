import React, { useState } from 'react';
import { View, Text, StyleSheet, ImageBackground, TextInput } from 'react-native';
import useThemeColors from '../theme/useThemeColors';
import { useApp } from '../contexts/AppContext';
import MapViewWrapper from '../components/MapViewWrapper';

const HomeScreen = () => {
  const colors = useThemeColors();
  const { isCheckedIn } = useApp();
  const [engineHours, setEngineHours] = useState('');
  const [fuelRequest, setFuelRequest] = useState('');
  const [engineLocked, setEngineLocked] = useState(false);

  const styles = makeStyles(colors);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}> 
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>DRIVER CONTROL</Text>
        <Text style={[styles.subTitle, { color: colors.textSecondary }]}>SYSTEM STANDBY</Text>
        <Text style={[styles.shiftText, { color: colors.textSecondary }]}>SHIFT <Text style={{ color: colors.textSecondary, fontWeight: '700' }}>Morning</Text></Text>
      </View>

      <View style={[styles.vehicleCard, { backgroundColor: colors.card }]}>
        <ImageBackground source={require('../assets/tractor.png')} style={styles.vehicleBg} imageStyle={{ borderRadius: 16 }}>
          <View style={[styles.vehicleOverlay, { backgroundColor: 'rgba(0,0,0,0.28)' }]} />
          <View style={styles.vehicleInfoRow}>
            <View style={[styles.vehicleIdPill, { backgroundColor: colors.background }]}> 
              <Text style={[styles.vehicleIdText, { color: colors.textPrimary }]}>TRC-2024-01</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: colors.background, borderColor: colors.border }]}/>
          </View>
          <View style={styles.vehicleBottom}>
            <Text style={[styles.vehicleStatus, { color: '#fff' }]}>READY TO START</Text>
          </View>
        </ImageBackground>
      </View>

      {!isCheckedIn && (
        <View style={{ flex: 1 }} />
      )}

      {isCheckedIn && (
        <View style={[styles.actionCard, { backgroundColor: colors.card }]}> 
          <MapViewWrapper />
        </View>
      )}
    </View>
  );
};


const makeStyles = (colors: any) =>
  StyleSheet.create({
    container: { flex: 1, paddingTop: 20 },
    header: { marginTop: 8, marginBottom: 12, paddingHorizontal: 24 },
    headerTitle: { fontSize: 22, fontWeight: '900', letterSpacing: 1, textTransform: 'uppercase' },
    subTitle: { fontSize: 12, fontWeight: '700', marginTop: 4 },
    shiftText: { position: 'absolute', right: 24, top: 8, fontSize: 13, fontWeight: '600' },
    vehicleCard: { marginHorizontal: 24, marginBottom: 18, borderRadius: 16, overflow: 'hidden', elevation: 6 },
    vehicleBg: { width: '100%', height: 220, justifyContent: 'flex-end' },
    vehicleOverlay: { ...StyleSheet.absoluteFillObject, borderRadius: 16 },
    vehicleInfoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14, zIndex: 2 },
    vehicleIdPill: { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start' },
    vehicleIdText: { fontWeight: '800', fontSize: 12 },
    statusBadge: { width: 12, height: 12, borderRadius: 6, borderWidth: 1, marginLeft: 8 },
    vehicleBottom: { padding: 16, paddingBottom: 22 },
    vehicleStatus: { fontWeight: '900', fontSize: 24, letterSpacing: 1 },
    actionCard: { marginHorizontal: 24, marginTop: 8, borderRadius: 16, padding: 18, elevation: 1 },
  });

export default HomeScreen;
