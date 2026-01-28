import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import useThemeColors from '../theme/useThemeColors';

const user = {
  name: 'Amit Sharma',
  role: 'Farm Driver',
  phone: '+91 98765 43210',
  email: 'amit.sharma@farmapp.com',
  avatar: null, // Placeholder for avatar image
};

const ProfileScreen = () => {
  const colors = useThemeColors();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}> 
      <View style={styles.headerRow}>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>PROFILE</Text>
      </View>
      <View style={styles.avatarContainer}>
        <View style={[styles.avatarCircle, { backgroundColor: colors.card }] }>
          {user.avatar ? (
            <Image source={{ uri: user.avatar }} style={styles.avatarImg} />
          ) : (
            <Icon name="user" size={48} color={colors.primary} />
          )}
        </View>
        <Text style={[styles.userName, { color: colors.textPrimary }]}>{user.name}</Text>
        <Text style={[styles.userRole, { color: colors.textSecondary }]}>{user.role}</Text>
      </View>
      <View style={[styles.infoCard, { backgroundColor: colors.card }] }>
        <Icon name="phone" size={20} color={colors.primary} style={{ marginRight: 12 }} />
        <Text style={[styles.infoText, { color: colors.textPrimary }]}>{user.phone}</Text>
      </View>
      <View style={[styles.infoCard, { backgroundColor: colors.card }] }>
        <Icon name="mail" size={20} color={colors.primary} style={{ marginRight: 12 }} />
        <Text style={[styles.infoText, { color: colors.textPrimary }]}>{user.email}</Text>
      </View>
      <View style={styles.sectionHeader}><Text style={[styles.sectionHeaderText, { color: colors.textSecondary }]}>SETTINGS</Text></View>
      <TouchableOpacity style={[styles.actionCard, { backgroundColor: colors.card }] }>
        <Icon name="lock" size={20} color={colors.textSecondary} style={{ marginRight: 12 }} />
        <Text style={[styles.actionText, { color: colors.textPrimary }]}>Change Password</Text>
        <Icon name="chevron-right" size={20} color={colors.textSecondary} style={{ marginLeft: 'auto' }} />
      </TouchableOpacity>
      <TouchableOpacity style={[styles.actionCard, { backgroundColor: colors.card }] }>
        <Icon name="bell" size={20} color={colors.textSecondary} style={{ marginRight: 12 }} />
        <Text style={[styles.actionText, { color: colors.textPrimary }]}>Notifications</Text>
        <Icon name="chevron-right" size={20} color={colors.textSecondary} style={{ marginLeft: 'auto' }} />
      </TouchableOpacity>
      <TouchableOpacity style={[styles.actionCard, { marginTop: 24, backgroundColor: '#ef4444' }]}> 
        <Icon name="log-out" size={20} color="#fff" style={{ marginRight: 12 }} />
        <Text style={[styles.actionText, { color: '#fff' }]}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#18181B', paddingTop: 24 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, marginBottom: 2 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff', letterSpacing: 1 },
  avatarContainer: { alignItems: 'center', marginTop: 18, marginBottom: 16 },
  avatarCircle: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#23232a', alignItems: 'center', justifyContent: 'center', marginBottom: 10, borderWidth: 2, borderColor: '#111827' },
  avatarImg: { width: 96, height: 96, borderRadius: 48 },
  userName: { color: '#fff', fontWeight: '800', fontSize: 20, marginTop: 6 },
  userRole: { color: '#a1a1aa', fontSize: 14, marginBottom: 6 },
  infoCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#23232a', borderRadius: 12, marginHorizontal: 24, marginBottom: 10, padding: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.02)' },
  infoText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  sectionHeader: { marginTop: 18, marginBottom: 6, marginLeft: 24 },
  sectionHeaderText: { color: '#a1a1aa', fontWeight: 'bold', fontSize: 13 },
  actionCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#23232a', borderRadius: 12, marginHorizontal: 24, marginBottom: 10, padding: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.02)' },
  actionText: { color: '#fff', fontSize: 15, fontWeight: '700' },
});

export default ProfileScreen;
