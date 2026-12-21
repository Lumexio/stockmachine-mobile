import { Alert, Platform, Linking } from 'react-native';
import Constants from 'expo-constants';
import packageJson from '../../package.json';
import i18n from 'i18next';

const GITHUB_REPO = 'Lumexio/stockmachine-mobile';

export async function checkForUpdates(manualCheck = false) {
  if (Platform.OS !== 'android') {
    if (manualCheck) Alert.alert(i18n.t('updates.notice'), i18n.t('updates.androidOnly'));
    return;
  }

  try {
    const currentVersion = Constants.expoConfig?.version ?? packageJson.version;
    const response = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`);
    const release = await response.json();
    
    // Naive version compare (assuming tag is like "v1.0.1")
    const latestVersion = release.tag_name?.replace('v', '');
    
    if (latestVersion && latestVersion !== currentVersion && currentVersion !== '0.0.0') {
      const apkAsset = release.assets?.find((a: any) => a.name.endsWith('.apk'));
      if (apkAsset) {
        Alert.alert(
          i18n.t('updates.availableTitle'),
          i18n.t('updates.availableBody', { version: latestVersion }),
          [
            { text: i18n.t('actions.cancel'), style: 'cancel' },
            { text: i18n.t('updates.download'), onPress: () => Linking.openURL(apkAsset.browser_download_url) }
          ]
        );
      }
    } else if (manualCheck) {
      Alert.alert(i18n.t('updates.upToDateTitle'), i18n.t('updates.upToDateBody'));
    }
  } catch (error) {
    if (manualCheck) Alert.alert(i18n.t('common.error'), i18n.t('updates.failed'));
  }
}
