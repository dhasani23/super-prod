import { createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for loading tags
export const loadTagsAsync = createAsyncThunk(
  'tags/loadAsync',
  async () => {
    // TODO: Implement during persistence layer migration
    return [];
  }
);

// Async thunk for saving tag
export const saveTagAsync = createAsyncThunk(
  'tags/saveAsync',
  async (tag: any) => {
    // TODO: Implement during persistence layer migration
    return tag;
  }
);
