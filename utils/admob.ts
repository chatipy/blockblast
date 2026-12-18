import { Capacitor } from '@capacitor/core';
import {
  AdMob,
  BannerAdOptions,
  BannerAdPosition,
  BannerAdSize,
  BannerAdPluginEvents,
  InterstitialAdPluginEvents,
  AdOptions,
} from '@capacitor-community/admob';

const BANNER_AD_UNIT_ID = 'ca-app-pub-5421710927039459/9963133110';
const INTERSTITIAL_AD_UNIT_ID = 'ca-app-pub-5421710927039459/2197050088';

function isNativePlatform(): boolean {
  const platform = Capacitor.getPlatform();
  return platform === 'android' || platform === 'ios';
}

function isDev(): boolean {
  return typeof (import.meta as any).env !== 'undefined' ? !!(import.meta as any).env.DEV : false;
}

let initialized = false;

export async function initializeAdMob(): Promise<void> {
  if (!isNativePlatform() || initialized) return;
  await AdMob.initialize({
    initializeForTesting: isDev(),
  });
  initialized = true;
}

export async function showBanner(): Promise<void> {
  if (!isNativePlatform()) return;
  await initializeAdMob();

  AdMob.addListener(BannerAdPluginEvents.FailedToLoad, (err) => {
    // eslint-disable-next-line no-console
    console.warn('AdMob banner failed to load', err);
  });

  const options: BannerAdOptions = {
    adId: BANNER_AD_UNIT_ID,
    adSize: BannerAdSize.BANNER,
    position: BannerAdPosition.BOTTOM_CENTER,
    margin: 0,
    isTesting: isDev(),
  };

  await AdMob.showBanner(options);
}

export async function removeBanner(): Promise<void> {
  if (!isNativePlatform()) return;
  try {
    await AdMob.removeBanner();
  } catch {
    // ignore
  }
}

export async function showInterstitial(): Promise<boolean> {
  if (!isNativePlatform()) return false;
  await initializeAdMob();

  const options: AdOptions = {
    adId: INTERSTITIAL_AD_UNIT_ID,
    isTesting: isDev(),
  };

  let dismissedResolver: ((v: boolean) => void) | null = null;
  const dismissed = new Promise<boolean>((resolve) => {
    dismissedResolver = resolve;
  });

  const handles: Array<{ remove: () => Promise<void> }> = [];

  handles.push(
    await AdMob.addListener(InterstitialAdPluginEvents.Dismissed, () => {
      dismissedResolver?.(true);
    }),
  );

  handles.push(
    await AdMob.addListener(InterstitialAdPluginEvents.FailedToLoad, (err) => {
      console.warn('AdMob interstitial failed to load', err);
      dismissedResolver?.(false);
    }),
  );

  handles.push(
    await AdMob.addListener(InterstitialAdPluginEvents.FailedToShow, (err) => {
      console.warn('AdMob interstitial failed to show', err);
      dismissedResolver?.(false);
    }),
  );

  try {
    await AdMob.prepareInterstitial(options);
    await AdMob.showInterstitial();
    return await dismissed;
  } finally {
    await Promise.allSettled(handles.map((h) => h.remove()));
  }
}

// NOTE: Native advanced ads are not provided by @capacitor-community/admob.
// We'll implement native ads via a custom Capacitor plugin next.
export const NATIVE_AD_UNIT_ID = 'ca-app-pub-5421710927039459/4710806437';
