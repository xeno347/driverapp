import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import useThemeColors from '../theme/useThemeColors';

const vehicle = {
  id: 'TRC-2024-01',
  name: 'John Deere 8R Series Tractor',
  hours: '12,450',
  year: '2024',
  status: 'Active',
};

const tabs = ['DOCUMENTS', 'MAINTENANCE', 'FUEL LOGS'];

const VehiclesScreen = () => {
  const [activeTab, setActiveTab] = useState('DOCUMENTS');
  const colors = useThemeColors();
  const styles = makeStyles(colors);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.headerRow}>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>VEHICLE INFO</Text>
      </View>
      <Text style={[styles.subHeader, { color: colors.textSecondary }]}>FLEET MANAGEMENT</Text>
      <View style={[styles.vehicleCard, { backgroundColor: colors.card }]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
          <Icon name="truck" size={32} color={colors.primary} style={{ marginRight: 12 }} />
          <View>
            <Text style={[styles.vehicleId, { color: colors.textPrimary }]}>{vehicle.id}</Text>
            <Text style={[styles.vehicleName, { color: colors.textSecondary }]}>{vehicle.name}</Text>
          </View>
        </View>
        <View style={styles.vehicleStatsRow}>
          <View style={styles.vehicleStat}>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>HOURS</Text>
            <Text style={[styles.statValue, { color: colors.textPrimary }]}>{vehicle.hours}</Text>
          </View>
          <View style={styles.vehicleStat}>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>YEAR</Text>
            <Text style={[styles.statValue, { color: colors.textPrimary }]}>{vehicle.year}</Text>
          </View>
          <View style={styles.vehicleStat}>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>STATUS</Text>
            <Text style={[styles.statValue, { color: colors.primary }]}>{vehicle.status}</Text>
          </View>
        </View>
      </View>
      <View style={styles.tabRow}>
        {tabs.map(tab => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tabButton,
              { backgroundColor: colors.card, borderColor: 'transparent' },
              activeTab === tab && { backgroundColor: colors.primary, borderColor: colors.primary },
            ]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive, { color: activeTab === tab ? '#fff' : colors.textSecondary }]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 32 }}>
        {activeTab === 'DOCUMENTS' && (
          <View style={[styles.sectionCard, { backgroundColor: colors.card }]}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>REGISTRATION CERTIFICATE (RC)</Text>
            <Text style={[styles.sectionMeta, { color: colors.textSecondary }]}>Expires: 2027-03-15   <Text style={{ color: colors.success }}>VALID</Text></Text>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>INSURANCE CERTIFICATE</Text>
            <Text style={[styles.sectionMeta, { color: colors.textSecondary }]}>Expires: 2026-12-31   <Text style={{ color: colors.success }}>VALID</Text></Text>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>POLLUTION UNDER CONTROL (PUC)</Text>
            <Text style={[styles.sectionMeta, { color: colors.textSecondary }]}>Expires: 2026-04-20   <Text style={{ color: colors.warning }}>EXPIRING SOON</Text></Text>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>FITNESS CERTIFICATE</Text>
            <Text style={[styles.sectionMeta, { color: colors.textSecondary }]}>Expires: 2026-12-31   <Text style={{ color: colors.success }}>VALID</Text></Text>
          </View>
        )}
        {activeTab === 'MAINTENANCE' && (
          <View style={[styles.sectionCard, { backgroundColor: colors.card }]}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>OIL CHANGE</Text>
            <Text style={[styles.sectionMeta, { color: colors.textSecondary }]}>2026-01-20   <Text style={{ color: colors.success }}>COMPLETED</Text></Text>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>TIRE ROTATION</Text>
            <Text style={[styles.sectionMeta, { color: colors.textSecondary }]}>2026-01-15   <Text style={{ color: colors.success }}>COMPLETED</Text></Text>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>GENERAL SERVICE</Text>
            <Text style={[styles.sectionMeta, { color: colors.textSecondary }]}>2026-02-01   <Text style={{ color: colors.info }}>SCHEDULED</Text></Text>
          </View>
        )}
        {activeTab === 'FUEL LOGS' && (
          <View style={[styles.sectionCard, { backgroundColor: colors.card }]}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>FUEL REFILL</Text>
            <Text style={[styles.sectionMeta, { color: colors.textSecondary }]}>2026-01-26   150L   ₹13,500</Text>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>FUEL REFILL</Text>
            <Text style={[styles.sectionMeta, { color: colors.textSecondary }]}>2026-01-20   180L   ₹15,000</Text>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>TOTAL FUEL COST (THIS MONTH)</Text>
            <Text style={[styles.sectionMeta, { color: colors.warning, fontWeight: 'bold', fontSize: 18 }]}>₹59,400</Text>
            <Text style={[styles.sectionMeta, { color: colors.textSecondary }]}>660 liters consumed</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const makeStyles = (colors: any) =>
  StyleSheet.create({
    container: { flex: 1, paddingTop: 24 },
    headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, marginBottom: 2 },
    headerTitle: { fontSize: 20, fontWeight: 'bold', letterSpacing: 1 },
    subHeader: { fontSize: 13, fontWeight: '700', marginLeft: 24, marginBottom: 12 },
    vehicleCard: { borderRadius: 14, marginHorizontal: 24, marginBottom: 18, padding: 18 },
    vehicleId: { fontWeight: '800', fontSize: 15 },
    vehicleName: { fontSize: 13, maxWidth: '78%' },
    vehicleStatsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
    vehicleStat: { alignItems: 'center', flex: 1 },
    statLabel: { fontSize: 12, fontWeight: 'bold' },
    statValue: { fontWeight: 'bold', fontSize: 15 },
    tabRow: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 24, marginBottom: 12 },
    tabButton: { flex: 1, borderRadius: 10, paddingVertical: 10, alignItems: 'center', marginHorizontal: 6, borderWidth: 1 },
    tabButtonActive: {},
    tabText: { fontWeight: '700', fontSize: 13 },
    tabTextActive: { color: '#fff' },
    sectionCard: { borderRadius: 14, marginHorizontal: 24, marginBottom: 14, padding: 18 },
    sectionTitle: { fontWeight: 'bold', fontSize: 15, marginBottom: 2 },
    sectionMeta: { fontSize: 13, marginBottom: 8 },
  });

export default VehiclesScreen;
