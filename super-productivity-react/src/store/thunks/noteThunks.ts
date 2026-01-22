import { createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for loading notes
export const loadNotesAsync = createAsyncThunk(
  'notes/loadAsync',
  async () => {
    // TODO: Implement during persistence layer migration
    return [];
  }
);

// Async thunk for saving note
export const saveNoteAsync = createAsyncThunk(
  'notes/saveAsync',
  async (note: any) => {
    // TODO: Implement during persistence layer migration
    return note;
  }
);
