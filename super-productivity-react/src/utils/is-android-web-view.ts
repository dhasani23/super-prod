// React version - removed Angular InjectionToken
export const IS_ANDROID_WEB_VIEW = !!(window as any).SUPAndroid;
export const IS_F_DROID_APP = !!(window as any).SUPFDroid;

/**
 * Constant for IS_ANDROID_WEB_VIEW to check Android WebView environment.
 */
export const IS_ANDROID_WEB_VIEW_TOKEN = IS_ANDROID_WEB_VIEW;
