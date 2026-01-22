import React, { createContext, useContext, useMemo } from 'react';
import { IS_ANDROID_WEB_VIEW } from '../utils/is-android-web-view';

// Platform context type
interface PlatformContextType {
  isElectron: boolean;
  isAndroidWebView: boolean;
  isWeb: boolean;
  isMobile: boolean;
  isDesktop: boolean;
  isMac: boolean;
  isWindows: boolean;
  isLinux: boolean;
}

// Create context
const PlatformContext = createContext<PlatformContextType | undefined>(undefined);

// Detect if running in Electron
const IS_ELECTRON = navigator.userAgent.toLowerCase().indexOf(' electron/') > -1;

// Platform provider component
export const PlatformProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const platformInfo = useMemo(() => {
    const userAgent = navigator.userAgent.toLowerCase();
    const platform = navigator.platform.toLowerCase();

    const isElectron = IS_ELECTRON;
    const isAndroidWebView = IS_ANDROID_WEB_VIEW;
    const isWeb = !isElectron && !isAndroidWebView;

    const isMobile =
      /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent) ||
      isAndroidWebView;
    const isDesktop = !isMobile;

    const isMac = platform.includes('mac');
    const isWindows = platform.includes('win');
    const isLinux = platform.includes('linux') && !isAndroidWebView;

    return {
      isElectron,
      isAndroidWebView,
      isWeb,
      isMobile,
      isDesktop,
      isMac,
      isWindows,
      isLinux,
    };
  }, []);

  return <PlatformContext.Provider value={platformInfo}>{children}</PlatformContext.Provider>;
};

// Custom hook to use platform context
export const usePlatform = (): PlatformContextType => {
  const context = useContext(PlatformContext);
  if (!context) {
    throw new Error('usePlatform must be used within PlatformProvider');
  }
  return context;
};

export default PlatformContext;
