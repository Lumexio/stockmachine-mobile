import React, { useState } from 'react';
import { View, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, Modal, Alert } from 'react-native';
import { Text, TextInput } from '@/components/AppText';
import { useTranslation } from 'react-i18next';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '@navigation/AppNavigator';
import { SESSION_ENDED, useAuthStore } from '@store/auth-store';
import { useSyncStore } from '@store/sync-store';
import { NAV_KEYS } from '@constants/nav-keys';
import { apiClient } from '@api/axios-client';
import * as FileSystem from 'expo-file-system';
import { LegalConsent } from '../components/LegalConsent';

type Props = NativeStackScreenProps<
  AuthStackParamList,
  typeof NAV_KEYS.REGISTER
>;

export function RegisterScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const register = useAuthStore((s) => s.register);
  const pendingInviteCode = useAuthStore((s) => s.pendingInviteCode);
  const setPendingInviteCode = useAuthStore((s) => s.setPendingInviteCode);
  
  const [accountType, setAccountType] = useState<'individual' | 'organization'>(
    'individual',
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [orgName, setOrgName] = useState('');
  const [orgNameError, setOrgNameError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [inviteModalVisible, setInviteModalVisible] = useState(false);
  const [inviteCodeInput, setInviteCodeInput] = useState('');
  const [verifyingInvite, setVerifyingInvite] = useState(false);
  const [inviteMsg, setInviteMsg] = useState('');

  const [conflictModalVisible, setConflictModalVisible] = useState(false);
  const [exportingBackup, setExportingBackup] = useState(false);

  const handleVerifyInvite = async () => {
    if (!inviteCodeInput) return;
    setVerifyingInvite(true);
    try {
      const res = await apiClient.get(`/invitations/${inviteCodeInput}`);
      if (res.data?.data?.organization_name) {
        setPendingInviteCode(inviteCodeInput);
        setInviteMsg(t('invite.invitedTo', { org: res.data.data.organization_name }));
        if (res.data.data.email) {
          setEmail(res.data.data.email);
        }
        // Force individual visually because they join an org anyway
        setAccountType('individual');
        setTimeout(() => setInviteModalVisible(false), 2000);
      }
    } catch (e: any) {
      Alert.alert(t('common.error'), e?.response?.data?.message || t('invite.invalid'));
    } finally {
      setVerifyingInvite(false);
    }
  };

  const handleRegister = async () => {
    setError(null);
    setOrgNameError(null);
    if (accountType === 'organization' && !orgName.trim()) {
      setOrgNameError(t('forms.validation.required'));
      return;
    }
    const syncQueue = useSyncStore.getState().queue;
    if (syncQueue && syncQueue.length > 0) {
      setConflictModalVisible(true);
      return;
    }
    proceedWithRegister();
  };

  const proceedWithRegister = async () => {
    setConflictModalVisible(false);
    setLoading(true);
    try {
      useSyncStore.setState({ queue: [] });
      await register({
        name,
        email,
        password,
        ...(accountType === 'organization' && orgName.trim()
          ? { org_name: orgName.trim() }
          : {}),
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : '';
      setError(message === SESSION_ENDED ? t('auth.sessionExpired') : message || t('auth.error'));
    } finally {
      setLoading(false);
    }
  };

  const exportBackup = async () => {
    setExportingBackup(true);
    try {
      const syncQueue = useSyncStore.getState().queue;
      // ponytail: Exporting as JSON to documentDirectory without OS share sheet. Upgrade path: install expo-sharing and xlsx for proper Excel backups.
      // @ts-ignore
      const fileUri = `${FileSystem.documentDirectory}offline_backup.json`;
      await FileSystem.writeAsStringAsync(fileUri, JSON.stringify(syncQueue));
      Alert.alert(t('messages.success.exported'), t('offlineData.exported', { path: fileUri }));
    } catch (e) {
      Alert.alert(t('common.error'), t('messages.error.export'));
    } finally {
      setExportingBackup(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-theme-card"
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="px-6">
          <Text className="text-3xl font-bold text-center mb-2 text-theme-error">
            STOCKMACHINE
          </Text>
          <Text className="text-sm text-theme-textSecondary text-center mb-6">
            {t('auth.accountType')}
          </Text>

          {/* Account type selector */}
          <View className="flex-row mb-6" style={{ gap: 12 }}>
            <TouchableOpacity
              onPress={() => setAccountType('individual')}
              className={`flex-1 rounded-xl p-4 items-center ${
                accountType === 'individual'
                  ? 'border-theme-error border-2 bg-primary-tint'
                  : 'border-theme-border border bg-theme-card'
              }`}
              testID="account-type-individual"
            >
              <Text className="text-2xl mb-1">👤</Text>
              <Text
                className={`font-semibold text-sm ${
                  accountType === 'individual'
                    ? 'text-theme-error'
                    : 'text-theme-text'
                }`}
              >
                {t('auth.individual')}
              </Text>
              <Text className="text-xs text-theme-textSecondary text-center mt-1">
                {t('auth.individualDesc')}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setAccountType('organization')}
              className={`flex-1 rounded-xl p-4 items-center ${
                accountType === 'organization'
                  ? 'border-theme-error border-2 bg-primary-tint'
                  : 'border-theme-border border bg-theme-card'
              }`}
              testID="account-type-organization"
            >
              <Text className="text-2xl mb-1">🏢</Text>
              <Text
                className={`font-semibold text-sm ${
                  accountType === 'organization'
                    ? 'text-theme-error'
                    : 'text-theme-text'
                }`}
              >
                {t('auth.organization')}
              </Text>
              <Text className="text-xs text-theme-textSecondary text-center mt-1">
                {t('auth.orgDesc')}
              </Text>
            </TouchableOpacity>
          </View>

          {error !== null && (
            <View className="mb-4 p-3 bg-primary-tint rounded-lg border border-theme-error">
              <Text className="text-theme-error text-sm">{error}</Text>
            </View>
          )}

          <Text className="text-sm mb-1 font-medium text-theme-text">{t('forms.label.name')}</Text>
          <TextInput
            className="border border-theme-border rounded-lg px-4 py-3 mb-4 text-theme-text"
            placeholder={t('forms.placeholders.name')}
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            testID="name-input"
          />

          <Text className="text-sm mb-1 font-medium text-theme-text">{t('forms.label.email')}</Text>
          <TextInput
            className="border border-theme-border rounded-lg px-4 py-3 mb-4 text-theme-text"
            placeholder="you@example.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            testID="email-input"
          />

          <Text className="text-sm mb-1 font-medium text-theme-text">{t('forms.label.password')}</Text>
          <TextInput
            className="border border-theme-border rounded-lg px-4 py-3 mb-4 text-theme-text"
            placeholder="********"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            testID="password-input"
          />

          {accountType === 'organization' && (
            <>
              <Text className="text-sm mb-1 font-medium text-theme-text">{t('auth.orgName')}</Text>
              <TextInput
                className={`border rounded-lg px-4 py-3 mb-1 text-theme-text ${
                  orgNameError !== null ? 'border-theme-error' : 'border-theme-border'
                }`}
                placeholder={t('auth.orgName')}
                value={orgName}
                onChangeText={(v) => {
                  setOrgName(v);
                  setOrgNameError(null);
                }}
                testID="org-name-input"
              />
              {orgNameError !== null ? (
                <Text className="text-xs text-theme-error mb-4">
                  {orgNameError}
                </Text>
              ) : (
                <Text className="text-xs text-theme-textSecondary mb-4">
                  {t('auth.orgNameHint')}
                </Text>
              )}
            </>
          )}

          <TouchableOpacity
            onPress={handleRegister}
            disabled={loading}
            className="bg-primary rounded-lg py-4 items-center mb-4"
            testID="register-button"
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white font-semibold text-base">
                {t('auth.createAccount')}
              </Text>
            )}
          </TouchableOpacity>

          <LegalConsent />

          <TouchableOpacity onPress={() => navigation.navigate(NAV_KEYS.LOGIN)} className="mb-4">
            <Text className="text-center text-theme-error">
              {t('auth.hasAccount')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => useAuthStore.getState().setOffline(true)} className="mb-2">
            <Text className="text-center text-theme-textSecondary font-bold">
              {t('auth.stayOffline')}
            </Text>
          </TouchableOpacity>

          <View className="h-[1px] bg-theme-border my-4" />

          <TouchableOpacity onPress={() => setInviteModalVisible(true)}>
            <Text className="text-center text-theme-textSecondary font-bold mb-4">
              {t('invite.haveCode')}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal visible={inviteModalVisible} transparent animationType="slide">
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-theme-card rounded-t-3xl p-6 shadow-lg">
            <Text className="text-xl font-bold mb-2">{t('invite.acceptTitle')}</Text>
            <Text className="text-theme-textSecondary mb-4">{t('invite.enterCode')}</Text>
            <TextInput
              className="border border-theme-border rounded-lg px-4 py-3 mb-2 text-theme-text"
              placeholder={t('invite.code')}
              value={inviteCodeInput}
              onChangeText={setInviteCodeInput}
              autoCapitalize="characters"
            />
            {!!inviteMsg && <Text className="text-theme-success mb-4 font-bold">{inviteMsg}</Text>}
            <View className="flex-row justify-end space-x-2 mt-2">
              <TouchableOpacity onPress={() => setInviteModalVisible(false)} className="px-4 py-2">
                <Text className="text-theme-textSecondary font-bold">{t('actions.cancel')}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleVerifyInvite} disabled={verifyingInvite} className="bg-primary px-6 py-2 rounded-lg">
                <Text className="text-white font-bold">{verifyingInvite ? '…' : t('invite.verify')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={conflictModalVisible} transparent animationType="fade">
        <View className="flex-1 justify-center bg-black/50 p-6">
          <View className="bg-theme-card rounded-2xl p-6 shadow-lg">
            <Text className="text-xl font-bold text-theme-error mb-2">{t('offlineData.title')}</Text>
            <Text className="text-theme-text mb-4">{t('offlineData.registerBody')}</Text>
            <View className="flex-col gap-2 mt-2">
              <TouchableOpacity onPress={exportBackup} disabled={exportingBackup} className="bg-fill-success py-3 rounded-lg items-center">
                <Text className="text-white font-bold">{exportingBackup ? t('offlineData.exporting') : t('offlineData.export')}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={proceedWithRegister} className="bg-primary-tint border border-theme-error py-3 rounded-lg items-center mt-2">
                <Text className="text-theme-error font-bold">{t('offlineData.discardRegister')}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setConflictModalVisible(false)} className="py-3 items-center mt-2">
                <Text className="text-theme-textSecondary font-bold">{t('actions.cancel')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}
