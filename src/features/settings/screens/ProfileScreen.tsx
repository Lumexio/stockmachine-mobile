import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, ScrollView, Alert, Image, Modal, ActivityIndicator, Linking } from 'react-native';
import { Text, TextInput } from '@/components/AppText';
import { useTranslation } from 'react-i18next';
import { Picker } from '@react-native-picker/picker';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuthStore } from '@store/auth-store';
import { useThemeStore } from '@store/theme-store';
import { Colors } from '@constants/theme';
import { apiClient } from '@api/axios-client';
import { useStripe } from '@stripe/stripe-react-native';
import { ChangePasswordForm } from '@features/auth/components/ChangePasswordForm';
import { confirmLogout } from '../confirm-logout';
import { WeeklyDigestSwitch } from '../components/WeeklyDigestSwitch';

const WEB_PROFILE_URL = 'https://app.stockmachine.online/profile';
// Same payment link as the website footer; the user id lets the backend match the payment to this account.
const SUPPORT_LINK = 'https://buy.stripe.com/aFa3cw4SR4iKerM8TgdnW00';

export function ProfileScreen() {
  const { t } = useTranslation();
  const { user, logout, updateUser, isOffline } = useAuthStore();
  const { colors } = useThemeStore();

  const [name, setName] = useState(user?.name || '');
  const [photoUrl, setPhotoUrl] = useState(user?.photo_url || '');
  const [savingProfile, setSavingProfile] = useState(false);
  
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [isInitializingCheckout, setIsInitializingCheckout] = useState(false);


  const isOwnerOrAdmin = user?.role === 'owner' || user?.role === 'admin';

  const [inviteModalVisible, setInviteModalVisible] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('member');
  const [sendingInvite, setSendingInvite] = useState(false);

  const handleSendInvite = async () => {
    if (!inviteEmail) return;
    setSendingInvite(true);
    try {
      await apiClient.post('/invitations', { email: inviteEmail, role: inviteRole });
      Alert.alert(t('common.success'), t('invite.sent'));
      setInviteModalVisible(false);
      setInviteEmail('');
      setInviteRole('member');
    } catch (e: any) {
      const message = e?.response?.data?.message;
      Alert.alert(t('common.error'), message === 'EMAIL_NOT_VERIFIED' ? t('auth.verify.required') : message || t('invite.sendFailed'));
    } finally {
      setSendingInvite(false);
    }
  };

  // Only when the saved name or photo changes: other profile updates (the summary email switch) keep unsaved edits.
  useEffect(() => {
    setName(user?.name || '');
    setPhotoUrl(user?.photo_url || '');
  }, [user?.name, user?.photo_url]);

  const userAccountType = user?.account_type || 'team';
  const currentPlan = user?.organization?.plan_id || 'free';

  const handleLogout = () => confirmLogout(t, () => logout());

  const handleClearData = () => {
    Alert.alert(t('profile.eraseTitle'), t('profile.eraseBody'), [
      { text: t('actions.cancel'), style: 'cancel' },
      {
        text: t('profile.eraseConfirm'),
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.clear();
          logout();
        },
      },
    ]);
  };

  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
      base64: true,
    });

    if (!result.canceled && result.assets[0].base64) {
      setPhotoUrl(`data:image/jpeg;base64,${result.assets[0].base64}`);
    }
  };

  const handleSaveProfile = async () => {
    if (!name.trim()) return;
    setSavingProfile(true);
    try {
      if (isOffline) {
        updateUser({ name, photo_url: photoUrl });
        Alert.alert(t('common.success'), t('profile.updatedLocal'));
      } else {
        await apiClient.post('/auth/profile', {
          name: name,
          photo_url: photoUrl,
        });
        updateUser({ name, photo_url: photoUrl });
        const res = await apiClient.get('/auth/me');
        if (res.data?.data) {
           updateUser(res.data.data);
        }
        Alert.alert(t('common.success'), t('profile.updated'));
      }
    } catch (e: any) {
      Alert.alert(t('common.error'), e?.response?.data?.message || e.message || t('profile.updateFailed'));
    } finally {
      setSavingProfile(false);
    }
  };

  const handleUpgrade = async (targetPlan: 'pro' | 'max', targetAccountType: 'individual' | 'team') => {
    setIsInitializingCheckout(true);
    try {
      const res = await apiClient.post('/billing/checkout-session', {
        target_plan: targetPlan,
        target_account_type: targetAccountType,
        client_type: 'mobile',
      });

      const { paymentIntent, ephemeralKey, customer } = res.data;
      if (!paymentIntent || !ephemeralKey || !customer) {
        throw new Error(t('billing.badResponse'));
      }

      const { error: initError } = await initPaymentSheet({
        merchantDisplayName: 'Stockmachine',
        customerId: customer,
        customerEphemeralKeySecret: ephemeralKey,
        paymentIntentClientSecret: paymentIntent,
        allowsDelayedPaymentMethods: false,
        defaultBillingDetails: {
          name: user?.name,
          email: user?.email,
        },
      });

      if (initError) {
        throw new Error(initError.message);
      }

      const { error: presentError } = await presentPaymentSheet();
      if (presentError) {
        if (presentError.code === 'Canceled') return;
        throw new Error(presentError.message);
      }

      // Success! Update local auth state
      const meRes = await apiClient.get('/auth/me');
      if (meRes.data?.data) {
         updateUser(meRes.data.data);
      }
      Alert.alert(t('common.success'), t('billing.upgraded'));
    } catch (e: any) {
      if (e?.response?.data?.message === 'EMAIL_NOT_VERIFIED') return Alert.alert(t('auth.verify.title'), t('auth.verify.required'));
      Alert.alert(t('billing.checkoutFailed'), e.message || t('billing.checkoutError'));
    } finally {
      setIsInitializingCheckout(false);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }}>
      <View className="p-4" style={{ gap: 16 }}>
        
        {/* Offline / Unauthenticated State */}
        {!user && (
          <View className="rounded-3xl p-6  items-center justify-center mt-10" style={{ backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border }}>
            <MaterialCommunityIcons name="account-off-outline" size={64} color={colors.textSecondary} style={{ marginBottom: 16 }} />
            <Text className="text-xl font-bold mb-2 text-center" style={{ color: colors.text }}>{t('profile.offlineTitle')}</Text>
            <Text className="text-sm text-center mb-8 px-4" style={{ color: colors.textSecondary }}>
              {t('profile.offlineBody')}
            </Text>
            
            <TouchableOpacity
              onPress={() => {
                useAuthStore.getState().setHasSeenWelcome();
                useAuthStore.getState().setOffline(false);
              }}
              className="bg-primary rounded-3xl py-4 items-center  flex-row justify-center w-full mb-4"
            >
              <MaterialCommunityIcons name="login" size={20} color="white" style={{ marginRight: 8 }} />
              <Text className="text-white font-bold text-base">{t('auth.login')}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                useAuthStore.getState().setHasSeenWelcome();
                useAuthStore.getState().setOffline(false);
              }}
              className="border border-theme-error rounded-3xl py-4 items-center flex-row justify-center w-full"
            >
              <MaterialCommunityIcons name="open-in-new" size={20} color={colors.error} style={{ marginRight: 8 }} />
              <Text className="text-theme-error font-bold text-base">{t('auth.createAccount')}</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* User Identity Form */}
        {user && (
          <>
          <View className="rounded-3xl p-4 " style={{ backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border }}>
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-base font-bold" style={{ color: colors.text }}>{t('settings.userProfile')}</Text>
              <View className="bg-primary-tint px-2 py-1 rounded-md">
                <Text className="text-xs text-theme-error font-bold">{t(userAccountType === 'individual' ? 'auth.individual' : 'auth.organization')}</Text>
              </View>
            </View>

            <View className="flex-row items-center mb-4" style={{ gap: 16 }}>
              <TouchableOpacity onPress={handlePickImage} className="w-16 h-16 rounded-full items-center justify-center overflow-hidden" style={{ backgroundColor: Colors.primary }}>
                {photoUrl ? (
                  <Image source={{ uri: photoUrl }} style={{ width: '100%', height: '100%' }} />
                ) : (
                  <Text className="text-white font-bold text-xl">
                    {user.name.slice(0, 2).toUpperCase()}
                  </Text>
                )}
                <View className="absolute bottom-0 w-full h-1/3 bg-black/50 items-center justify-center">
                  <MaterialCommunityIcons name="camera" size={12} color="white" />
                </View>
              </TouchableOpacity>
              <View style={{ flex: 1, gap: 10 }}>
                 <TextInput
                   value={name}
                   onChangeText={setName}
                   placeholder={t('auth.name')}
                   placeholderTextColor={colors.textSecondary}
                   style={{
                     backgroundColor: colors.surface,
                     color: colors.text,
                     padding: 8,
                     borderRadius: 0,
                     borderWidth: 1,
                     borderColor: colors.border,
                   }}
                 />
                 <Text className="text-sm" style={{ color: colors.textSecondary }}>
                   {user.email}
                 </Text>
                 {!!user.supporter_since && (
                   <View className="flex-row items-center mt-1" testID="supporter-badge">
                     <MaterialCommunityIcons name="coffee" size={14} color={colors.error} style={{ marginRight: 4 }} />
                     <Text className="text-xs font-bold" style={{ color: colors.error }}>{t('support.badge')}</Text>
                   </View>
                 )}
              </View>
            </View>
            
            <TouchableOpacity
              onPress={handleSaveProfile}
              disabled={savingProfile}
              className="rounded-lg p-3 items-center"
              style={{ backgroundColor: Colors.primary, opacity: savingProfile ? 0.6 : 1 }}
            >
              <Text className="text-white font-bold">
                {savingProfile ? t('profile.saving') : t('profile.save')}
              </Text>
            </TouchableOpacity>
          </View>
        <ChangePasswordForm />

        {isOwnerOrAdmin && !isOffline && <WeeklyDigestSwitch />}

        {isOwnerOrAdmin && (
          <TouchableOpacity
            onPress={() => setInviteModalVisible(true)}
            className="rounded-3xl py-4 items-center flex-row justify-center"
            style={{ backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border }}
            accessibilityRole="button"
            testID="open-invite"
          >
            <MaterialCommunityIcons name="email-plus-outline" size={20} color={colors.text} style={{ marginRight: 8 }} />
            <Text className="font-bold text-base" style={{ color: colors.text }}>{t('team.invite')}</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          onPress={() => Linking.openURL(`${SUPPORT_LINK}?client_reference_id=${user.id}`)}
          className="rounded-3xl py-4 items-center flex-row justify-center"
          style={{ backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border }}
          accessibilityRole="link"
          testID="buy-coffee"
        >
          <MaterialCommunityIcons name="coffee" size={20} color={colors.text} style={{ marginRight: 8 }} />
          <Text className="font-bold text-base" style={{ color: colors.text }}>{t('support.buyCoffee')}</Text>
        </TouchableOpacity>

        {/* Plans are bought and managed on the web (Stripe checkout and customer portal), one billing surface for every platform. */}
        {user?.role === 'owner' && (
          <TouchableOpacity
            onPress={() => Linking.openURL(WEB_PROFILE_URL)}
            className="rounded-3xl py-4 items-center flex-row justify-center"
            style={{ backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border }}
            accessibilityRole="link"
            accessibilityHint={t('billing.opensBrowser')}
            testID="manage-plan"
          >
            <MaterialCommunityIcons name="credit-card-settings-outline" size={20} color={colors.text} style={{ marginRight: 8 }} />
            <Text className="font-bold text-base" style={{ color: colors.text }}>
              {t('billing.planOnWeb', { plan: currentPlan.toUpperCase() })}
            </Text>
          </TouchableOpacity>
        )}

        {/* Account Logout */}
        <TouchableOpacity
          onPress={handleLogout}
          className="bg-primary rounded-3xl py-4 items-center flex-row justify-center mt-2 mb-4"
        >
          <MaterialCommunityIcons name="logout" size={20} color="white" style={{ marginRight: 8 }} />
          <Text className="text-white font-bold text-base">
            {t('auth.logout')}
          </Text>
        </TouchableOpacity>

        {/* Clear Data */}
        <TouchableOpacity
          onPress={handleClearData}
          className="bg-gray-800 rounded-3xl py-4 items-center flex-row justify-center mb-8"
        >
          <MaterialCommunityIcons name="delete-forever" size={20} color="white" style={{ marginRight: 8 }} />
          <Text className="text-white font-bold text-base">
            {t('profile.eraseTitle')}
          </Text>
        </TouchableOpacity>
        </>
        )}
      </View>

      <Modal visible={inviteModalVisible} transparent animationType="slide">
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-theme-card rounded-t-3xl p-6 shadow-lg pb-10">
            <Text className="text-xl font-bold mb-2 text-theme-text">{t('invite.title')}</Text>
            <Text className="text-theme-textSecondary mb-4">{t('invite.body')}</Text>
            
            <Text className="text-sm font-bold text-theme-text mb-1 mt-2">{t('forms.label.email')}</Text>
            <TextInput
              className="border border-theme-border rounded-lg px-4 py-3 mb-4 text-theme-text"
              placeholder="colleague@example.com"
              value={inviteEmail}
              onChangeText={setInviteEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            
            <Text className="text-sm font-bold text-theme-text mb-1">{t('invite.role')}</Text>
            <View className="border border-theme-border rounded-lg mb-6 overflow-hidden">
              <Picker
                selectedValue={inviteRole}
                onValueChange={(itemValue) => setInviteRole(itemValue)}
                style={{ backgroundColor: colors.card, color: colors.text }}
                dropdownIconColor={colors.text}
              >
                <Picker.Item label={t('invite.member')} value="member" />
                <Picker.Item label={t('invite.admin')} value="admin" />
              </Picker>
            </View>

            <View className="flex-row justify-end space-x-2 mt-2">
              <TouchableOpacity onPress={() => setInviteModalVisible(false)} className="px-4 py-3">
                <Text className="text-theme-textSecondary font-bold">{t('actions.cancel')}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleSendInvite} disabled={sendingInvite} className="bg-primary px-6 py-3 rounded-lg flex-row items-center">
                {sendingInvite && <ActivityIndicator color="white" size="small" style={{ marginRight: 8 }} />}
                <Text className="text-white font-bold text-base">{t('invite.send')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}
