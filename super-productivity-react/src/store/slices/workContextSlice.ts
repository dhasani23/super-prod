import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { WorkContextState } from '../rootState';

// Initial state matching Angular's work context state structure
const initialState: WorkContextState = {
  activeId: null,
  activeType: null,
};

// WorkContext slice with work context management operations
const workContextSlice = createSlice({
  name: 'workContext',
  initialState,
  reducers: {
    // Set active work context (project or tag)
    setActiveWorkContext: (
      state,
      action: PayloadAction<{ id: string; type: 'PROJECT' | 'TAG' }>
    ) => {
      state.activeId = action.payload.id;
      state.activeType = action.payload.type;
    },

    // Set active project
    setActiveProject: (state, action: PayloadAction<string>) => {
      state.activeId = action.payload;
      state.activeType = 'PROJECT';
    },

    // Set active tag
    setActiveTag: (state, action: PayloadAction<string>) => {
      state.activeId = action.payload;
      state.activeType = 'TAG';
    },

    // Clear active work context
    clearActiveWorkContext: (state) => {
      state.activeId = null;
      state.activeType = null;
    },

    // Load work context from storage
    loadWorkContext: (state, action: PayloadAction<WorkContextState>) => {
      state.activeId = action.payload.activeId;
      state.activeType = action.payload.activeType;
    },
  },
});

export const {
  setActiveWorkContext,
  setActiveProject,
  setActiveTag,
  clearActiveWorkContext,
  loadWorkContext,
} = workContextSlice.actions;

export default workContextSlice.reducer;
