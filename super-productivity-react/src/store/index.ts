import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import taskReducer from './slices/taskSlice';
import projectReducer from './slices/projectSlice';
import tagReducer from './slices/tagSlice';
import configReducer from './slices/configSlice';
import workContextReducer from './slices/workContextSlice';
import noteReducer from './slices/noteSlice';
import layoutReducer from './slices/layoutSlice';
import boardsReducer from './slices/boardsSlice';
import plannerReducer from './slices/plannerSlice';
import appStateReducer from './slices/appStateSlice';
import timeTrackingReducer from './slices/timeTrackingSlice';
import menuTreeReducer from './slices/menuTreeSlice';
import type { RootState } from './rootState';

// Configure Redux store with all feature slices
export const store = configureStore({
  reducer: {
    tasks: taskReducer,
    projects: projectReducer,
    tags: tagReducer,
    config: configReducer,
    workContext: workContextReducer,
    notes: noteReducer,
    layout: layoutReducer,
    boards: boardsReducer,
    planner: plannerReducer,
    appState: appStateReducer,
    timeTracking: timeTrackingReducer,
    menuTree: menuTreeReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types for serialization checks
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

// Export types for use throughout the app
export type AppDispatch = typeof store.dispatch;
export type AppState = ReturnType<typeof store.getState>;

// Export typed hooks for easier usage
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
