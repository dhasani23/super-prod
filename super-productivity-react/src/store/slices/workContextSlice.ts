import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { WorkContextState } from '../rootState';

// Initial state matching Angular's work context state structure
const initialState: WorkContextState = {
  activeId: null,
  activeType: null,
};

// WorkContext slice using Redux Toolkit
const workContextSlice = createSlice({
  name: 'workContext',
  initialState,
  reducers: {
    // WorkContext operations - implementations will be added during migration
    setActiveWorkContext: (
      state,
      action: PayloadAction<{ id: string; type: 'PROJECT' | 'TAG' }>
    ) => {
      state.activeId = action.payload.id;
      state.activeType = action.payload.type;
    },
    clearActiveWorkContext: (state) => {
      state.activeId = null;
      state.activeType = null;
    },
  },
});

export const {
  setActiveWorkContext,
  clearActiveWorkContext,
} = workContextSlice.actions;

export default workContextSlice.reducer;
