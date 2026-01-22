import { createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for loading work context
export const loadWorkContextAsync = createAsyncThunk(
  'workContext/loadAsync',
  async () => {
    // TODO: Implement during persistence layer migration
    return { activeId: null, activeType: null };
  }
);

// Async thunk for saving work context
export const saveWorkContextAsync = createAsyncThunk(
  'workContext/saveAsync',
  async (context: any) => {
    // TODO: Implement during persistence layer migration
    return context;
  }
);
