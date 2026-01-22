import { createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for loading config
export const loadConfigAsync = createAsyncThunk(
  'config/loadAsync',
  async () => {
    // TODO: Implement during persistence layer migration
    return {};
  }
);

// Async thunk for saving config
export const saveConfigAsync = createAsyncThunk(
  'config/saveAsync',
  async (config: any) => {
    // TODO: Implement during persistence layer migration
    return config;
  }
);
