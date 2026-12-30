import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, Modal, Alert, ActivityIndicator } from 'react-native';
import { Text, TextInput } from '@/components/AppText';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuthStore } from '@store/auth-store';
import { useThemeStore } from '@store/theme-store';
import { Colors } from '@constants/theme';
import { apiClient } from '@api/axios-client';
import { useTranslation } from 'react-i18next';

export function LocationPicker() {
  const { t } = useTranslation();
  const { isOffline, user, locations, currentLocationId, setCurrentLocationId, fetchLocations, addLocalLocation } = useAuthStore();
  const { colors } = useThemeStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [createMode, setCreateMode] = useState(false);
  const [newLocationName, setNewLocationName] = useState('');
  const [creating, setCreating] = useState(false);
  const [locationError, setLocationError] = useState('');

  // Only Admin or Owner or Offline User
  if (user && user.role !== 'admin' && user.role !== 'owner') return null;

  // Online accounts get a "Main Location" from the server (the free plan allows just that one); only an offline
  // register starts with none and has to create it.
  useEffect(() => {
    if (isOffline && locations.length === 0) {
      setModalVisible(true);
      setCreateMode(true);
    }
  }, [isOffline, locations.length]);

  const currentLoc = currentLocationId === 0 ? { id: 0, name: t('location.global') } : locations.find(l => l.id === currentLocationId);

  const handleCreate = async () => {
    if (!newLocationName.trim()) return;
    
    // Offline user max 1 location
    if (isOffline && locations.length >= 1) {
      setLocationError(t('location.offlineLimit'));
      return;
    }

    setCreating(true);
    setLocationError('');
    try {
      if (isOffline) {
        await addLocalLocation(newLocationName.trim());
      } else {
        await apiClient.post(`/organizations/${user?.org_id}/locations`, { name: newLocationName.trim() });
        await fetchLocations();
      }
      setNewLocationName('');
      setCreateMode(false);
      setModalVisible(false);
    } catch (e: any) {
      setLocationError(e?.response?.data?.message || t('location.createFailed'));
    } finally {
      setCreating(false);
    }
  };

  const handleSelect = (id: number) => {
    setCurrentLocationId(id);
    setModalVisible(false);
  };

  return (
    <>
      <TouchableOpacity onPress={() => setModalVisible(true)} style={{ flexDirection: 'row', alignItems: 'center', marginRight: 12, backgroundColor: `${Colors.primary}1A`, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 0 }}>
        <MaterialCommunityIcons name="map-marker" size={18} color={colors.error} />
        <Text style={{ color: colors.error, fontWeight: '700', marginLeft: 6, marginRight: 4, maxWidth: 100 }} numberOfLines={1}>
          {currentLoc?.name || t('location.label')}
        </Text>
        <MaterialCommunityIcons name="chevron-down" size={18} color={colors.error} />
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent animationType="fade" onRequestClose={() => { setModalVisible(false); setCreateMode(false); setLocationError(''); }}>
        <TouchableOpacity style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' }} activeOpacity={1} onPressOut={() => { setModalVisible(false); setCreateMode(false); setLocationError(''); }}>
          <View style={{ width: '85%', backgroundColor: colors.card, borderRadius: 0, padding: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.15, shadowRadius: 20, elevation: 10 }} onStartShouldSetResponder={() => true}>
            {!createMode ? (
              <>
                <Text style={{ color: colors.text, fontSize: 20, fontWeight: 'bold', marginBottom: 16 }}>{t('location.select')}</Text>
                                <TouchableOpacity onPress={() => handleSelect(0)} style={{ paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.border, flexDirection: 'row', alignItems: 'center' }}>
                  {currentLocationId === 0 ? (
                     <MaterialCommunityIcons name="earth" size={22} color={colors.error} style={{ marginRight: 12 }} />
                  ) : (
                     <View style={{ width: 34 }} />
                  )}
                  <Text style={{ color: currentLocationId === 0 ? colors.error : colors.text, fontSize: 16, flex: 1, fontWeight: currentLocationId === 0 ? 'bold' : '500' }}>{t('location.allLocations')}</Text>
                </TouchableOpacity>
                {locations.map(loc => (
                  <TouchableOpacity key={loc.id} onPress={() => handleSelect(loc.id)} style={{ paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.border, flexDirection: 'row', alignItems: 'center' }}>
                    {loc.id === currentLocationId ? (
                       <MaterialCommunityIcons name="check-circle" size={22} color={colors.error} style={{ marginRight: 12 }} />
                    ) : (
                       <View style={{ width: 34 }} />
                    )}
                    <Text style={{ color: loc.id === currentLocationId ? colors.error : colors.text, fontSize: 16, flex: 1, fontWeight: loc.id === currentLocationId ? 'bold' : '500' }}>{loc.name}</Text>
                  </TouchableOpacity>
                ))}
                <TouchableOpacity onPress={() => setCreateMode(true)} style={{ paddingVertical: 14, flexDirection: 'row', alignItems: 'center', marginTop: 12, backgroundColor: `${Colors.primary}15`, borderRadius: 0, paddingHorizontal: 12 }}>
                  <MaterialCommunityIcons name="plus-circle" size={22} color={colors.error} />
                  <Text style={{ color: colors.error, fontSize: 16, marginLeft: 12, fontWeight: 'bold' }}>{t('location.createNew')}</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <Text style={{ color: colors.text, fontSize: 18, fontWeight: 'bold', marginBottom: 16 }}>{t('location.new')}</Text>
                {!!locationError && (
                  <View style={{ backgroundColor: `${Colors.primary}20`, padding: 12, borderRadius: 0, marginBottom: 16 }}>
                    <Text style={{ color: colors.error, fontSize: 14 }}>{locationError}</Text>
                  </View>
                )}
                <TextInput
                  style={{ backgroundColor: colors.background, color: colors.text, borderColor: colors.border, borderWidth: 1, borderRadius: 0, padding: 12, marginBottom: 16 }}
                  placeholder={t('location.name')}
                  placeholderTextColor={colors.textSecondary}
                  value={newLocationName}
                  onChangeText={setNewLocationName}
                  autoFocus
                />
                <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 12 }}>
                  <TouchableOpacity onPress={() => setCreateMode(false)} style={{ padding: 12 }}>
                    <Text style={{ color: colors.textSecondary }}>{t('actions.cancel')}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={handleCreate} disabled={creating} style={{ padding: 12, backgroundColor: Colors.primary, borderRadius: 0, flexDirection: 'row', alignItems: 'center' }}>
                    {creating ? <ActivityIndicator size="small" color="#FFF" /> : <Text style={{ color: '#FFF', fontWeight: 'bold' }}>{t('actions.create')}</Text>}
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
}


