import { Capacitor, registerPlugin } from '@capacitor/core';

export const NATIVE_ADVANCED_AD_UNIT_ID = 'ca-app-pub-5421710927039459/4710806437';

type ShowOptions = {
  adUnitId: string;
  heightDp?: number;
};

interface NativeAdvancedAdPlugin {
  show(options: ShowOptions): Promise<void>;
  hide(): Promise<void>;
}

const NativeAdvancedAd = registerPlugin<NativeAdvancedAdPlugin>('NativeAdvancedAd');

function isNativePlatform(): boolean {
  const platform = Capacitor.getPlatform();
  return platform === 'android' || platform === 'ios';
}

export async function showNativeAdvancedAd(heightDp = 110): Promise<void> {
  if (!isNativePlatform()) return;
  try {
    await NativeAdvancedAd.show({ adUnitId: NATIVE_ADVANCED_AD_UNIT_ID, heightDp });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn('NativeAdvancedAd show failed', err);
  }
}

export async function hideNativeAdvancedAd(): Promise<void> {
  if (!isNativePlatform()) return;
  try {
    await NativeAdvancedAd.hide();
  } catch {
    // ignore
  }
}
