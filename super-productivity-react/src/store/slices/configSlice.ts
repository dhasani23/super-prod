import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ConfigState } from '../rootState';

// Initial state matching Angular's config state structure
const initialState: ConfigState = {
  // Will be populated with default config during model migration
};

// Config slice using Redux Toolkit
const configSlice = createSlice({
  name: 'config',
  initialState,
  reducers: {
    // Config operations - implementations will be added during migration
    updateConfig: (state, action: PayloadAction<Partial<ConfigState>>) => {
      // TODO: Implement during config feature migration
      Object.assign(state, action.payload);
    },
    loadConfig: (state, action: PayloadAction<ConfigState>) => {
      return action.payload;
    },
    resetConfig: (state) => {
      // TODO: Implement during config feature migration
    },
  },
});

export const {
  updateConfig,
  loadConfig,
  resetConfig,
} = configSlice.actions;

export default configSlice.reducer;
