import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import { loadConfig, updateConfig } from '../store/slices/configSlice';

// Config context type
interface ConfigContextType {
  config: any; // Will be typed properly during config model migration
  updateGlobalConfig: (updates: Partial<any>) => void;
  loadConfigFromStorage: () => Promise<void>;
}

// Create context
const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

// Config provider component
export const ConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const dispatch = useAppDispatch();
  const config = useAppSelector((state) => state.config);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load config from storage on mount
  useEffect(() => {
    if (!isLoaded) {
      loadConfigFromStorage();
    }
  }, [isLoaded]);

  const loadConfigFromStorage = useCallback(async () => {
    try {
      // TODO: Implement actual config loading from IndexedDB
      // This will be implemented during persistence layer migration
      const defaultConfig = {
        // Default config values will be populated from global-config model
      };
      dispatch(loadConfig(defaultConfig));
      setIsLoaded(true);
    } catch (error) {
      console.error('Failed to load config:', error);
    }
  }, [dispatch]);

  const updateGlobalConfig = useCallback(
    (updates: Partial<any>) => {
      dispatch(updateConfig(updates));
      // TODO: Persist to storage
    },
    [dispatch]
  );

  const value: ConfigContextType = {
    config,
    updateGlobalConfig,
    loadConfigFromStorage,
  };

  return <ConfigContext.Provider value={value}>{children}</ConfigContext.Provider>;
};

// Custom hook to use config context
export const useConfig = (): ConfigContextType => {
  const context = useContext(ConfigContext);
  if (!context) {
    throw new Error('useConfig must be used within ConfigProvider');
  }
  return context;
};

export default ConfigContext;
