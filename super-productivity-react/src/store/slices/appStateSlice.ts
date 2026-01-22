import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppState } from '../rootState';

const initialState: AppState = {};

const appStateSlice = createSlice({
  name: 'appState',
  initialState,
  reducers: {
    // AppState operations - implementations will be added during migration
    updateAppState: (state, action: PayloadAction<any>) => {
      // TODO: Implement during app state migration
    },
  },
});

export const { updateAppState } = appStateSlice.actions;
export default appStateSlice.reducer;
