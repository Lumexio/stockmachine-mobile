import React, { useEffect, useRef, useState } from 'react';
import { Alert, Linking, Modal, TouchableOpacity, Vibration, View } from 'react-native';
import { CameraView, useCameraPermissions, type BarcodeType } from 'expo-camera';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Text } from '@/components/AppText';

// QR for StockMachine labels, plus the barcodes printed on retail products.
const BARCODE_TYPES: BarcodeType[] = ['qr', 'ean13', 'ean8', 'upc_a', 'upc_e', 'code128', 'code39'];

interface BarcodeScannerProps {
  visible: boolean;
  onClose: () => void;
  /** Called once per opening with the first barcode read. */
  onScanned: (code: string) => void;
}

/** Full-screen camera that reads one barcode. Asks for camera permission when opened. */
export function BarcodeScanner({ visible, onClose, onScanned }: BarcodeScannerProps) {
  const { t } = useTranslation();
  const [permission, requestPermission] = useCameraPermissions();
  const [torchEnabled, setTorchEnabled] = useState(false);
  // The camera reports the same code many times a second; only the first read of each opening counts.
  const handled = useRef(false);

  useEffect(() => {
    if (!visible) return;
    handled.current = false;
    if (permission?.granted) return;
    requestPermission().then(({ granted, canAskAgain }) => {
      if (granted) return;
      // Once Android stops asking, only the system settings can turn the camera back on.
      Alert.alert(
        t('messages.error.permissionRequired'),
        t('messages.error.cameraPermission'),
        canAskAgain
          ? undefined
          : [
              { text: t('actions.cancel'), style: 'cancel' },
              { text: t('scan.openSettings'), onPress: () => Linking.openSettings() },
            ],
      );
      onClose();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const handleScan = ({ data }: { data: string }) => {
    const code = data.trim();
    if (handled.current || !code) return;
    handled.current = true;
    Vibration.vibrate(40);
    onScanned(code);
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: 'black' }}>
        {permission?.granted && (
          <CameraView
            style={{ flex: 1 }}
            facing="back"
            enableTorch={torchEnabled}
            barcodeScannerSettings={{ barcodeTypes: BARCODE_TYPES }}
            onBarcodeScanned={handleScan}
            testID="barcode-camera"
          />
        )}
        <View style={{ position: 'absolute', top: 50, right: 20, flexDirection: 'row', gap: 16 }}>
          <TouchableOpacity
            onPress={() => setTorchEnabled(!torchEnabled)}
            accessibilityLabel={t('scan.torch')}
            style={{ padding: 12, backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 24 }}
          >
            <MaterialCommunityIcons name={torchEnabled ? 'flashlight-off' : 'flashlight'} size={24} color="#FFF" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onClose}
            accessibilityLabel={t('actions.close')}
            style={{ padding: 12, backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 24 }}
          >
            <MaterialCommunityIcons name="close" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>
        <View style={{ position: 'absolute', bottom: 50, width: '100%', alignItems: 'center' }}>
          <Text style={{ color: 'white', backgroundColor: 'rgba(0,0,0,0.5)', padding: 12 }}>
            {t('messages.info.pointCamera')}
          </Text>
        </View>
      </View>
    </Modal>
  );
}
