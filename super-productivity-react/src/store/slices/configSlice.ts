import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { ConfigState } from '../rootState';

// Initial state - will be populated with default config during model migration
const initialState: ConfigState = {
  misc: {},
  idle: {},
  takeABreak: {},
  pomodoro: {},
  timeTracking: {},
  keyboard: {},
  googleSession: {},
};

// Config slice with configuration management operations
const configSlice = createSlice({
  name: 'config',
  initialState,
  reducers: {
    // Update entire config
    loadConfig: (state, action: PayloadAction<ConfigState>) => {
      return action.payload;
    },

    // Update config partially
    updateConfig: (state, action: PayloadAction<Partial<ConfigState>>) => {
      Object.assign(state, action.payload);
    },

    // Update specific config section
    updateConfigSection: (
      state,
      action: PayloadAction<{ section: keyof ConfigState; changes: any }>
    ) => {
      const { section, changes } = action.payload;
      if (state[section]) {
        state[section] = { ...state[section], ...changes };
      }
    },

    // Reset config to defaults
    resetConfig: (state) => {
      return initialState;
    },

    // Update misc settings
    updateMiscConfig: (state, action: PayloadAction<any>) => {
      state.misc = { ...state.misc, ...action.payload };
    },

    // Update idle settings
    updateIdleConfig: (state, action: PayloadAction<any>) => {
      state.idle = { ...state.idle, ...action.payload };
    },

    // Update take a break settings
    updateTakeABreakConfig: (state, action: PayloadAction<any>) => {
      state.takeABreak = { ...state.takeABreak, ...action.payload };
    },

    // Update pomodoro settings
    updatePomodoroConfig: (state, action: PayloadAction<any>) => {
      state.pomodoro = { ...state.pomodoro, ...action.payload };
    },

    // Update time tracking settings
    updateTimeTrackingConfig: (state, action: PayloadAction<any>) => {
      state.timeTracking = { ...state.timeTracking, ...action.payload };
    },

    // Update keyboard settings
    updateKeyboardConfig: (state, action: PayloadAction<any>) => {
      state.keyboard = { ...state.keyboard, ...action.payload };
    },
  },
});

export const {
  loadConfig,
  updateConfig,
  updateConfigSection,
  resetConfig,
  updateMiscConfig,
  updateIdleConfig,
  updateTakeABreakConfig,
  updatePomodoroConfig,
  updateTimeTrackingConfig,
  updateKeyboardConfig,
} = configSlice.actions;

export default configSlice.reducer;
