import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { useAuth } from '../contexts/AuthContext';
import useThemeColors from '../theme/useThemeColors';
import { colors as tokens, spacing, typography } from '../theme/tokens';
const LoginScreen = () => {
  const { login } = useAuth();
  const colors = useThemeColors();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    setError('');
    const success = await login(username, password);
    setLoading(false);
    if (!success) setError('Invalid credentials.');
  };

  const styles = makeStyles(colors);

  return (
    <KeyboardAvoidingView style={[styles.container]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.inner}>
        <View style={[styles.iconCircle, { backgroundColor: tokens.accentGreen }] }>
          <Icon name="user" size={40} color={tokens.text} />
        </View>
        <Text style={[styles.title, { color: colors.textPrimary }]}>FARM DRIVER APP</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>FLEET MANAGEMENT SYSTEM</Text>
        <View style={[styles.inputCard, { backgroundColor: colors.card }] }>
          <Text style={[styles.label, { color: colors.textSecondary }]}>USERNAME</Text>
          <View style={styles.inputRow}>
            <Icon name="user" size={20} color={colors.primary} style={styles.inputIcon} />
            <TextInput
              style={[styles.input, { color: colors.textPrimary, backgroundColor: tokens.inputBg, borderColor: tokens.inputBorder }]}
              placeholder="Enter username"
              placeholderTextColor={colors.textSecondary}
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
          </View>
          <Text style={[styles.label, { color: colors.textSecondary }]}>PASSWORD</Text>
          <View style={styles.inputRow}>
            <Icon name="lock" size={20} color={colors.primary} style={styles.inputIcon} />
            <TextInput
              style={[styles.input, { color: colors.textPrimary, backgroundColor: tokens.inputBg, borderColor: tokens.inputBorder }]}
              placeholder="Enter password"
              placeholderTextColor={colors.textSecondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>
          {error ? <Text style={[styles.error, { color: tokens.accentYellow }]}>{error}</Text> : null}
          <TouchableOpacity style={[styles.button, { backgroundColor: colors.primary }]} onPress={handleLogin} disabled={loading}>
            <Text style={styles.buttonText}>{loading ? 'Signing In...' : 'SIGN IN'}</Text>
          </TouchableOpacity>
        </View>
        <View style={[styles.demoCard, { backgroundColor: colors.background, borderColor: tokens.inputBorder }] }>
          <Text style={[styles.demoTitle, { color: colors.textSecondary }]}>DEMO CREDENTIALS</Text>
          <Text style={[styles.demoText, { color: colors.textPrimary }]}>Username: <Text style={[styles.demoValue, { color: colors.primary }]}>driver</Text></Text>
          <Text style={[styles.demoText, { color: colors.textPrimary }]}>Password: <Text style={[styles.demoValue, { color: colors.primary }]}>farm2024</Text></Text>
        </View>
        <Text style={[styles.footerText, { color: colors.textSecondary }]}>© 2026 Farm Company. All rights reserved.</Text>
      </View>
    </KeyboardAvoidingView>
  );
};

const makeStyles = (theme: any) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.background },
    inner: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
    iconCircle: { width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center', marginBottom: 18, shadowColor: 'rgba(0,0,0,0.12)', shadowOpacity: 0.12, shadowOffset: { width: 0, height: 6 }, shadowRadius: 12, elevation: 6 },
    title: { fontSize: 24, fontWeight: '800', letterSpacing: 1.2, marginBottom: 2, textAlign: 'center' },
    subtitle: { fontSize: 13, marginBottom: 20, textAlign: 'center', letterSpacing: 1 },
    inputCard: { width: '100%', borderRadius: 14, padding: 22, marginBottom: 18, shadowColor: 'rgba(0,0,0,0.06)', shadowOpacity: 0.06, shadowRadius: 12, elevation: 4 },
    label: { fontSize: 12, fontWeight: 'bold', marginBottom: 4, marginTop: 8 },
    inputRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
    inputIcon: { marginRight: 8 },
    input: { flex: 1, borderWidth: 1, borderRadius: 10, padding: 12, fontSize: 16 },
    button: { borderRadius: 10, paddingVertical: 14, alignItems: 'center', marginTop: 14, shadowColor: 'rgba(0,0,0,0.12)', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.18, shadowRadius: 12, elevation: 6 },
    buttonText: { color: tokens.text, fontWeight: '800', fontSize: 16, letterSpacing: 1.2 },
    error: { marginBottom: 8, textAlign: 'center' },
    demoCard: { width: '100%', borderRadius: 10, padding: 12, marginTop: 10, alignItems: 'center', borderWidth: 1 },
    demoTitle: { fontWeight: '700', marginBottom: 6, fontSize: 12, letterSpacing: 1 },
    demoText: { fontSize: 13 },
    demoValue: { fontWeight: '700' },
    footerText: { fontSize: 12, marginTop: 24, textAlign: 'center' },
  });

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6FAF7' },
  inner: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  iconCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#10b981', alignItems: 'center', justifyContent: 'center', marginBottom: 18, shadowColor: '#0b3', shadowOpacity: 0.12, shadowOffset: { width: 0, height: 6 }, shadowRadius: 12, elevation: 6 },
  title: { fontSize: 24, fontWeight: '800', color: '#111827', letterSpacing: 1.2, marginBottom: 2, textAlign: 'center' },
  subtitle: { fontSize: 13, color: '#6B7280', marginBottom: 20, textAlign: 'center', letterSpacing: 1 },
  inputCard: { width: '100%', backgroundColor: '#fff', borderRadius: 14, padding: 22, marginBottom: 18, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 12, elevation: 4 },
  label: { fontSize: 12, color: '#6B7280', fontWeight: 'bold', marginBottom: 4, marginTop: 8 },
  inputRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  inputIcon: { marginRight: 8 },
  input: { flex: 1, borderWidth: 1, borderColor: '#EEF2F6', borderRadius: 10, padding: 12, fontSize: 16, color: '#111827', backgroundColor: '#FBFDFF' },
  button: { backgroundColor: '#10b981', borderRadius: 10, paddingVertical: 14, alignItems: 'center', marginTop: 14, shadowColor: '#10b981', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.18, shadowRadius: 12, elevation: 6 },
  buttonText: { color: '#fff', fontWeight: '800', fontSize: 16, letterSpacing: 1.2 },
  error: { color: '#EF4444', marginBottom: 8, textAlign: 'center' },
  demoCard: { width: '100%', backgroundColor: '#F7F8FA', borderRadius: 10, padding: 12, marginTop: 10, alignItems: 'center', borderWidth: 1, borderColor: '#EEF2F6' },
  demoTitle: { fontWeight: '700', color: '#6B7280', marginBottom: 6, fontSize: 12, letterSpacing: 1 },
  demoText: { color: '#374151', fontSize: 13 },
  demoValue: { fontWeight: '700', color: '#10b981' },
  footerText: { color: '#9CA3AF', fontSize: 12, marginTop: 24, textAlign: 'center' },
});

export default LoginScreen;
