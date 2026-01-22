import React from 'react';
import { Provider } from 'react-redux';
import { store } from '../store';

interface StoreProviderProps {
  children: React.ReactNode;
}

/**
 * Redux Store Provider Component
 * 
 * Wraps the application with Redux store provider, making the store
 * available to all components via hooks (useAppSelector, useAppDispatch)
 * 
 * Mirrors the Angular NgRx StoreModule.forRoot() functionality
 */
export const StoreProvider: React.FC<StoreProviderProps> = ({ children }) => {
  return <Provider store={store}>{children}</Provider>;
};

export default StoreProvider;
